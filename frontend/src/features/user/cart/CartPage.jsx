import React, { useState } from 'react';
import { Plus, Minus, ArrowLeft, ArrowRight, ShieldCheck, CheckCircle2, ShoppingBag, } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../../../app/store';
import { getProductPath } from '../products/productRoutes';
import { PRODUCTS } from '../products/products';
export const CartDrawer = () => {
    const { cart, removeFromCart, updateQuantity, totalItemsCount, subtotal, savingsTotal, shippingFee, appliedCoupon, couponDiscount, finalTotal, isAuthenticated, applyCoupon, removeCoupon, currentCity, } = useCart();
    const navigate = useNavigate();
    const location = useLocation();
    const returnTo = typeof location.state?.returnTo === 'string' ? location.state.returnTo : '/';
    const [couponInput, setCouponInput] = useState('');
    const [couponStatus, setCouponStatus] = useState(null);
    const handleApplyCoupon = (code) => {
        const res = applyCoupon(code);
        setCouponStatus(res.message);
        setTimeout(() => setCouponStatus(null), 3500);
    };
    const handleProceedToCheckout = () => {
        if (!isAuthenticated) {
            navigate('/login', {
                state: { returnTo: '/checkout' },
            });
            return;
        }
        navigate('/checkout', {
            state: { returnTo: `${location.pathname}${location.search}` },
        });
    };
    const freeDeliveryThreshold = 499;
    const isFreeDeliveryEligible = subtotal >= freeDeliveryThreshold;
    const amountNeededForFreeDelivery = Math.max(0, freeDeliveryThreshold - subtotal);
    const deliveryProgress = Math.min(100, Math.round((subtotal / freeDeliveryThreshold) * 100));
    const isCartEmpty = cart.length === 0;
    const recommendedProducts = [
        PRODUCTS.find((product) => product.id === 'prod-state-kashmir-1'),
        PRODUCTS.find((product) => product.id === 'prod-el-1'),
        PRODUCTS.find((product) => product.id === 'prod-state-assam-1'),
    ].filter(Boolean);
    return (<>
    <section className="mx-auto w-full max-w-7xl px-3 py-4 sm:px-4">
      <div className="grid items-start gap-3 md:grid-cols-[minmax(0,1fr)_304px]">
        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3">
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">Shopping Cart</h1>
              <p className="mt-0.5 text-xs text-slate-600">
                {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'} in your cart
              </p>
            </div>
            <button onClick={() => navigate(returnTo)} className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-800 hover:text-amber-700 hover:underline" aria-label="Continue shopping">
              <ArrowLeft className="h-3.5 w-3.5"/>
              Continue shopping
            </button>
          </div>
          {!isCartEmpty && (<div className="border-b border-slate-200 bg-white px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className={`h-4 w-4 shrink-0 ${isFreeDeliveryEligible ? 'text-emerald-600' : 'text-slate-400'}`}/>
                {isFreeDeliveryEligible ? (<span className="font-semibold text-emerald-700">Your order qualifies for free delivery.</span>) : (<span className="text-slate-700">
                    Add <strong className="text-slate-900">₹{amountNeededForFreeDelivery.toLocaleString('en-IN')}</strong> more for free delivery.
                  </span>)}
              </div>
              {!isFreeDeliveryEligible && (<div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full rounded-full bg-amber-400 transition-all" style={{ width: `${deliveryProgress}%` }}/>
                </div>)}
            </div>)}

          <div className="px-4 sm:px-5">
            {!isCartEmpty && (<div className="flex items-center justify-between border-b border-slate-200 py-3">
                <h2 className="text-lg font-semibold text-slate-900">
                  Cart items <span className="font-normal text-slate-500">({totalItemsCount})</span>
                </h2>
                <span className="hidden text-sm text-slate-500 sm:block">Price</span>
              </div>)}

            {isCartEmpty ? (<div className="flex min-h-[230px] flex-col items-center justify-center px-5 py-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
                  <ShoppingBag className="h-8 w-8 text-amber-600" strokeWidth={1.5}/>
                </div>
                <h3 className="mt-3 text-lg font-bold tracking-tight text-slate-900">Your Indian Things Cart is empty</h3>
                <p className="mt-1 max-w-md text-xs leading-5 text-slate-600">
                  Discover handcrafted GI-tagged favorites and everyday essentials, then they&apos;ll be waiting here when you&apos;re ready.
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <button onClick={() => navigate('/')} className="rounded-full bg-amber-400 px-5 py-2 text-xs font-semibold text-slate-950 shadow-sm transition-colors hover:bg-amber-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600">
                    Explore the store
                  </button>
                  {!isAuthenticated && (<button onClick={() => navigate('/login', { state: { returnTo: `${location.pathname}${location.search}` } })} className="rounded-full border border-slate-300 bg-white px-5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50">
                    Sign in to your account
                  </button>)}
                </div>
              </div>) : (<div>
                {cart.map((item) => (<article key={`${item.product.id}-${item.selectedVariant || 'default'}`} className="flex flex-col gap-4 border-b border-slate-200 py-5 last:border-b-0 sm:flex-row">
                    <Link to={getProductPath(item.product)} className="mx-auto h-32 w-32 shrink-0 overflow-hidden rounded-md bg-slate-50 sm:mx-0 sm:h-36 sm:w-36" aria-label={`View ${item.product.name}`}>
                      <img src={item.product.image} alt={item.product.name} referrerPolicy="no-referrer" className="h-full w-full object-contain mix-blend-multiply"/>
                    </Link>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col gap-2 sm:flex-row sm:justify-between">
                        <div className="min-w-0">
                          <Link to={getProductPath(item.product)} className="font-semibold leading-6 text-sky-800 hover:text-amber-700 hover:underline">
                            {item.product.name}
                          </Link>
                          <p className="mt-1 text-sm text-slate-600">
                            {item.product.brand} · {item.product.state}
                          </p>
                          {item.selectedVariant && (<p className="mt-1 text-sm text-slate-600">Style: {item.selectedVariant}</p>)}
                          <p className="mt-2 text-sm font-medium text-emerald-700">
                            {item.product.inStock ? 'In stock' : 'Currently unavailable'}
                          </p>
                          <p className="mt-1 text-sm text-slate-600">
                            {isFreeDeliveryEligible ? `FREE delivery to ${currentCity}` : `Delivery to ${currentCity} calculated at checkout`}
                          </p>
                        </div>

                        <div className="shrink-0 sm:text-right">
                          <p className="text-lg font-bold text-slate-900">
                            ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                          </p>
                          <p className="text-sm text-slate-500">
                            M.R.P.: <span className="line-through">₹{(item.product.originalPrice * item.quantity).toLocaleString('en-IN')}</span>
                          </p>
                          <p className="text-sm text-rose-700">
                            You save ₹{((item.product.originalPrice - item.product.price) * item.quantity).toLocaleString('en-IN')}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <div className="inline-flex items-center overflow-hidden rounded-full border border-slate-300 bg-slate-50">
                          <button onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.selectedVariant)} className="flex h-9 w-9 items-center justify-center text-slate-700 hover:bg-slate-200" aria-label="Decrease quantity">
                            <Minus className="h-4 w-4"/>
                          </button>
                          <span className="min-w-9 text-center text-sm font-semibold text-slate-900" aria-live="polite">
                            {item.quantity}
                          </span>
                          <button onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.selectedVariant)} className="flex h-9 w-9 items-center justify-center text-slate-700 hover:bg-slate-200" aria-label="Increase quantity">
                            <Plus className="h-4 w-4"/>
                          </button>
                        </div>
                        <span className="hidden h-5 border-l border-slate-300 sm:block"/>
                        <button onClick={() => removeFromCart(item.product.id, item.selectedVariant)} className="text-sm font-medium text-sky-800 hover:text-amber-700 hover:underline">
                          Delete
                        </button>
                      </div>
                    </div>
                  </article>))}
              </div>)}
          </div>
        </div>

        <aside className="space-y-3 lg:sticky lg:top-36">
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="flex items-start gap-2 text-xs">
              <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${isFreeDeliveryEligible && !isCartEmpty ? 'text-emerald-600' : 'text-cyan-700'}`}/>
              {isCartEmpty
                ? <p className="text-slate-700">FREE Delivery on orders above ₹499.</p>
                : isFreeDeliveryEligible
                  ? <p className="font-semibold text-emerald-700">Your order qualifies for free delivery.</p>
                  : <p className="text-slate-700">Add ₹{amountNeededForFreeDelivery.toLocaleString('en-IN')} more for free delivery.</p>}
            </div>

            <div className="mt-3 border-t border-slate-200 pt-3">
              {isCartEmpty ? (
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-800">
                  <span>Subtotal ({totalItemsCount} items):</span>
                  <span className="text-base font-bold text-slate-900">₹0</span>
                </div>
              ) : (
                <>
                  <h2 className="text-sm font-bold text-slate-900">Order summary</h2>
                  <dl className="mt-3 space-y-2 text-xs">
                    <div className="flex justify-between gap-3 text-slate-700">
                      <dt>Items ({totalItemsCount})</dt>
                      <dd>₹{(subtotal + savingsTotal).toLocaleString('en-IN')}</dd>
                    </div>
                    <div className="flex justify-between gap-3 text-emerald-700">
                      <dt>Discount</dt>
                      <dd>-₹{savingsTotal.toLocaleString('en-IN')}</dd>
                    </div>
                    {appliedCoupon && (<div className="flex justify-between gap-3 text-emerald-700">
                      <dt className="flex items-center gap-1">
                        Coupon ({appliedCoupon})
                        <button onClick={removeCoupon} className="text-[10px] text-cyan-800 underline">Remove</button>
                      </dt>
                      <dd>-₹{couponDiscount.toLocaleString('en-IN')}</dd>
                    </div>)}
                    <div className="flex justify-between gap-3 text-slate-700">
                      <dt>Delivery</dt>
                      <dd>{shippingFee === 0 ? <span className="text-emerald-700">FREE</span> : `₹${shippingFee}`}</dd>
                    </div>
                  </dl>
                  <div className="mt-3 flex justify-between border-t border-slate-200 pt-3 text-sm font-bold text-slate-900">
                    <span>Order total</span>
                    <span>₹{finalTotal.toLocaleString('en-IN')}</span>
                  </div>
                </>
              )}

              <button
                onClick={handleProceedToCheckout}
                disabled={isCartEmpty}
                className={`mt-3 flex w-full items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                  isCartEmpty
                    ? 'cursor-not-allowed bg-amber-200 text-slate-500'
                    : 'bg-amber-400 text-slate-950 hover:bg-amber-500'
                }`}
              >
                Proceed to Buy
                {!isCartEmpty && <ArrowRight className="h-3.5 w-3.5"/>}
              </button>
            </div>

            {!isCartEmpty && (<details className="mt-4 border-t border-slate-200 pt-3">
              <summary className="cursor-pointer text-xs font-semibold text-slate-800">Apply a coupon</summary>
              <div className="mt-3">
                <label htmlFor="cart-coupon" className="sr-only">Coupon code</label>
                <div className="flex gap-2">
                  <input id="cart-coupon" type="text" value={couponInput} onChange={(e) => setCouponInput(e.target.value.toUpperCase())} placeholder="Enter code" className="min-w-0 flex-1 rounded-md border border-slate-300 px-3 py-2 text-xs uppercase text-slate-800 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"/>
                  <button onClick={() => {
                    if (couponInput.trim()) {
                      handleApplyCoupon(couponInput.trim());
                      setCouponInput('');
                    }
                  }} className="rounded-md border border-slate-400 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100">
                    Apply
                  </button>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {['FESTIVAL10', 'FREESHIP'].map((code) => (<button key={code} onClick={() => handleApplyCoupon(code)} className={`rounded-full border px-3 py-1 text-xs font-medium ${appliedCoupon === code
                    ? 'border-amber-400 bg-amber-50 text-amber-900'
                    : 'border-slate-300 text-slate-700 hover:bg-slate-50'}`}>
                    {code}
                  </button>))}
                </div>
                {couponStatus && <p role="status" className="mt-2 text-xs text-emerald-700">{couponStatus}</p>}
              </div>
            </details>)}
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-3">
            <div className="flex items-start gap-2">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700"/>
              <div>
                <h2 className="text-xs font-bold text-slate-900">100% Purchase Protection</h2>
                <p className="mt-1 text-[10px] leading-4 text-slate-600">
                  Safe payments via UPI, SBI Cards, NetBanking &amp; 7-day easy returns.
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {isCartEmpty && (<section className="mt-4 rounded-lg border border-slate-200 bg-white p-4">
        <h2 className="text-sm font-bold text-slate-900">Customers also bought in Great Indian Festival</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {recommendedProducts.map((product) => (
            <Link
              key={product.id}
              to={getProductPath(product)}
              className="flex min-w-0 items-center gap-2 rounded-md border border-slate-200 p-2 transition hover:border-amber-300 hover:bg-amber-50/40"
            >
              <img src={product.image} alt="" className="h-14 w-14 shrink-0 rounded object-cover"/>
              <span className="min-w-0">
                <span className="block truncate text-[11px] font-semibold text-slate-900">{product.name}</span>
                <span className="block text-xs font-bold text-slate-900">₹{product.price.toLocaleString('en-IN')}</span>
                <span className="block text-[10px] font-semibold text-cyan-800">View deal</span>
              </span>
            </Link>
          ))}
        </div>
      </section>)}
    </section>
    </>);
};
