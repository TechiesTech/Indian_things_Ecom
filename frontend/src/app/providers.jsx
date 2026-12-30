import { CartProvider } from './store';

export function AppProviders({ children }) {
  return <CartProvider>{children}</CartProvider>;
}
