import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import ProductCard from '../components/ProductCard';
import CategorySidebar from '../components/CategorySidebar';
import api from '../api';

export default function Home() {
  const [banners, setBanners] = useState([]);
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [deals, setDeals] = useState([]);

  useEffect(() => {
    Promise.all([
      api.get('/banners'),
      api.get('/categories'),
      api.get('/products/featured'),
      api.get('/products/deals')
    ]).then(([bannerRes, categoryRes, featuredRes, dealRes]) => {
      setBanners(bannerRes.data.banners || []);
      setCategories(categoryRes.data.categories || []);
      setFeatured(featuredRes.data.products || []);
      setDeals(dealRes.data.products || []);
    }).catch(() => {
      setCategories([]);
      setFeatured([]);
      setDeals([]);
    });
  }, []);

  return (
    <>
      <SEO title="Home" description="Fresh groceries, daily essentials, and quick delivery." />
      <section className="container-shell py-6 lg:py-10">
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <CategorySidebar categories={categories} />
          <div className="space-y-6">
            <div className="card overflow-hidden bg-slate-950 text-white">
              <div className="grid gap-8 p-6 lg:grid-cols-2 lg:p-10">
                <div className="space-y-5">
                  <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.3em] text-brand-200">Blinkit-style grocery MVP</span>
                  <h1 className="text-4xl font-black leading-tight lg:text-6xl">Groceries that move at neighborhood speed.</h1>
                  <p className="max-w-xl text-base text-slate-300 lg:text-lg">Build your store with fast shopping, variant-based products, coupons, checkout, and an admin panel designed for daily operations.</p>
                  <div className="flex flex-wrap gap-3">
                    <Link to="/products" className="btn-primary">Shop now</Link>
                    <Link to="/deals" className="btn-soft">Deal of the day</Link>
                  </div>
                </div>
                <div className="grid gap-4">
                  {(banners.length ? banners : [
                    { title: 'Fresh fruit drops', subtitle: 'Seasonal produce and same-day essentials' },
                    { title: 'Bulk savings', subtitle: 'Coupons, combos, and flash deals' }
                  ]).map((banner, index) => (
                    <div key={index} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                      <div className="text-sm uppercase tracking-[0.3em] text-brand-200">Banner {index + 1}</div>
                      <h2 className="mt-3 text-2xl font-extrabold">{banner.title}</h2>
                      <p className="mt-2 text-sm text-slate-300">{banner.subtitle}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="card p-5 lg:p-7">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-brand-700">Featured</p>
                  <h2 className="text-2xl font-black text-slate-900">Popular picks</h2>
                </div>
                <Link to="/products" className="text-sm font-semibold text-brand-700">View all</Link>
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {featured.slice(0, 3).map((product) => <ProductCard key={product._id} product={product} />)}
              </div>
            </div>

            <div className="card p-5 lg:p-7">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-amber-600">Deal of the day</p>
                  <h2 className="text-2xl font-black text-slate-900">Limited-time offers</h2>
                </div>
                <Link to="/deals" className="text-sm font-semibold text-brand-700">Browse deals</Link>
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {deals.slice(0, 3).map((product) => <ProductCard key={product._id} product={product} />)}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}