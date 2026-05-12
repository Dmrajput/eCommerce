import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Trash2 } from 'lucide-react';
import SEO from '../components/SEO';
import QuantityPicker from '../components/QuantityPicker';
import { clearLocalCart, removeLocalItem, updateLocalQuantity } from '../redux/slices/cartSlice';

export default function Cart() {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const subtotal = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section className="container-shell py-8">
      <SEO title="Cart" description="Review items before checkout." />
      <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="card p-5 lg:p-7">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-black text-slate-900">Your cart</h1>
            <button type="button" className="text-sm font-semibold text-rose-600" onClick={() => dispatch(clearLocalCart())}>Clear cart</button>
          </div>
          <div className="mt-6 space-y-4">
            {cart.items.length ? cart.items.map((item) => (
              <div key={item.key} className="flex flex-col gap-4 rounded-3xl border border-slate-100 p-4 sm:flex-row sm:items-center">
                <img src={item.image} alt={item.name} className="h-24 w-24 rounded-2xl object-cover" />
                <div className="flex-1">
                  <div className="text-lg font-bold text-slate-900">{item.name}</div>
                  <div className="text-sm text-slate-500">{item.variantLabel}</div>
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <QuantityPicker value={item.quantity} onChange={(next) => dispatch(updateLocalQuantity({ key: item.key, quantity: next }))} max={20} />
                    <button type="button" className="inline-flex items-center gap-2 text-sm font-semibold text-rose-600" onClick={() => dispatch(removeLocalItem(item.key))}>
                      <Trash2 size={16} /> Remove
                    </button>
                  </div>
                </div>
                <div className="text-right text-lg font-extrabold text-slate-900">₹{item.price * item.quantity}</div>
              </div>
            )) : <p className="rounded-3xl bg-slate-50 p-8 text-center text-slate-500">No items in your cart yet.</p>}
          </div>
        </div>
        <div className="card h-fit p-6">
          <h2 className="text-xl font-black text-slate-900">Order summary</h2>
          <div className="mt-5 space-y-3 text-sm">
            <div className="flex items-center justify-between"><span>Subtotal</span><span>₹{subtotal}</span></div>
            <div className="flex items-center justify-between"><span>Tax</span><span>₹{Math.round(subtotal * 0.05)}</span></div>
            <div className="flex items-center justify-between"><span>Shipping</span><span>Calculated at checkout</span></div>
          </div>
          <div className="mt-5 border-t border-slate-100 pt-4">
            <div className="flex items-center justify-between text-lg font-black text-slate-900"><span>Total</span><span>₹{subtotal + Math.round(subtotal * 0.05)}</span></div>
          </div>
          <Link to="/checkout" className="btn-primary mt-6 w-full">Continue to checkout</Link>
        </div>
      </div>
    </section>
  );
}