import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SEO from '../components/SEO';
import ProductCard from '../components/ProductCard';
import api from '../api';

export default function Products() {
  const [items, setItems] = useState([]);
  const [searchParams] = useSearchParams();
  const query = searchParams.toString();

  useEffect(() => {
    api.get(`/products?${query}`).then((res) => setItems(res.data.products || [])).catch(() => setItems([]));
  }, [query]);

  return (
    <section className="container-shell py-8">
      <SEO title="Shop" description="Browse groceries, essentials, and weekly deals." />
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-brand-700">Catalog</p>
        <h1 className="text-3xl font-black text-slate-900">All products</h1>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((product) => <ProductCard key={product._id} product={product} />)}
      </div>
    </section>
  );
}