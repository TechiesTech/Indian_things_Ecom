import React from 'react';
import { ShieldCheck, Truck, RotateCcw, CreditCard } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../../../../app/store';
export const BankOfferBanner = () => {
    const { applyCoupon } = useCart();
    const navigate = useNavigate();
    const location = useLocation();
    return (<div className="mx-auto w-full max-w-[1800px] px-4 pt-4">
      {/* SBI Bank Offer Strip */}
      <div className="brand-offer overflow-hidden rounded-lg border border-rose-800 p-4 text-white">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded bg-[#1769aa] text-sm font-black text-white">
              SBI
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wide text-amber-400">
                Bank special · State Bank of India
              </p>
              <h3 className="text-sm font-bold text-white sm:text-lg">
                10% Instant Discount* on SBI Credit / Debit Card &amp; EMI Transactions
              </h3>
              <p className="text-xs text-slate-300">
                Valid on orders during Great Indian Festival. Instant discount auto-applied at checkout payment gateway.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button onClick={() => {
            applyCoupon('FESTIVAL10');
            navigate('/cart', {
                state: { returnTo: `${location.pathname}${location.search}` },
            });
        }} className="rounded-full bg-amber-400 px-5 py-2 text-xs font-bold text-slate-950 transition-colors hover:bg-amber-300 sm:text-sm">
          Apply FESTIVAL10
            </button>
          </div>
        </div>
      </div>

      {/* 4 Pillars of Trust */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs">
        <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white p-3 shadow-xs">
          <Truck className="h-5 w-5 text-amber-500 shrink-0"/>
          <div>
            <p className="font-bold text-slate-900">Free Delivery</p>
            <p className="text-[11px] text-slate-500">On all orders above ₹499</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white p-3 shadow-xs">
          <CreditCard className="h-5 w-5 text-emerald-600 shrink-0"/>
          <div>
            <p className="font-bold text-slate-900">Simple Gateways</p>
            <p className="text-[11px] text-slate-500">UPI, Cards, COD &amp; NetBanking</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white p-3 shadow-xs">
          <RotateCcw className="h-5 w-5 text-sky-600 shrink-0"/>
          <div>
            <p className="font-bold text-slate-900">Easy Returns</p>
            <p className="text-[11px] text-slate-500">7-day replacement guarantee</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white p-3 shadow-xs">
          <ShieldCheck className="h-5 w-5 text-indigo-600 shrink-0"/>
          <div>
            <p className="font-bold text-slate-900">100% Genuine</p>
            <p className="text-[11px] text-slate-500">Directly from verified brands</p>
          </div>
        </div>
      </div>
    </div>);
};
