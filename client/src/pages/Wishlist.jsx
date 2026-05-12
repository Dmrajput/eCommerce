import { useSelector } from 'react-redux';
import SEO from '../components/SEO';

export default function Wishlist() {
  const items = useSelector((state) => state.wishlist.items);

  return (
    <section className="container-shell py-8">
      <SEO title="Wishlist" description="Saved products." />
      <div className="card p-8">
        <h1 className="text-3xl font-black text-slate-900">Wishlist</h1>
        <p className="mt-2 text-slate-500">{items.length ? `${items.length} products saved locally.` : 'Wishlist state persists locally and can be synced to the user profile later.'}</p>
      </div>
    </section>
  );
}