const test = require('node:test');
const assert = require('node:assert/strict');

const {
  assertTicketCapacity,
  expireStaleTicketReservations,
} = require('../ticket-capacity');
const { createTestDb, destroyTestDb } = require('./test-db');

test('ticket capacity includes pending reservations', async () => {
  const ctx = await createTestDb();
  try {
    await ctx.db.run(
      'INSERT INTO events (title, total_tickets, tickets_sold) VALUES (?, ?, ?)',
      ['Reserved Event', 5, 3]
    );
    await ctx.db.run(
      `INSERT INTO tickets (event_id, ticket_code, buyer_name, buyer_email, buyer_phone, quantity, price_paid, payment_reference, payment_status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending')`,
      [1, 'TIX-PENDING', 'Buyer', 'buyer@test.com', '0244000000', 2, 50, 'tix_pending_001']
    );

    await assert.rejects(
      () => ctx.db.transaction((tx) => assertTicketCapacity(tx, 1, 1)),
      /SOLD_OUT/
    );
  } finally {
    await destroyTestDb(ctx);
  }
});

test('stale pending tickets expire without deleting the payment reference', async () => {
  const ctx = await createTestDb();
  try {
    await ctx.db.run(
      'INSERT INTO events (title, total_tickets, tickets_sold) VALUES (?, ?, ?)',
      ['Slow Webhook Event', 5, 0]
    );
    await ctx.db.run(
      `INSERT INTO tickets (event_id, ticket_code, buyer_name, buyer_email, buyer_phone, quantity, price_paid, payment_reference, payment_status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending', datetime('now', '-31 minutes'))`,
      [1, 'TIX-STALE', 'Buyer', 'buyer@test.com', '0244000000', 1, 50, 'tix_stale_001']
    );

    const result = await expireStaleTicketReservations(ctx.db);
    assert.equal(result.changes, 1);

    const staleTicket = await ctx.db.get(
      'SELECT payment_reference, payment_status FROM tickets WHERE payment_reference = ?',
      ['tix_stale_001']
    );
    assert.deepEqual(staleTicket, {
      payment_reference: 'tix_stale_001',
      payment_status: 'expired',
    });
  } finally {
    await destroyTestDb(ctx);
  }
});
