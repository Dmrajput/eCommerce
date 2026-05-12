import SEO from '../components/SEO';

export default function Orders() {
  return (
    <section className="container-shell py-8">
      <SEO title="Orders" description="Order history and status tracking." />
      <div className="card p-8">
        <h1 className="text-3xl font-black text-slate-900">Order history</h1>
        <p className="mt-2 text-slate-500">The backend exposes customer and admin order endpoints. This page is ready to be connected to them.</p>
      </div>
    </section>
  );
}