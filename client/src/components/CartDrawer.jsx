import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { closeCartDrawer } from '../redux/slices/uiSlice';

export default function CartDrawer() {
  const open = useSelector((state) => state.ui.cartDrawerOpen);
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className={`fixed inset-0 z-50 transition ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      <button type="button" className={`absolute inset-0 bg-slate-900/50 transition ${open ? 'opacity-100' : 'opacity-0'}`} onClick={() => dispatch(closeCartDrawer())} />
      <aside className={`absolute right-0 top-0 h-full w-full max-w-md bg-white p-5 shadow-2xl transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Your cart</h2>
            <p className="text-sm text-slate-500">{cart.items.length} items ready to checkout</p>
          </div>
          <button type="button" onClick={() => dispatch(closeCartDrawer())} className="rounded-full border border-slate-200 p-2">
            <X size={18} />
          </button>
        </div>
        <div className="space-y-3 overflow-auto pr-1" style={{ maxHeight: 'calc(100vh - 220px)' }}>
          {cart.items.length ? cart.items.map((item) => (
            <div key={item.key} className="flex gap-3 rounded-3xl border border-slate-100 p-3">
              <img src={item.image} alt={item.name} className="h-20 w-20 rounded-2xl object-cover" />
              <div className="flex-1">
                <div className="text-sm font-bold text-slate-900">{item.name}</div>
                <div className="text-xs text-slate-500">{item.variantLabel}</div>
                <div className="mt-2 flex items-center justify-between text-sm font-semibold text-slate-700">
                  <span>Qty {item.quantity}</span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              </div>
            </div>
          )) : <p className="rounded-3xl bg-slate-50 p-6 text-center text-sm text-slate-500">Your cart is empty.</p>}
        </div>
        <div className="absolute bottom-0 left-0 right-0 border-t border-slate-100 bg-white p-5">
          <div className="mb-4 flex items-center justify-between text-sm font-semibold">
            <span>Subtotal</span>
            <span>₹{cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)}</span>
          </div>
          <Link to="/checkout" onClick={() => dispatch(closeCartDrawer())} className="btn-primary w-full">
            Proceed to checkout
          </Link>
        </div>
      </aside>
    </div>
  );
}