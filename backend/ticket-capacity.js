async function expireStaleTicketReservations(db) {
  return db.run(`
    UPDATE tickets
    SET payment_status = 'expired'
    WHERE payment_status = 'pending'
      AND created_at < datetime('now', '-30 minutes')
  `);
}

async function getTicketCapacity(tx, eventId) {
  return tx.get(`
    SELECT
      e.tickets_sold,
      e.total_tickets,
      COALESCE(SUM(CASE WHEN t.payment_status = 'pending' THEN t.quantity ELSE 0 END), 0) AS pending_tickets
    FROM events e
    LEFT JOIN tickets t ON t.event_id = e.id
    WHERE e.id = ?
    GROUP BY e.id
  `, [eventId]);
}

async function assertTicketCapacity(tx, eventId, quantity) {
  const capacity = await getTicketCapacity(tx, eventId);
  if (!capacity || capacity.tickets_sold + capacity.pending_tickets + quantity > capacity.total_tickets) {
    throw new Error('SOLD_OUT');
  }
  return capacity;
}

async function hasTicketCompletionCapacity(tx, eventId, quantity) {
  const capacity = await tx.get(
    'SELECT tickets_sold, total_tickets FROM events WHERE id = ?',
    [eventId]
  );
  return Boolean(capacity && capacity.tickets_sold + quantity <= capacity.total_tickets);
}

module.exports = {
  expireStaleTicketReservations,
  getTicketCapacity,
  assertTicketCapacity,
  hasTicketCompletionCapacity,
};
