import React, { useMemo, useState } from 'react';
import { ArrowLeft, BadgeCheck, Package, Search, Truck } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../products/products';
import { useCart } from '../../../app/store';
import { getProductPath } from '../products/productRoutes';
export const OrdersHistoryModal = ({ embeddedInAccount = false }) => {
    const { orders, addToCart } = useCart();
    const navigate = useNavigate();
    const location = useLocation();
    const [filter, setFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [submittedQuery, setSubmittedQuery] = useState('');
    const [expandedTrackingItemKey, setExpandedTrackingItemKey] = useState(null);
    const returnTo = typeof location.state?.returnTo === 'string' ? location.state.returnTo : '/';
    const filterTabs = [
        { id: 'all', label: 'All orders' },
        { id: 'open', label: 'In progress' },
        { id: 'delivered', label: 'Delivered' },
        { id: 'returns', label: 'Returns' },
    ];
    const filteredOrders = useMemo(() => {
        const query = submittedQuery.toLowerCase();
        return orders.filter((order) => {
            const isReturn = order.status === 'Return Requested' || order.status === 'Refund Completed';
            const matchesFilter = filter === 'all' ||
                (filter === 'open' && order.status !== 'Delivered' && !isReturn) ||
                (filter === 'delivered' && order.status === 'Delivered') ||
                (filter === 'returns' && isReturn);
            const matchesSearch = !query ||
                order.orderNumber.toLowerCase().includes(query) ||
                order.date.toLowerCase().includes(query) ||
                order.items.some((item) => item.name.toLowerCase().includes(query));
            return matchesFilter && matchesSearch;
        });
    }, [filter, orders, submittedQuery]);
    const handleBuyAgain = (productId, quantity, variant) => {
        const product = PRODUCTS.find((candidate) => candidate.id === productId);
        if (!product)
            return;
        addToCart(product, quantity, variant);
        navigate('/cart', { state: { returnTo: `${location.pathname}${location.search}` } });
    };
    const handleOrderSearch = (event) => {
        event.preventDefault();
        setSubmittedQuery(searchQuery.trim().toLowerCase());
    };
    return (<section className={embeddedInAccount ? 'w-full' : 'mx-auto w-full max-w-7xl px-3 py-6 sm:px-6 lg:py-8'}>
      {!embeddedInAccount && (<div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Your Orders</h1>
            <p className="mt-1 text-sm text-slate-600">View order details, track deliveries, and manage returns.</p>
          </div>
          <button onClick={() => navigate(returnTo)} className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 hover:text-amber-700 hover:underline">
            <ArrowLeft className="h-4 w-4"/>
            Continue shopping
          </button>
        </div>)}

      <div className={embeddedInAccount ? 'overflow-hidden bg-white' : 'overflow-hidden rounded-lg border border-slate-200 bg-white'}>
        {embeddedInAccount && (<div className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-bold text-slate-900">Your Orders</h2>
          <form onSubmit={handleOrderSearch} className="flex w-full max-w-md overflow-hidden rounded-md border border-slate-300 bg-white focus-within:ring-2 focus-within:ring-amber-300">
            <label htmlFor="orders-search" className="sr-only">Search all orders</label>
            <input id="orders-search" type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Search all orders" className="min-w-0 flex-1 px-3 py-2 text-xs text-slate-900 outline-none"/>
            <button type="submit" className="flex items-center gap-1.5 bg-slate-900 px-3 text-[10px] font-semibold text-white hover:bg-slate-700">
              <Search className="h-3.5 w-3.5"/>
              <span className="hidden sm:inline">Search Orders</span>
            </button>
          </form>
        </div>)}

        <div className="border-b border-slate-200 px-4 pt-2 sm:px-6">
          <div className="flex flex-wrap gap-2 sm:gap-6" role="tablist" aria-label="Filter orders">
            {filterTabs.map((tab) => {
            const count = orders.filter((order) => {
                const isReturn = order.status === 'Return Requested' || order.status === 'Refund Completed';
                return (tab.id === 'all' ||
                    (tab.id === 'open' && order.status !== 'Delivered' && !isReturn) ||
                    (tab.id === 'delivered' && order.status === 'Delivered') ||
                    (tab.id === 'returns' && isReturn));
            }).length;
            const selected = filter === tab.id;
            return (<button key={tab.id} type="button" role="tab" aria-selected={selected} onClick={() => setFilter(tab.id)} className={`border-b-2 px-1 pb-3 text-sm font-semibold transition-colors ${selected
                    ? 'border-amber-500 text-slate-900'
                    : 'border-transparent text-slate-600 hover:text-slate-900'}`}>
                  {tab.label} <span className="ml-1 text-xs text-slate-500">({count})</span>
                </button>);
        })}
          </div>
        </div>

        {!embeddedInAccount && (<div className="flex flex-col gap-3 border-b border-slate-200 bg-slate-50 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="text-sm text-slate-700">
            Showing <strong>{filteredOrders.length}</strong> {filteredOrders.length === 1 ? 'order' : 'orders'}
          </p>
          <form onSubmit={handleOrderSearch} className="flex w-full max-w-md overflow-hidden rounded-md border border-slate-300 bg-white focus-within:ring-2 focus-within:ring-amber-300">
            <label htmlFor="orders-search" className="sr-only">Search orders</label>
            <input id="orders-search" type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Search by product or order number" className="min-w-0 flex-1 px-3 py-2 text-sm text-slate-900 outline-none"/>
            <button type="submit" className="flex items-center gap-1.5 bg-slate-800 px-3 text-sm font-semibold text-white hover:bg-slate-700">
              <Search className="h-4 w-4"/>
              <span className="hidden sm:inline">Search</span>
            </button>
          </form>
        </div>)}

        <div className={embeddedInAccount ? 'bg-white p-3 sm:p-4' : 'space-y-4 bg-slate-50 p-3 sm:p-5'}>
          {filteredOrders.length === 0 ? (<div className="flex min-h-64 flex-col items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-12 text-center">
              <Package className="h-11 w-11 text-slate-300" strokeWidth={1.5}/>
              <h2 className="mt-4 text-lg font-semibold text-slate-900">
                {orders.length === 0 ? 'You have no orders yet' : 'No orders match your search'}
              </h2>
              <p className="mt-1 max-w-md text-sm text-slate-600">
                {orders.length === 0
                ? 'When you place an order, its details and delivery updates will appear here.'
                : 'Try a different product name or order number.'}
              </p>
              {orders.length === 0 && (<button onClick={() => navigate(returnTo)} className="mt-5 rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-500">
                  Explore the store
                </button>)}
            </div>) : (filteredOrders.map((order) => {
            const isDelivered = order.status === 'Delivered';
            const isReturn = order.status === 'Return Requested' || order.status === 'Refund Completed';
            return (<article key={order.id} className="overflow-hidden rounded-lg border border-slate-300 bg-white">
                  <header className="grid gap-3 border-b border-slate-200 bg-slate-100 px-4 py-3 text-sm sm:grid-cols-[1fr_auto] sm:px-5">
                    <div className="grid grid-cols-2 gap-x-5 gap-y-2 sm:grid-cols-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Order placed</p>
                        <p className="mt-0.5 font-semibold text-slate-900">{order.date}</p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Total</p>
                        <p className="mt-0.5 font-semibold text-slate-900">₹{order.total.toLocaleString('en-IN')}</p>
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Delivering to</p>
                        <p className="mt-0.5 font-semibold text-slate-900">{order.deliveryAddress.fullName}</p>
                      </div>
                    </div>
                    <div className="sm:text-right">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Order # {order.orderNumber}</p>
                    </div>
                  </header>

                  <div className="px-4 py-4 sm:px-5">
                    <div className={`flex items-center gap-2 text-sm font-semibold ${isDelivered ? 'text-emerald-700' : isReturn ? 'text-amber-800' : 'text-slate-900'}`}>
                      {isDelivered ? <BadgeCheck className="h-5 w-5"/> : <Truck className="h-5 w-5"/>}
                      <span>
                        {isDelivered
                    ? `Delivered ${order.deliveryDate}`
                    : isReturn
                        ? order.status
                        : `${order.status} · Expected ${order.deliveryDate}`}
                      </span>
                    </div>

                    <div className="mt-3 divide-y divide-slate-200">
                      {order.items.map((item, index) => {
                    const product = PRODUCTS.find((candidate) => candidate.id === item.productId);
                    const trackingItemKey = `${order.id}-${item.productId}-${index}`;
                    const isTrackingOpen = expandedTrackingItemKey === trackingItemKey;
                    return (<div key={trackingItemKey} className="py-4">
                            <div className="flex cursor-pointer flex-col gap-4 sm:flex-row sm:items-center" onClick={() => setExpandedTrackingItemKey(isTrackingOpen ? null : trackingItemKey)}>
                              <div className="flex min-w-0 flex-1 items-center gap-4">
                                <button type="button" onClick={(event) => {
                            event.stopPropagation();
                            setExpandedTrackingItemKey(isTrackingOpen ? null : trackingItemKey);
                        }} aria-expanded={isTrackingOpen} aria-controls={`tracking-${order.id}-${index}`} aria-label={`${isTrackingOpen ? 'Hide' : 'Show'} tracking for ${item.name}`} className="h-24 w-24 shrink-0 overflow-hidden rounded-md bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-500">
                                  <img src={item.image} alt="" className="h-full w-full object-contain mix-blend-multiply"/>
                                </button>
                                <div className="min-w-0 flex-1">
                                  {product ? (<Link to={getProductPath(product)} onClick={(event) => event.stopPropagation()} className="font-semibold leading-6 text-sky-800 hover:text-amber-700 hover:underline">
                                      {item.name}
                                    </Link>) : (<h2 className="font-semibold leading-6 text-slate-900">{item.name}</h2>)}
                                  <p className="mt-1 text-sm text-slate-600">
                                    Qty: {item.quantity}{item.variant ? ` · ${item.variant}` : ''}
                                  </p>
                                  <p className="mt-1 text-sm font-semibold text-slate-900">
                                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                  </p>
                                </div>
                              </div>
                              <div className="flex shrink-0 flex-col gap-2 sm:w-48">
                                <button type="button" onClick={(event) => {
                            event.stopPropagation();
                            handleBuyAgain(item.productId, item.quantity, item.variant);
                        }} disabled={!product} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 shadow-sm hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50">
                                  Buy it again
                                </button>
                                <button type="button" onClick={(event) => {
                            event.stopPropagation();
                            navigate('/account/returns', {
                                state: { returnTo: embeddedInAccount ? '/account/orders' : '/orders' },
                            });
                        }} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50">
                                  Return or replace
                                </button>
                              </div>
                            </div>

                            {isTrackingOpen && (<div id={`tracking-${order.id}-${index}`} className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                                <h3 className="text-sm font-semibold text-slate-900">
                                  Delivery updates for {item.name}
                                </h3>
                                <ol className="mt-3 space-y-3">
                                  {order.trackingSteps.map((step, stepIndex) => (<li key={`${step.title}-${stepIndex}`} className="flex gap-3">
                                      <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${step.completed ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-500'}`}>
                                        <span className="text-[10px] font-bold">{stepIndex + 1}</span>
                                      </span>
                                      <div className="min-w-0">
                                        <p className="text-sm font-semibold text-slate-900">{step.title}</p>
                                        <p className="mt-0.5 text-sm text-slate-600">{step.description}</p>
                                        <p className="mt-0.5 text-xs text-slate-500">{step.date}</p>
                                      </div>
                                    </li>))}
                                </ol>
                                <div className="mt-4 border-t border-slate-200 pt-3 text-sm text-slate-600">
                                  <p><span className="font-semibold text-slate-800">Ship to:</span> {order.deliveryAddress.houseFlat}, {order.deliveryAddress.streetArea}, {order.deliveryAddress.city} {order.deliveryAddress.pincode}</p>
                                  <p className="mt-1"><span className="font-semibold text-slate-800">Payment:</span> {order.paymentMethod}</p>
                                </div>
                              </div>)}
                          </div>);
                })}
                    </div>
                  </div>
                </article>);
        }))}
        </div>
      </div>
    </section>);
};
