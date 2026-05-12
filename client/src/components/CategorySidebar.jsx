import { Link } from 'react-router-dom';

export default function CategorySidebar({ categories = [] }) {
  return (
    <aside className="card sticky top-24 p-4">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-extrabold uppercase tracking-[0.3em] text-slate-500">Categories</h3>
      </div>
      <div className="grid gap-2">
        <Link to="/products" className="rounded-2xl bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-800">All Products</Link>
        {categories.map((category) => (
          <Link key={category._id} to={`/products?category=${category._id}`} className="rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
            {category.name}
          </Link>
        ))}
      </div>
    </aside>
  );
}