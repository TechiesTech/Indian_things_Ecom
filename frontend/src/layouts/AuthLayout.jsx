import { Suspense, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Footer } from '../shared/components/Footer';

export function AuthLayout() {
  const location = useLocation();

  useEffect(() => {
    const isRegister = location.pathname === '/register';
    document.title = `${isRegister ? 'Create account' : 'Sign in'} | Indian Things`;

    let robots = document.head.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.head.appendChild(robots);
    }
    robots.content = 'noindex,follow';
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-white font-['Plus_Jakarta_Sans',sans-serif] text-slate-900">
      <header className="pt-5 text-center">
        <Link to="/" aria-label="Indian Things home" className="inline-flex items-center gap-1 border-b-2 border-amber-500 pb-1 text-lg font-bold tracking-tight">
          <span>Indian Things</span>
          <span className="rounded-sm bg-amber-300 px-1 py-0.5 text-[9px] font-extrabold leading-none text-slate-950">FESTIVAL</span>
        </Link>
      </header>

      <main className="flex w-full flex-1 justify-center px-4 pb-8 pt-2">
        <Suspense fallback={<p role="status" className="text-xs text-slate-500">Loading account page…</p>}>
          <Outlet/>
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
