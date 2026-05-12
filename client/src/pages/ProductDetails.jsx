import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Heart, MessageCircle } from 'lucide-react';
import SEO from '../components/SEO';
import QuantityPicker from '../components/QuantityPicker';
import api from '../api';
import { addLocalItem } from '../redux/slices/cartSlice';
import { openCartDrawer } from '../redux/slices/uiSlice';

export default function ProductDetails() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [variant, setVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch();

  useEffect(() => {
    api.get(`/products/${slug}`).then((res) => {
      setProduct(res.data.product);
      setVariant(res.data.product?.variants?.[0] || null);
    });
  }, [slug]);

  const handleWhatsApp = () => {
    const text = encodeURIComponent(`Hi, I want to order ${product.name} (${variant?.label}) x ${quantity}`);
    window.open(`https://wa.me/911234567890?text=${text}`, '_blank');
  };

  const handleAddToCart = () => {
    dispatch(addLocalItem({
      key: `${product._id}-${variant?._id || 'default'}`,
      productId: product._id,
      variantId: variant?._id || 'default',
      quantity,
      name: product.name,
      variantLabel: variant?.label || 'Default',
      price: variant?.price || 0,
      image: product.images?.[0] || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80'
    }));
    dispatch(openCartDrawer());
  };

  if (!product) return <div className="container-shell py-10">Loading...</div>;

  return (
    <section className="container-shell py-8">
      <SEO title={product.name} description={product.description} />
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="card overflow-hidden p-4">
          <img
            src={product.images?.[0] || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80'}
            alt={product.name}
            className="h-[420px] w-full rounded-3xl object-cover"
          />
        </div>
        <div className="space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-brand-700">{product.category?.name}</p>
            <h1 className="mt-2 text-4xl font-black text-slate-900">{product.name}</h1>
            <p className="mt-3 text-slate-600">{product.description}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {product.variants?.map((item) => (
              <button key={item._id} type="button" onClick={() => setVariant(item)} className={`rounded-full border px-4 py-2 text-sm font-semibold ${variant?._id === item._id ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-200 bg-white text-slate-700'}`}>
                {item.label} - ₹{item.price}
              </button>
            ))}
          </div>
          <div className="card flex flex-wrap items-center justify-between gap-4 p-5">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-slate-500">Price</div>
              <div className="text-3xl font-black text-slate-900">₹{variant?.price || 0}</div>
            </div>
            <QuantityPicker value={quantity} onChange={setQuantity} max={variant?.stock || 20} />
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="btn-primary" onClick={handleAddToCart}>Add to cart</button>
            <button type="button" className="btn-soft gap-2" onClick={handleWhatsApp}><MessageCircle size={16} /> WhatsApp order</button>
            <Link to="/wishlist" className="btn-soft gap-2"><Heart size={16} /> Wishlist</Link>
          </div>
        </div>
      </div>
    </section>
  );
}