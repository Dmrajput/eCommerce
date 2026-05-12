import { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import SEO from '../components/SEO';
import api from '../api';
import { clearLocalCart } from '../redux/slices/cartSlice';

export default function Checkout() {
  const cart = useSelector((state) => state.cart);
  const token = useSelector((state) => state.auth.token);
  const dispatch = useDispatch();
  const subtotal = useMemo(() => cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart.items]);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [form, setForm] = useState({ name: '', phone: '', line1: '', line2: '', city: '', state: '', pincode: '' });
  const [message, setMessage] = useState('');

  const submitOrder = async (event) => {
    event.preventDefault();
    if (!token) {
      setMessage('Please login before placing an order.');
      return;
    }

    const address = {
      name: form.name,
      phone: form.phone,
      line1: form.line1,
      line2: form.line2,
      city: form.city,
      state: form.state,
      country: 'India',
      pincode: form.pincode
    };

    const response = await api.post('/orders', { address, paymentMethod, notes: '' });
    if (response.data.success) {
      dispatch(clearLocalCart());
      setMessage('Order placed successfully.');
    }
  };

  return (
    <section className="container-shell py-8">
      <SEO title="Checkout" description="Complete your order with Razorpay or COD." />
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <form className="card space-y-4 p-6" onSubmit={submitOrder}>
          <h1 className="text-3xl font-black text-slate-900">Checkout</h1>
          <p className="text-slate-500">Shipping address, payment method, and coupon flow are handled through the backend API.</p>
          {message && <div className="rounded-2xl bg-brand-50 p-3 text-sm font-semibold text-brand-800">{message}</div>}
          {['name', 'phone', 'line1', 'line2', 'city', 'state', 'pincode'].map((field) => (
            <input
              key={field}
              className="input"
              placeholder={field === 'line1' ? 'Address line 1' : field}
              value={form[field]}
              onChange={(e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))}
            />
          ))}
          <div className="grid gap-3 sm:grid-cols-2">
            {['cod', 'razorpay'].map((method) => (
              <button key={method} type="button" onClick={() => setPaymentMethod(method)} className={`rounded-2xl border px-4 py-3 text-sm font-semibold ${paymentMethod === method ? 'border-brand-600 bg-brand-50 text-brand-800' : 'border-slate-200 bg-white text-slate-600'}`}>
                {method === 'cod' ? 'Cash on delivery' : 'Razorpay online payment'}
              </button>
            ))}
          </div>
          <button type="submit" className="btn-primary w-full">Place order</button>
        </form>
        <div className="card p-6">
          <div className="text-sm font-semibold text-slate-500">Order summary</div>
          <div className="mt-3 text-2xl font-black text-slate-900">₹{subtotal + Math.round(subtotal * 0.05)}</div>
          <div className="mt-2 text-sm text-slate-500">{cart.items.length} items in checkout</div>
        </div>
      </div>
    </section>
  );
}