import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="container-shell flex min-h-[70vh] items-center justify-center py-10 text-center">
      <div className="card max-w-xl p-10">
        <h1 className="text-5xl font-black text-slate-900">404</h1>
        <p className="mt-3 text-slate-500">The page you are looking for does not exist.</p>
        <Link to="/" className="btn-primary mt-6">Back home</Link>
      </div>
    </section>
  );
}