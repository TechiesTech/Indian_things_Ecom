import React from 'react';
import { ArrowUp } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
export const Footer = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const returnTo = `${location.pathname}${location.search}`;
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    return (<footer className="brand-footer mt-16 text-white">
      {/* Back to top button */}
      <button onClick={scrollToTop} className="brand-footer-top flex w-full items-center justify-center gap-1.5 py-3 text-xs font-semibold text-slate-200 transition-colors">
        <span>Back to top</span>
        <ArrowUp className="h-3.5 w-3.5"/>
      </button>

      {/* Main Links */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 text-xs text-slate-300">
          <div>
            <h4 className="font-bold text-white mb-3">Get to Know Us</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="hover:text-rose-200">About Indian Things</a></li>
              <li><a href="#careers" className="hover:text-rose-200">Careers</a></li>
              <li><a href="#press" className="hover:text-rose-200">Press Releases</a></li>
              <li><a href="#science" className="hover:text-rose-200">Indian Things Stories</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-3">Connect with Us</h4>
            <ul className="space-y-2">
              <li><a href="#facebook" className="hover:text-rose-200">Facebook</a></li>
              <li><a href="#twitter" className="hover:text-rose-200">Twitter (X)</a></li>
              <li><a href="#instagram" className="hover:text-rose-200">Instagram</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-3">Make Money with Us</h4>
            <ul className="space-y-2">
              <li><a href="#sell" className="hover:text-rose-200">Sell on Indian Things</a></li>
              <li><a href="#accelerator" className="hover:text-rose-200">Indian Things Global</a></li>
              <li><a href="#affiliate" className="hover:text-rose-200">Become an Affiliate</a></li>
              <li><a href="#fulfilment" className="hover:text-rose-200">Fulfilment by Indian Things</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-3">Let Us Help You</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => navigate('/account/orders', { state: { returnTo } })} className="hover:text-rose-200 text-left">
                  Your Account
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/account/returns', { state: { returnTo } })} className="hover:text-rose-200 text-left">
                  Returns Centre &amp; Tracking
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/delivery-location', { state: { returnTo } })} className="hover:text-rose-200 text-left">
                  Delivery Rates &amp; Policies
                </button>
              </li>
              <li><a href="#help" className="hover:text-rose-200">100% Purchase Protection</a></li>
            </ul>
          </div>
        </div>

        <div className="my-8 h-px bg-slate-700"/>

        {/* Bottom Bar */}
      </div>

      <div className="brand-footer-bottom">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-4 text-xs text-white/80 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="font-['Syne',sans-serif] text-lg font-black tracking-tight text-white">Indian Things</span>
            <span className="text-[11px] text-white/70">· Great Indian Festival Edition</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[11px]">
            <span>Conditions of Use &amp; Sale</span>
            <span>Privacy Notice</span>
            <span>Interest-Based Ads</span>
            <span>© 2026, Indian Things, Inc. or its affiliates</span>
          </div>
        </div>
      </div>
    </footer>);
};
