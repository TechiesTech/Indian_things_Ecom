import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ChevronRight,
  MapPin,
  RotateCcw,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  Zap,
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Product } from '../data/products';

interface ProductDetailPageProps {
  product: Product;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ product }) => {
  const {
    addToCart,
    currentCity,
    currentPincode,
  } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const viewingProduct = product;
  const [selectedVariant, setSelectedVariant] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedVariant('');
    setQuantity(1);
  }, [product.id]);

  const currentVariant =
    selectedVariant || (viewingProduct.variants ? viewingProduct.variants.options[0] : undefined);

  const handleBackToShopping = () => {
    if (location.state?.fromCatalog === true) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  const handleAddToCart = () => {
    addToCart(viewingProduct, quantity, currentVariant);
  };

  const handleBuyNow = () => {
    addToCart(viewingProduct, quantity, currentVariant);
    navigate('/checkout', {
      state: { returnTo: `${location.pathname}${location.search}` },
    });
  };

  return (
    <section aria-label="Product details" className="mx-auto w-full max-w-[1440px] px-4 py-5 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1 text-xs text-slate-500">
        <button
          onClick={handleBackToShopping}
          className="inline-flex items-center gap-1 font-semibold text-slate-700 hover:text-amber-700"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to shopping
        </button>
        <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
        <span>{viewingProduct.categoryLabel}</span>
        <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
        <span>{viewingProduct.state}</span>
      </nav>

      <div className="grid items-start gap-6 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)_290px]">
        <section aria-label="Product images" className="flex flex-col-reverse gap-3 sm:flex-row lg:sticky lg:top-4">
          <div className="flex shrink-0 gap-2 sm:flex-col">
            <div className="h-12 w-12 overflow-hidden rounded-md border-2 border-sky-600 bg-white p-0.5">
              <img src={viewingProduct.image} alt="" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="relative min-w-0 flex-1 overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="aspect-square w-full bg-slate-50">
              <img
                src={viewingProduct.image}
                alt={viewingProduct.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain p-3"
              />
            </div>
            <div className="absolute left-3 top-3 flex flex-wrap gap-2">
              {viewingProduct.discountPercentage > 0 && (
                <span className="rounded bg-rose-600 px-2.5 py-1 text-xs font-bold text-white shadow">
                  Festival Deal · {viewingProduct.discountPercentage}% OFF
                </span>
              )}
              {viewingProduct.giTag && (
                <span className="rounded bg-emerald-700 px-2.5 py-1 text-xs font-bold text-white shadow">
                  GI Tagged
                </span>
              )}
            </div>
            <p className="border-t border-slate-100 py-2 text-center text-xs text-slate-500">
              {viewingProduct.name}
            </p>
          </div>
        </section>

        <section className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold uppercase tracking-wide text-slate-600">{viewingProduct.brand}</span>
            {viewingProduct.state && (
              <>
                <span className="text-slate-300">|</span>
                <span className="font-semibold text-amber-800">{viewingProduct.state}</span>
              </>
            )}
            {viewingProduct.originCity && <span className="text-slate-500">· {viewingProduct.originCity}</span>}
          </div>

          <h1 className="mt-2 text-xl font-semibold leading-snug text-slate-900 sm:text-2xl">
            {viewingProduct.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
            <span className="font-semibold text-sky-700 hover:underline">{viewingProduct.brand}</span>
            <span className="flex items-center gap-1 rounded bg-amber-50 px-2 py-1 font-bold text-amber-800">
              {viewingProduct.rating}
              <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
            </span>
            <span className="text-sky-700">{viewingProduct.reviewsCount.toLocaleString('en-IN')} ratings</span>
          </div>

          {viewingProduct.badge && (
            <div className="mt-3">
              <span className="rounded bg-rose-700 px-2 py-1 text-xs font-bold text-white">
                {viewingProduct.badge}
              </span>
            </div>
          )}

          <div className="my-4 border-t border-slate-200" />

          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="text-sm font-semibold text-rose-700">-{viewingProduct.discountPercentage}%</span>
            <span className="text-3xl font-semibold text-slate-900">
              ₹{viewingProduct.price.toLocaleString('en-IN')}
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            M.R.P.: <span className="line-through">₹{viewingProduct.originalPrice.toLocaleString('en-IN')}</span>
            <span className="ml-2">Inclusive of all taxes</span>
          </p>

          <div className="mt-4 rounded-lg border border-slate-200 bg-white">
            <h2 className="border-b border-slate-100 px-4 py-2.5 text-sm font-bold text-slate-900">Offers</h2>
            <div className="grid gap-3 p-3 sm:grid-cols-2">
              <div className="rounded-md border border-slate-200 p-3">
                <p className="text-xs font-bold text-slate-900">Bank Offer</p>
                <p className="mt-1 text-xs text-slate-600">
                  Save up to ₹{Math.min(500, Math.round(viewingProduct.price * 0.1)).toLocaleString('en-IN')} with eligible bank cards.
                </p>
              </div>
              <div className="rounded-md border border-slate-200 p-3">
                <p className="text-xs font-bold text-slate-900">Festival Price</p>
                <p className="mt-1 text-xs text-slate-600">
                  Save ₹{(viewingProduct.originalPrice - viewingProduct.price).toLocaleString('en-IN')} on this deal.
                </p>
              </div>
            </div>
          </div>

          {viewingProduct.variants && (
            <div className="mt-5">
              <h2 className="text-sm font-bold text-slate-900">
                {viewingProduct.variants.label}: <span className="font-normal">{currentVariant}</span>
              </h2>
              <div className="mt-2 flex flex-wrap gap-2">
                {viewingProduct.variants.options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedVariant(option)}
                    className={`rounded-md border px-3 py-2 text-xs transition-colors ${
                      currentVariant === option
                        ? 'border-sky-700 bg-sky-50 font-bold text-sky-900 ring-1 ring-sky-700'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-slate-500'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6">
            <h2 className="text-base font-bold text-slate-900">About this item</h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">{viewingProduct.description}</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {viewingProduct.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <aside className="rounded-xl border border-slate-300 bg-white p-4 shadow-sm md:col-span-2 lg:col-span-1 lg:sticky lg:top-4">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-semibold text-slate-900">
              ₹{viewingProduct.price.toLocaleString('en-IN')}
            </span>
            <span className="text-xs text-slate-500 line-through">
              ₹{viewingProduct.originalPrice.toLocaleString('en-IN')}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-600">Inclusive of all taxes</p>

          <p className="mt-4 flex items-start gap-2 text-sm text-slate-700">
            <Truck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
            <span>
              FREE delivery to <strong>{currentCity} {currentPincode}</strong>
            </span>
          </p>
          <button
            type="button"
            onClick={() => navigate('/delivery-location', {
              state: { returnTo: `${location.pathname}${location.search}` },
            })}
            className="mt-2 flex items-center gap-1 text-xs font-semibold text-sky-700 hover:underline"
          >
            <MapPin className="h-3.5 w-3.5" />
            Change delivery location
          </button>

          <p className="mt-4 text-sm font-semibold text-emerald-700">In stock</p>
          <label className="mt-3 block text-xs font-semibold text-slate-700" htmlFor="product-quantity">
            Quantity
          </label>
          <select
            id="product-quantity"
            value={quantity}
            onChange={(event) => setQuantity(Number(event.target.value))}
            className="mt-1 w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm shadow-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
          >
            {[1, 2, 3, 4, 5].map((count) => (
              <option key={count} value={count}>{count}</option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleAddToCart}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-amber-300 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-400"
          >
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </button>
          <button
            type="button"
            onClick={handleBuyNow}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
          >
            <Zap className="h-4 w-4 fill-current" />
            Buy Now
          </button>

          <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
            <p className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-700" /> Secure transaction</p>
            <p className="flex items-center gap-2"><RotateCcw className="h-4 w-4 text-sky-700" /> 7-day returns</p>
            <p className="flex items-center gap-2"><Award className="h-4 w-4 text-amber-700" /> Authentic Indian craftsmanship</p>
          </div>
        </aside>
      </div>
    </section>
  );
};
