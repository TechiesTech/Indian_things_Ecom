import { useLocation, useNavigate } from 'react-router-dom';
import { LoginForm } from './LoginForm';

export function LoginPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const requestedReturnTo = typeof location.state?.returnTo === 'string'
    ? location.state.returnTo
    : '/account/orders';
  const returnTo = requestedReturnTo.startsWith('/') && !requestedReturnTo.startsWith('//')
    ? requestedReturnTo
    : '/account/orders';

  return (
    <LoginForm
      initialIdentifier={location.state?.identifier || ''}
      notice={location.state?.notice || ''}
      onLoginSuccess={() => navigate(returnTo, { replace: true })}
    />
  );
}
