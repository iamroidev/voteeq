const { generateStatusToken } = require('./security');

function statusTokenForReference(reference) {
  if (!reference) {
    throw new Error('Payment reference is required to create a status token');
  }
  return generateStatusToken(reference);
}

module.exports = {
  statusTokenForReference,
};
