import { Link, NavLink } from 'react-router-dom';

const links = [
  ['Dashboard', '/admin'],
  ['Products', '/admin/products'],
  ['Categories', '/admin/categories'],
  ['Banners', '/admin/banners'],
  ['Coupons', '/admin/coupons'],
  ['Orders', '/admin/orders'],
  ['Customers', '/admin/customers'],
  ['Shipping', '/admin/shipping']
];

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="flex min-h-screen">
        <aside className="hidden w-72 border-r border-white/10 bg-slate-950/95 p-6 lg:block">
          <Link to="/" className="text-2xl font-black text-white">GreenCart Admin</Link>
          <p className="mt-2 text-sm text-slate-400">Store operations, analytics, and controls.</p>
          <nav className="mt-8 grid gap-2">
            {links.map(([label, to]) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/admin'}
                className={({ isActive }) => `rounded-2xl px-4 py-3 text-sm font-semibold transition ${isActive ? 'bg-brand-600 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </aside>
        <section className="flex-1">
          <div className="border-b border-white/10 bg-slate-950/80 px-5 py-4 backdrop-blur lg:px-8">
            <div className="text-sm uppercase tracking-[0.3em] text-brand-300">Admin Panel</div>
          </div>
          <div className="p-4 lg:p-8">{children}</div>
        </section>
      </div>
    </div>
  );
}