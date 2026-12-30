import { useState } from 'react';
import { Eye, EyeOff, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../app/store';
import { getAuthErrorMessage, signIn } from './auth.api';

export function LoginForm({ onLoginSuccess, initialIdentifier = '', notice = '' }) {
  const { markAuthenticated } = useCart();
  const [identifier, setIdentifier] = useState(initialIdentifier);
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [helpMessage, setHelpMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const user = await signIn({ identifier: identifier.trim(), password, rememberMe });
      markAuthenticated(user);
      onLoginSuccess();
    } catch (requestError) {
      setError(getAuthErrorMessage(requestError, 'Unable to sign in. Please try again.'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="w-full max-w-[300px] self-start" aria-labelledby="login-title">
      <div className="rounded-md border border-slate-300 bg-white p-4">
        <h1 id="login-title" className="text-lg font-semibold leading-6 text-slate-900">Sign in</h1>

        {notice && <p role="status" className="mt-2 rounded border border-emerald-200 bg-emerald-50 p-2 text-[10px] leading-4 text-emerald-800">{notice}</p>}

        <form onSubmit={handleSubmit} className="mt-3 space-y-2.5">
          <div>
            <label htmlFor="login-identifier" className="block text-[9px] font-semibold text-slate-800">
              Email or mobile phone number
            </label>
            <input
              id="login-identifier"
              type="text"
              autoComplete="username"
              required
              maxLength={254}
              value={identifier}
              onChange={(event) => setIdentifier(event.target.value)}
              placeholder="e.g. +9198765 43210 or name@email.com"
              className="mt-1 h-7 w-full rounded border border-slate-400 px-2 text-[10px] outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-200"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="login-password" className="text-[9px] font-semibold text-slate-800">Password</label>
              <button type="button" onClick={() => setHelpMessage('For password help, contact customer support. Password reset is not available yet.')} className="text-[9px] text-cyan-700 hover:underline">
                Forgot password?
              </button>
            </div>
            <div className="relative mt-1">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                className="h-7 w-full rounded border border-slate-400 px-2 pr-8 text-[10px] outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-200"
              />
              <button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword((visible) => !visible)} className="absolute inset-y-0 right-0 flex w-8 items-center justify-center text-slate-500 hover:text-slate-800">
                {showPassword ? <EyeOff className="h-3.5 w-3.5"/> : <Eye className="h-3.5 w-3.5"/>}
              </button>
            </div>
          </div>

          <label className="flex items-center gap-1.5 text-[9px] text-slate-700">
            <input type="checkbox" checked={rememberMe} onChange={(event) => setRememberMe(event.target.checked)} className="h-3 w-3 rounded border-slate-400 accent-amber-500"/>
            Keep me signed in
          </label>

          {error && <p role="alert" className="text-[10px] leading-4 text-rose-700">{error}</p>}
          {helpMessage && <p role="status" className="text-[10px] leading-4 text-slate-600">{helpMessage}</p>}

          <button type="submit" disabled={isLoading} className="w-full rounded-full border border-amber-500 bg-amber-300 py-2 text-[10px] font-bold text-slate-950 transition hover:bg-amber-400 disabled:cursor-wait disabled:opacity-60">
            {isLoading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="mt-3 text-[9px] leading-4 text-slate-500">
          By continuing, you agree to Indian Things&apos;s <a href="#conditions" className="text-cyan-700 hover:underline">Conditions of Use</a> and <a href="#privacy" className="text-cyan-700 hover:underline">Privacy Notice</a>.
        </p>

        <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-2.5 text-[9px]">
          <button type="button" onClick={() => setHelpMessage('For sign-in assistance, contact customer support.')} className="inline-flex items-center gap-0.5 text-cyan-700 hover:underline">
            <ChevronRight className="h-3 w-3"/>Need help?
          </button>
          <Link to="/" className="text-cyan-700 hover:underline">Back to Guest view</Link>
        </div>
      </div>

      <div className="my-3 flex items-center gap-2 text-[9px] text-slate-500">
        <span className="h-px flex-1 bg-slate-300"/>
        <span>New to Indian Things?</span>
        <span className="h-px flex-1 bg-slate-300"/>
      </div>
      <Link to="/register" className="block rounded-full border border-slate-300 py-2 text-center text-[9px] font-semibold text-slate-800 transition hover:bg-slate-50">
        Create your Indian Things account
      </Link>
    </section>
  );
}
