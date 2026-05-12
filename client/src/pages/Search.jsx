import { useEffect, useState } from 'react';
import SEO from '../components/SEO';
import api from '../api';
import ProductCard from '../components/ProductCard';

export default function Search() {
  const [term, setTerm] = useState('');
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!term) {
      setResults([]);
      return;
    }
    const timer = setTimeout(() => {
      api.get(`/products?q=${encodeURIComponent(term)}`).then((res) => setResults(res.data.products || [])).catch(() => setResults([]));
    }, 300);
    return () => clearTimeout(timer);
  }, [term]);

  return (
    <section className="container-shell py-8">
      <SEO title="Search" description="Search products by name or category." />
      <div className="card p-8">
        <h1 className="text-3xl font-black text-slate-900">Search</h1>
        <input className="input mt-5" placeholder="Search for fruits, snacks, dairy..." value={term} onChange={(e) => setTerm(e.target.value)} />
        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((product) => <ProductCard key={product._id} product={product} />)}
        </div>
      </div>
    </section>
  );
}