import { useEffect, useState } from 'react';
import SEO from '../components/SEO';
import api from '../api';
import ProductCard from '../components/ProductCard';

export default function Deals() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get('/products/deals').then((res) => setItems(res.data.products || [])).catch(() => setItems([]));
  }, []);

  return (
    <section className="container-shell py-8">
      <SEO title="Deals" description="Deal of the day and flash offers." />
      <div className="card p-8">
        <h1 className="text-3xl font-black text-slate-900">Deal of the day</h1>
        <p className="mt-2 text-slate-500">The deals endpoint is ready and renders on the home page too.</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((product) => <ProductCard key={product._id} product={product} />)}
        </div>
      </div>
    </section>
  );
}