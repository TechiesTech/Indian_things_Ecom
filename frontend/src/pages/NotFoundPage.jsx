import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="text-3xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-2 text-slate-600">The page you are looking for is unavailable.</p>
      <Link to="/" className="mt-5 inline-block font-bold text-sky-700 hover:underline">
        Continue shopping
      </Link>
    </section>
  );
}
