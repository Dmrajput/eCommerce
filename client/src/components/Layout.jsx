import { Link, NavLink } from 'react-router-dom';
import { Menu, ShoppingCart, User, Heart, Search } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleMobileMenu, openCartDrawer } from '../redux/slices/uiSlice';

const navLinkClass = ({ isActive }) => `text-sm font-semibold transition ${isActive ? 'text-brand-700' : 'text-slate-600 hover:text-slate-900'}`;

export default function Layout({ children }) {
  const dispatch = useDispatch();
  const cartCount = useSelector((state) => state.cart.items.length);
  const mobileMenuOpen = useSelector((state) => state.ui.mobileMenuOpen);
  const token = useSelector((state) => state.auth.token);

  return (
    <div className="min-h-screen bg-mesh">
      <header className="sticky top-0 z-40 border-b border-white/60 bg-white/85 backdrop-blur-xl">
        <div className="container-shell flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-600 text-white shadow-glow">GC</div>
            <div>
              <div className="text-lg font-black tracking-tight text-slate-900">GreenCart</div>
              <div className="text-xs text-slate-500">Fresh grocery delivery</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            <NavLink to="/products" className={navLinkClass}>Shop</NavLink>
            <NavLink to="/deals" className={navLinkClass}>Deals</NavLink>
            <NavLink to="/search" className={navLinkClass}>Search</NavLink>
            <NavLink to="/wishlist" className={navLinkClass}>Wishlist</NavLink>
            {token && <NavLink to="/profile" className={navLinkClass}>Account</NavLink>}
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/search" className="rounded-full border border-slate-200 p-3 text-slate-600 lg:hidden"><Search size={18} /></Link>
            <button type="button" onClick={() => dispatch(openCartDrawer())} className="relative rounded-full border border-slate-200 p-3 text-slate-700">
              <ShoppingCart size={18} />
              {cartCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand-600 px-1 text-[10px] font-bold text-white">{cartCount}</span>}
            </button>
            <Link to={token ? '/profile' : '/login'} className="hidden rounded-full border border-slate-200 p-3 text-slate-700 sm:inline-flex">
              <User size={18} />
            </Link>
            <Link to="/wishlist" className="hidden rounded-full border border-slate-200 p-3 text-slate-700 sm:inline-flex">
              <Heart size={18} />
            </Link>
            <button type="button" className="rounded-full border border-slate-200 p-3 text-slate-700 lg:hidden" onClick={() => dispatch(toggleMobileMenu())}>
              <Menu size={18} />
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="border-t border-slate-100 bg-white lg:hidden">
            <div className="container-shell grid gap-3 py-4">
              <NavLink to="/products" className={navLinkClass}>Shop</NavLink>
              <NavLink to="/deals" className={navLinkClass}>Deals</NavLink>
              <NavLink to="/wishlist" className={navLinkClass}>Wishlist</NavLink>
              <NavLink to="/profile" className={navLinkClass}>Profile</NavLink>
            </div>
          </div>
        )}
      </header>
      <main>{children}</main>
    </div>
  );
}