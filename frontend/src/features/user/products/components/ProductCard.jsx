import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, Zap } from 'lucide-react';
import { useCart } from '../../../../app/store';
import { getProductPath } from '../productRoutes';

export function ProductCard({ product }) {
  const { cart, addToCart, updateQuantity } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const cartItem = cart.find((item) => item.product.id === product.id);
  const quantity = cartItem?.quantity || 0;

  const handleQuickBuy = () => {
    if (quantity === 0) addToCart(product, 1);
    navigate('/checkout', {
      state: { returnTo: `${location.pathname}${location.search}` },
    });
  };

  return (
    <article className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-2.5 transition hover:border-amber-300 hover:shadow-md sm:p-3">
      <Link
        to={getProductPath(product)}
        state={{ fromCatalog: true }}
        aria-label={`View ${product.name} details`}
        className="flex flex-1 flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
      >
        <img
          src={product.image}
          alt={product.name}
          className="aspect-square w-full rounded-md bg-slate-100 object-cover"
        />

        <div className="mt-1.5 flex items-center gap-1.5">
          <span className="rounded bg-rose-700 px-2 py-0.5 text-[10px] font-extrabold text-white">
            {product.discountPercentage}% off
          </span>
          <span className="text-[10px] font-bold text-rose-600">Great Indian Festival</span>
        </div>

        <div className="mt-2 flex items-center justify-between gap-2 text-[10px] text-slate-500">
          <span className="truncate font-bold uppercase text-slate-600">{product.brand}</span>
          <span className="shrink-0 text-cyan-800">{product.state}</span>
        </div>

        <h3
          className="mt-1 line-clamp-2 text-xs font-semibold leading-snug text-slate-900 hover:text-amber-700 sm:text-sm"
          title={product.name}
        >
          {product.name}
        </h3>

        <div className="mt-1.5 flex items-center gap-1 text-xs">
          <span className="inline-flex items-center gap-0.5 font-bold text-amber-700">
            {product.rating}
            <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
          </span>
          <span className="text-[11px] text-cyan-800">
            ({product.reviewsCount.toLocaleString('en-IN')})
          </span>
        </div>

        <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="text-base font-extrabold text-slate-900 sm:text-lg">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          <span className="text-[11px] text-slate-500 line-through">
            ₹{product.originalPrice.toLocaleString('en-IN')}
          </span>
          <span className="text-[11px] font-bold text-emerald-700">
            Save ₹{(product.originalPrice - product.price).toLocaleString('en-IN')}
          </span>
        </div>

        <p className="mt-1.5 text-[11px] text-slate-600">
          <span className="font-black italic text-cyan-700">prime</span>
          <span> FREE Delivery Tomorrow</span>
        </p>
      </Link>

      <div className="mt-2 flex flex-col gap-1.5">
        {quantity === 0 ? (
          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-amber-500 bg-amber-300 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-amber-400 sm:py-2"
          >
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </button>
        ) : (
          <div className="flex items-center justify-between rounded-full border border-amber-300 bg-amber-50 px-3 py-1">
            <span className="text-xs font-semibold text-amber-900">In Cart</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={`Remove one ${product.name} from cart`}
                onClick={() => updateQuantity(product.id, quantity - 1)}
                className="h-6 w-6 rounded-full bg-white text-sm font-bold text-slate-700 shadow-sm hover:bg-slate-100"
              >
                -
              </button>
              <span className="min-w-4 text-center text-xs font-bold text-slate-900">{quantity}</span>
              <button
                type="button"
                aria-label={`Add one ${product.name} to cart`}
                onClick={() => updateQuantity(product.id, quantity + 1)}
                className="h-6 w-6 rounded-full bg-amber-300 text-sm font-bold text-slate-900 shadow-sm hover:bg-amber-400"
              >
                +
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={handleQuickBuy}
          className="flex w-full items-center justify-center gap-1.5 rounded-full bg-amber-600 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-amber-700 sm:py-2"
        >
          <Zap className="h-3.5 w-3.5 fill-current" />
          Buy Now
        </button>
      </div>
    </article>
  );
}
