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
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../../../app/store';
import { getProductPath } from './productRoutes';
import { PRODUCTS } from './products';

export const ProductDetailPage = ({ product }) => {
  const { addToCart, currentCity, currentPincode } = useCart();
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
  const savings = viewingProduct.originalPrice - viewingProduct.price;
  const origin = [viewingProduct.originCity, viewingProduct.state].filter(Boolean).join(', ');
  const relatedProducts = [
    ...PRODUCTS.filter(
      (item) => item.id !== viewingProduct.id && item.category === viewingProduct.category,
    ),
    ...PRODUCTS.filter(
      (item) => item.id !== viewingProduct.id && item.category !== viewingProduct.category,
    ),
  ].slice(0, 4);
  const specifications = [
    { label: 'Product category', value: viewingProduct.categoryLabel },
    { label: 'Brand / Artisan', value: viewingProduct.brand },
    { label: 'Craft origin', value: origin || viewingProduct.state || 'India' },
    {
      label: 'GI certification',
      value: viewingProduct.giTag ? 'GI tagged and verified' : 'Standard product',
    },
    {
      label: viewingProduct.variants?.label || 'Availability',
      value: currentVariant || (viewingProduct.inStock ? 'In stock' : 'Out of stock'),
    },
    {
      label: 'Key detail',
      value: viewingProduct.highlights[0] || viewingProduct.description,
    },
  ];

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
    <section
      aria-label="Product details"
      className="mx-auto w-full max-w-[1440px] px-4 py-4 sm:px-6 lg:px-8"
    >
      <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1 text-xs">
        <button
          onClick={handleBackToShopping}
          className="inline-flex items-center gap-1 font-semibold text-amber-800 hover:text-amber-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to shopping
        </button>
        <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
        <span className="text-slate-500">{viewingProduct.categoryLabel}</span>
        <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
        <span className="text-slate-500">{viewingProduct.state}</span>
        <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
        <span className="font-semibold text-slate-700">{viewingProduct.name.split(' ').slice(-2).join(' ')}</span>
      </nav>

      <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
        <div className="product-details-grid items-start">
          <section aria-label="Product images" className="flex min-w-0 flex-col gap-3 sm:flex-row">
            <div className="flex shrink-0 gap-2 sm:flex-col">
              <div className="h-12 w-12 overflow-hidden rounded-md border-2 border-rose-600 bg-white p-0.5">
                <img src={viewingProduct.image} alt="" className="h-full w-full object-cover" />
              </div>
              {viewingProduct.giTag && (
                <div className="flex h-12 w-12 flex-col items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-emerald-700">
                  <Award className="h-4 w-4" />
                  <span className="text-[9px] font-extrabold">GI</span>
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1 overflow-hidden rounded-lg border border-slate-200 bg-white">
              <div className="relative aspect-[4/3] bg-slate-50">
                <img
                  src={viewingProduct.image}
                  alt={viewingProduct.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain p-3"
                />
                <div className="absolute left-2 top-2 flex flex-wrap gap-1.5">
                  {viewingProduct.discountPercentage > 0 && (
                    <span className="rounded bg-rose-700 px-2 py-1 text-[10px] font-extrabold text-white">
                      Festival Deal · {viewingProduct.discountPercentage}% OFF
                    </span>
                  )}
                  {viewingProduct.giTag && (
                    <span className="rounded bg-emerald-700 px-2 py-1 text-[10px] font-extrabold text-white">
                      GI Tagged
                    </span>
                  )}
                </div>
              </div>
              <p className="border-t border-slate-100 px-2 py-2 text-center text-[10px] text-slate-500">
                {viewingProduct.name}
              </p>
            </div>
          </section>

          <section className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
              <span className="font-extrabold uppercase tracking-wide text-rose-800">
                {viewingProduct.brand}
              </span>
              {viewingProduct.state && (
                <>
                  <span className="text-slate-300">·</span>
                  <span className="font-semibold text-slate-600">{viewingProduct.state}</span>
                </>
              )}
              {viewingProduct.originCity && (
                <span className="text-amber-800">· {viewingProduct.originCity}</span>
              )}
            </div>

            <h1 className="mt-1 text-xl font-bold leading-snug text-slate-900 sm:text-2xl">
              {viewingProduct.name}
            </h1>

            <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
              <span className="font-bold text-slate-800">{viewingProduct.rating.toFixed(1)}</span>
              <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
              <span className="text-amber-800">
                {viewingProduct.reviewsCount.toLocaleString('en-IN')} ratings
              </span>
            </div>

            {viewingProduct.badge && (
              <div className="mt-2">
                <span className="rounded bg-rose-700 px-2 py-1 text-[10px] font-bold text-white">
                  {viewingProduct.badge}
                </span>
              </div>
            )}

            <div className="my-3 border-t border-slate-200" />

            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span className="text-sm font-bold text-rose-700">
                -{viewingProduct.discountPercentage}%
              </span>
              <span className="text-2xl font-bold text-slate-900">
                ₹{viewingProduct.price.toLocaleString('en-IN')}
              </span>
              <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                Save ₹{savings.toLocaleString('en-IN')}
              </span>
            </div>
            <p className="mt-1 text-[10px] text-slate-500">
              M.R.P.:{' '}
              <span className="line-through">
                ₹{viewingProduct.originalPrice.toLocaleString('en-IN')}
              </span>
              <span className="ml-1.5">Inclusive of all taxes</span>
            </p>

            <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50/70 p-2.5">
              <h2 className="mb-2 text-xs font-bold text-slate-900">Festival Offers</h2>
              <div className="grid gap-2 sm:grid-cols-2">
                <div className="rounded-md border border-slate-200 bg-white p-2">
                  <p className="text-[10px] font-bold text-slate-900">Bank Offer</p>
                  <p className="mt-0.5 text-[9px] leading-4 text-slate-600">
                    Save up to ₹{Math.min(500, Math.round(viewingProduct.price * 0.1)).toLocaleString('en-IN')} on eligible bank cards.
                  </p>
                </div>
                <div className="rounded-md border border-slate-200 bg-white p-2">
                  <p className="text-[10px] font-bold text-slate-900">Festival Price</p>
                  <p className="mt-0.5 text-[9px] leading-4 text-slate-600">
                    Save ₹{savings.toLocaleString('en-IN')} during the Great Indian Festival.
                  </p>
                </div>
              </div>
            </div>

            {viewingProduct.variants && (
              <div className="mt-3">
                <h2 className="text-xs font-bold text-slate-900">
                  {viewingProduct.variants.label}: <span className="font-normal">{currentVariant}</span>
                </h2>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {viewingProduct.variants.options.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSelectedVariant(option)}
                      aria-pressed={currentVariant === option}
                      className={`rounded border px-2.5 py-1.5 text-[10px] transition-colors ${
                        currentVariant === option
                          ? 'border-rose-600 bg-rose-50 font-bold text-rose-800 ring-1 ring-rose-600'
                          : 'border-slate-300 bg-white text-slate-700 hover:border-slate-500'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-3 border-t border-slate-200 pt-2.5">
              <h2 className="text-sm font-bold text-slate-900">About this item</h2>
              <p className="mt-1 text-[10px] leading-4 text-slate-700">{viewingProduct.description}</p>
              <ul className="mt-2 space-y-1 text-[10px] leading-4 text-slate-700">
                {viewingProduct.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-1.5">
                    <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <aside className="product-purchase-panel rounded-lg border border-slate-300 bg-white p-3 lg:sticky lg:top-24">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-slate-900">
                ₹{viewingProduct.price.toLocaleString('en-IN')}
              </span>
              <span className="text-[10px] text-slate-500 line-through">
                ₹{viewingProduct.originalPrice.toLocaleString('en-IN')}
              </span>
            </div>
            <p className="mt-0.5 text-[10px] text-slate-600">Inclusive of all taxes</p>

            <p className="mt-3 flex items-start gap-1.5 text-[10px] leading-4 text-slate-700">
              <Truck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
              <span>
                <strong>FREE delivery</strong> to <strong>{currentCity} {currentPincode}</strong>
              </span>
            </p>
            <button
              type="button"
              onClick={() =>
                navigate('/delivery-location', {
                  state: { returnTo: `${location.pathname}${location.search}` },
                })
              }
              className="mt-1 flex items-center gap-1 text-[10px] font-semibold text-amber-800 hover:underline"
            >
              <MapPin className="h-3 w-3" />
              Change delivery location
            </button>

            <p
              className={`mt-3 text-xs font-bold ${
                viewingProduct.inStock ? 'text-emerald-700' : 'text-rose-700'
              }`}
            >
              {viewingProduct.inStock ? 'In stock' : 'Currently unavailable'}
            </p>
            <label className="mt-2 block text-[10px] font-semibold text-slate-700" htmlFor="product-quantity">
              Quantity
            </label>
            <select
              id="product-quantity"
              value={quantity}
              onChange={(event) => setQuantity(Number(event.target.value))}
              className="mt-1 w-full rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs shadow-sm focus:border-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-200"
            >
              {[1, 2, 3, 4, 5].map((count) => (
                <option key={count} value={count}>
                  {count}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleAddToCart}
              className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-full bg-amber-300 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-400"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              Add to Cart
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              className="mt-1.5 flex w-full items-center justify-center gap-1.5 rounded-full bg-amber-600 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-700"
            >
              <Zap className="h-3.5 w-3.5 fill-current" />
              Buy Now
            </button>

            <div className="mt-3 space-y-1.5 border-t border-slate-100 pt-2.5 text-[10px] text-slate-600">
              <p className="flex items-center gap-1.5">
                <ShieldCheck className="h-3 w-3 text-emerald-700" /> Secure transaction
              </p>
              <p className="flex items-center gap-1.5">
                <RotateCcw className="h-3 w-3 text-rose-700" /> 7-day returns
              </p>
              <p className="flex items-center gap-1.5">
                <Award className="h-3 w-3 text-amber-700" /> Authentic Indian craftsmanship
              </p>
            </div>
          </aside>
        </div>
      </div>

      <section
        id="product-specifications"
        aria-labelledby="product-specifications-title"
        className="mt-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
      >
        <h2 id="product-specifications-title" className="text-base font-bold text-slate-900">
          Product Specifications &amp; Origin
        </h2>
        <p className="mt-0.5 text-[10px] text-slate-500">
          Product and artisan details for {viewingProduct.categoryLabel}.
        </p>
        <dl className="product-specifications-grid mt-3 gap-x-4">
          {specifications.map((specification) => (
            <div
              key={specification.label}
              className="product-specification-row text-[10px]"
            >
              <dt className="bg-slate-100 px-2 py-2 font-semibold text-slate-700">
                {specification.label}
              </dt>
              <dd className="px-2 py-2 text-slate-700">{specification.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        aria-labelledby="customer-reviews-title"
        className="mt-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
      >
        <div className="product-reviews-grid">
          <div>
            <h2 id="customer-reviews-title" className="text-base font-bold text-slate-900">
              Customer reviews
            </h2>
            <div className="mt-2 flex items-center gap-1">
              {Array.from({ length: 5 }, (_, index) => (
                <Star
                  key={index}
                  className={`h-4 w-4 ${
                    index < Math.round(viewingProduct.rating)
                      ? 'fill-amber-500 text-amber-500'
                      : 'text-slate-300'
                  }`}
                />
              ))}
            </div>
            <p className="mt-1 text-xs font-semibold text-slate-800">
              {viewingProduct.rating.toFixed(1)} out of 5
            </p>
            <p className="mt-0.5 text-[10px] text-slate-500">
              {viewingProduct.reviewsCount.toLocaleString('en-IN')} global ratings
            </p>
          </div>

          <div className="border-t border-slate-200 pt-4 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <h3 className="text-sm font-bold text-slate-900">Product highlights</h3>
            <ul className="mt-2 divide-y divide-slate-200">
              {viewingProduct.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2 py-2 text-[10px] leading-4">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span className="text-slate-700">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="related-products-title" className="mt-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 id="related-products-title" className="text-base font-bold text-slate-900">
            More GI Tagged &amp; Festival Picks
          </h2>
          <Link to="/" className="shrink-0 text-[10px] font-semibold text-amber-800 hover:text-amber-900">
            See all deals ›
          </Link>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3">
          {relatedProducts.map((item) => (
            <Link
              key={item.id}
              to={getProductPath(item)}
              state={{ fromCatalog: true }}
              className="flex min-w-0 flex-col rounded-lg border border-slate-200 bg-white p-2 transition hover:border-rose-300 hover:shadow-sm"
            >
              <img
                src={item.image}
                alt={item.name}
                className="aspect-[1.55] w-full rounded-md bg-slate-100 object-cover"
              />
              <span className="mt-1.5 text-[9px] font-extrabold uppercase text-amber-800">
                {item.state} · {item.giTag ? 'GI Tagged' : 'Festival Deal'}
              </span>
              <span className="mt-1 line-clamp-2 min-h-8 text-[10px] font-semibold leading-4 text-slate-900">
                {item.name}
              </span>
              <span className="mt-1 flex flex-wrap items-baseline gap-x-1.5 text-[10px]">
                <span className="font-bold text-slate-900">
                  ₹{item.price.toLocaleString('en-IN')}
                </span>
                <span className="text-slate-500 line-through">
                  ₹{item.originalPrice.toLocaleString('en-IN')}
                </span>
                <span className="font-semibold text-rose-700">{item.discountPercentage}% off</span>
              </span>
              <span className="mt-2 rounded-full bg-amber-300 py-1.5 text-center text-[10px] font-bold text-slate-950 hover:bg-amber-400">
                View Deal
              </span>
            </Link>
          ))}
        </div>
      </section>
    </section>
  );
};
