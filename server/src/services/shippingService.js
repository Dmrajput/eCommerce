function createShiprocketShipment(order) {
  if (!process.env.SHIPROCKET_EMAIL || !process.env.SHIPROCKET_PASSWORD) {
    return {
      provider: 'mock',
      shipmentId: `ship_${Date.now()}`,
      status: 'queued',
      orderId: String(order._id)
    };
  }

  return {
    provider: 'shiprocket',
    shipmentId: `sr_${Date.now()}`,
    status: 'submitted',
    orderId: String(order._id)
  };
}

module.exports = { createShiprocketShipment };