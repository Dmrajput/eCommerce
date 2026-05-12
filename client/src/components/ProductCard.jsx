import { Heart, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addLocalItem } from '../redux/slices/cartSlice';
import { toggleWishlist } from '../redux/slices/wishlistSlice';
import { openCartDrawer } from '../redux/slices/uiSlice';

export default function ProductCard({ product, onAdd }) {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.wishlist.items);
  const variant = product?.variants?.[0];
  const inWishlist = wishlist.includes(product._id);

  const handleAdd = () => {
    if (onAdd) {
      onAdd(product);
      return;
    }

    dispatch(addLocalItem({
      key: `${product._id}-${variant?._id || 'default'}`,
      productId: product._id,
      variantId: variant?._id || 'default',
      quantity: 1,
      name: product.name,
      variantLabel: variant?.label || 'Default',
      price: variant?.price ?? product.price ?? 0,
      image: product.images?.[0] || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80'
    }));
    dispatch(openCartDrawer());
  };

  return (
    <article className="card group overflow-hidden p-3 transition hover:-translate-y-1 hover:shadow-glow">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-50 to-white">
        <img
          src={product.images?.[0] || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80'}
          alt={product.name}
          className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <button
          type="button"
          className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow"
          onClick={() => dispatch(toggleWishlist(product._id))}
        >
          <Heart className={inWishlist ? 'fill-rose-500 text-rose-500' : ''} size={18} />
        </button>
        {product.dealOfDay && <span className="absolute left-3 top-3 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-slate-900">Deal</span>}
      </div>
      <div className="space-y-3 p-2 pt-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-brand-700">{product.category?.name || 'Groceries'}</p>
            <Link to={`/products/${product.slug}`} className="mt-1 line-clamp-2 text-base font-extrabold text-slate-900">
              {product.name}
            </Link>
          </div>
          <div className="text-right">
            <div className="text-lg font-extrabold text-slate-900">₹{variant?.price ?? product.price ?? 0}</div>
            {variant?.compareAtPrice > variant?.price && <div className="text-xs text-slate-400 line-through">₹{variant.compareAtPrice}</div>}
          </div>
        </div>
        <div className="flex items-center justify-between gap-2">
          <button type="button" className="btn-soft w-full gap-2" onClick={handleAdd}>
            <ShoppingCart size={16} /> Add
          </button>
          <button type="button" className="rounded-full border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700" onClick={() => dispatch(openCartDrawer())}>
            Cart
          </button>
        </div>
      </div>
    </article>
  );
}