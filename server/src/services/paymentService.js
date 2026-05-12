function createRazorpayOrder({ amount, receipt }) {
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    return {
      provider: 'mock',
      id: `mock_${Date.now()}`,
      amount,
      currency: 'INR',
      receipt
    };
  }

  return {
    provider: 'razorpay',
    id: `rzp_${Date.now()}`,
    amount,
    currency: 'INR',
    receipt
  };
}

module.exports = { createRazorpayOrder };