import { useState } from 'react';
import { Eye, EyeOff, Info } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { getAuthErrorMessage, registerAccount } from './auth.api';

export function RegisterPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const requestedReturnTo = typeof location.state?.returnTo === 'string'
    ? location.state.returnTo
    : '/account/orders';
  const returnTo = requestedReturnTo.startsWith('/') && !requestedReturnTo.startsWith('//')
    ? requestedReturnTo
    : '/account/orders';
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await registerAccount({
        username: name.trim(),
        mobileNumber: mobile,
        email: email.trim() || null,
        password,
      });
      navigate('/login', {
        replace: true,
        state: {
          returnTo,
          identifier: mobile,
          notice: 'Your account has been created. Sign in with your mobile number and password.',
        },
      });
    } catch (requestError) {
      setError(getAuthErrorMessage(requestError, 'Unable to create your account. Please try again.'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="w-full max-w-[300px] self-start" aria-labelledby="register-title">
      <div className="rounded-md border border-slate-300 bg-white p-4">
        <h1 id="register-title" className="text-lg font-semibold leading-6 text-slate-900">Create account</h1>

        <form onSubmit={handleSubmit} className="mt-3 space-y-2.5">
          <div>
            <label htmlFor="register-name" className="block text-[9px] font-semibold text-slate-800">Your name</label>
            <input id="register-name" type="text" autoComplete="name" required maxLength={50} value={name} onChange={(event) => setName(event.target.value)} placeholder="First and last name" className="mt-1 h-7 w-full rounded border border-slate-400 px-2 text-[10px] outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-200"/>
          </div>

          <div>
            <label htmlFor="register-mobile" className="block text-[9px] font-semibold text-slate-800">Mobile number</label>
            <div className="mt-1 flex gap-1.5">
              <span className="flex h-7 shrink-0 items-center rounded border border-slate-400 bg-slate-50 px-2 text-[9px] font-semibold text-slate-700">IN +91</span>
              <input id="register-mobile" type="tel" inputMode="numeric" autoComplete="tel-national" required pattern="[0-9]{10}" maxLength={10} value={mobile} onChange={(event) => setMobile(event.target.value.replace(/\D/g, ''))} placeholder="10-digit mobile number" className="h-7 min-w-0 flex-1 rounded border border-slate-400 px-2 text-[10px] outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-200"/>
            </div>
          </div>

          <div>
            <label htmlFor="register-email" className="block text-[9px] font-semibold text-slate-800">Email <span className="font-normal text-slate-500">(optional)</span></label>
            <input id="register-email" type="email" autoComplete="email" maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@email.com" className="mt-1 h-7 w-full rounded border border-slate-400 px-2 text-[10px] outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-200"/>
          </div>

          <div>
            <label htmlFor="register-password" className="block text-[9px] font-semibold text-slate-800">Password</label>
            <div className="relative mt-1">
              <input id="register-password" type={showPassword ? 'text' : 'password'} autoComplete="new-password" required minLength={8} maxLength={100} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 8 characters" className="h-7 w-full rounded border border-slate-400 px-2 pr-8 text-[10px] outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-200"/>
              <button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword((visible) => !visible)} className="absolute inset-y-0 right-0 flex w-8 items-center justify-center text-slate-500 hover:text-slate-800">
                {showPassword ? <EyeOff className="h-3.5 w-3.5"/> : <Eye className="h-3.5 w-3.5"/>}
              </button>
            </div>
            <p className="mt-1 flex items-center gap-1 text-[9px] text-slate-500"><Info className="h-3 w-3 text-cyan-700"/>Passwords must be at least 8 characters.</p>
          </div>

          <p className="text-[9px] leading-4 text-slate-500">Use an active mobile number for account and delivery updates.</p>
          {error && <p role="alert" className="text-[10px] leading-4 text-rose-700">{error}</p>}

          <button type="submit" disabled={isLoading} className="w-full rounded-full border border-amber-500 bg-amber-300 py-2 text-[10px] font-bold text-slate-950 transition hover:bg-amber-400 disabled:cursor-wait disabled:opacity-60">
            {isLoading ? 'Creating account…' : 'Create your account'}
          </button>
        </form>

        <p className="mt-3 text-[9px] leading-4 text-slate-500">
          By creating an account, you agree to Indian Things&apos;s <a href="#conditions" className="text-cyan-700 hover:underline">Conditions of Use</a> and <a href="#privacy" className="text-cyan-700 hover:underline">Privacy Notice</a>.
        </p>

        <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-2.5 text-[9px]">
          <span className="text-slate-700">Already have an account? <Link to="/login" state={{ returnTo }} className="font-semibold text-cyan-700 hover:underline">Sign in ›</Link></span>
          <Link to="/" className="text-cyan-700 hover:underline">Guest view</Link>
        </div>
      </div>
    </section>
  );
}
