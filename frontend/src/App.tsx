import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  BrowserRouter,
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useNavigationType,
  useParams,
  useSearchParams,
} from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { FestivalTilesBanner } from './components/FestivalTilesBanner';
import { BankOfferBanner } from './components/BankOfferBanner';
import { CatalogSection } from './components/CatalogSection';
<<<<<<< Updated upstream
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { OrdersHistoryModal } from './components/OrdersHistoryModal';
import { LocationModal } from './components/LocationModal';
import { AccountModal } from './components/AccountModal';
=======
>>>>>>> Stashed changes
import { Toast } from './components/Toast';
import { Footer } from './components/Footer';
import { getProductBySlug } from './data/productRoutes';

const ProductDetailPage = lazy(() =>
  import('./components/ProductDetailPage').then(({ ProductDetailPage }) => ({
    default: ProductDetailPage,
  }))
);
const CartDrawer = lazy(() =>
  import('./components/CartDrawer').then(({ CartDrawer }) => ({ default: CartDrawer }))
);
const CheckoutModal = lazy(() =>
  import('./components/CheckoutModal').then(({ CheckoutModal }) => ({ default: CheckoutModal }))
);
const OrdersHistoryModal = lazy(() =>
  import('./components/OrdersHistoryModal').then(({ OrdersHistoryModal }) => ({
    default: OrdersHistoryModal,
  }))
);
const LocationModal = lazy(() =>
  import('./components/LocationModal').then(({ LocationModal }) => ({ default: LocationModal }))
);
const AccountModal = lazy(() =>
  import('./components/AccountModal').then(({ AccountModal }) => ({ default: AccountModal }))
);

const setMetaContent = (attribute: 'name' | 'property', key: string, content: string) => {
  let meta = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attribute, key);
    document.head.appendChild(meta);
  }
  meta.content = content;
};

const ProductRoute: React.FC = () => {
  const { slug } = useParams();
  const product = slug ? getProductBySlug(slug) : undefined;

  return product ? (
    <Suspense fallback={<p className="p-8 text-center text-slate-600">Loading product details...</p>}>
      <ProductDetailPage product={product} />
    </Suspense>
  ) : (
    <NotFoundPage />
  );
};

const NotFoundPage: React.FC = () => (
  <section className="mx-auto max-w-3xl px-4 py-20 text-center">
    <h1 className="text-3xl font-bold text-slate-900">Page not found</h1>
    <p className="mt-2 text-slate-600">The page you are looking for is unavailable.</p>
    <Link to="/" className="mt-5 inline-block font-bold text-sky-700 hover:underline">
      Continue shopping
    </Link>
  </section>
);

const categoryLabels: Record<string, string> = {
  'state-crafts': 'State Famous Crafts',
  'home-essentials': 'Home Essentials',
  sneakers: 'Trendy Sneakers',
  bedsheets: 'Bedsheets & More',
  electronics: 'Electronics & Mobiles',
  kitchen: 'Festive Kitchen',
};

const accountSections = ['orders', 'addresses', 'support', 'returns', 'payments'];

export function DashboardContent() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const navigationType = useNavigationType();
  const previousLocation = useRef(location);
  const currentLocationKey = useRef(location.key);
  const productSlug = /^\/products\/([^/]+)\/?$/.exec(location.pathname)?.[1];
  const seoProduct = productSlug ? getProductBySlug(productSlug) : undefined;
  const isProductRoute = location.pathname.startsWith('/products/');
  const categoryRoute = /^\/category\/([^/]+)\/?$/.exec(location.pathname)?.[1];
  const isSearchRoute = location.pathname === '/search';
  const selectedCategory = categoryRoute
    ? categoryRoute
    : isSearchRoute
      ? searchParams.get('category') || 'all-deals'
      : 'all-deals';
  const queryParam = searchParams.get('q') || '';

  useEffect(() => {
    setSearchQuery(queryParam);
  }, [queryParam]);

  const setSelectedCategory = (category: string) => {
    if (isSearchRoute) {
      const params = new URLSearchParams(location.search);
      params.set('category', category);
      navigate(`/search?${params.toString()}`);
    } else if (category === 'all-deals') {
      navigate('/');
    } else {
      navigate(`/category/${encodeURIComponent(category)}`);
    }
  };

  const handleSearch = () => {
    const params = new URLSearchParams();
    params.set('q', searchQuery.trim());
    if (selectedCategory !== 'all-deals') params.set('category', selectedCategory);
    navigate(`/search?${params.toString()}`);
  };

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    const saveScrollPosition = () => {
      sessionStorage.setItem(`it_scroll_${currentLocationKey.current}`, String(window.scrollY));
    };
    window.addEventListener('scroll', saveScrollPosition, { passive: true });
    saveScrollPosition();
    return () => window.removeEventListener('scroll', saveScrollPosition);
  }, []);

  useEffect(() => {
    const previous = previousLocation.current;
    if (previous.key !== location.key) {
      const savedScroll = Number(sessionStorage.getItem(`it_scroll_${location.key}`) || 0);
      requestAnimationFrame(() => {
        window.scrollTo(0, navigationType === 'POP' ? savedScroll : 0);
      });
      currentLocationKey.current = location.key;
    }
    previousLocation.current = location;
  }, [location, navigationType]);

  useEffect(() => {
    const categoryName = categoryLabels[selectedCategory];
    const title = seoProduct
      ? `${seoProduct.name.slice(0, 55).trimEnd()}${seoProduct.name.length > 55 ? '...' : ''} | Indian Things`
      : isProductRoute
        ? 'Product Not Found | Indian Things'
        : isSearchRoute
          ? `Search${queryParam ? `: ${queryParam}` : ''} | Indian Things`
          : categoryRoute
            ? `${categoryName || 'Deals'} | Indian Things`
            : location.pathname.startsWith('/account')
              ? 'Your Account | Indian Things'
              : location.pathname === '/orders'
                ? 'Your Orders | Indian Things'
                : location.pathname === '/cart'
                  ? 'Shopping Cart | Indian Things'
                  : location.pathname === '/checkout'
                    ? 'Checkout | Indian Things'
                    : location.pathname === '/delivery-location'
                      ? 'Delivery Location | Indian Things'
                      : 'Indian Things | Shop Indian Crafts, Home Essentials & More';
    const fullDescription = seoProduct?.description
      ?? (isProductRoute
        ? 'This product page is unavailable.'
        : categoryRoute
          ? `Shop ${categoryName || 'festival'} deals at Indian Things. Discover quality products, great prices, and convenient delivery across India.`
          : isSearchRoute
            ? `Search Indian Things for ${queryParam || 'handcrafted state treasures, home essentials, and festival deals'}.`
            : 'Shop Indian Things for handcrafted state treasures, home essentials, and festival deals.');
    const description = fullDescription.length > 160
      ? `${fullDescription.slice(0, 157).trimEnd()}...`
      : fullDescription;
    const canonicalPath = isSearchRoute ? '/search' : location.pathname;
    const canonicalUrl = `${window.location.origin}${canonicalPath}`;
    const imageUrl = seoProduct
      ? new URL(seoProduct.image, window.location.origin).toString()
      : new URL('/assets/images/tile_festival_hero_1790340009092.jpg', window.location.origin).toString();

    document.title = title;
    setMetaContent('name', 'description', description);
    setMetaContent('property', 'og:title', title);
    setMetaContent('property', 'og:description', description);
    setMetaContent('property', 'og:type', seoProduct ? 'product' : 'website');
    setMetaContent('property', 'og:url', canonicalUrl);
    setMetaContent('property', 'og:image', imageUrl);
    setMetaContent('name', 'twitter:card', 'summary_large_image');
    setMetaContent('name', 'twitter:title', title);
    setMetaContent('name', 'twitter:description', description);
    setMetaContent('name', 'twitter:image', imageUrl);
    const privateRoute =
      isSearchRoute ||
      location.pathname.startsWith('/account') ||
      ['/orders', '/cart', '/checkout', '/delivery-location'].includes(location.pathname) ||
      (isProductRoute && !seoProduct);
    setMetaContent('name', 'robots', privateRoute ? 'noindex,follow' : 'index,follow');

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const existingStructuredData = document.head.querySelector<HTMLScriptElement>('#product-json-ld');
    if (seoProduct) {
      const structuredData: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: seoProduct.name,
        image: imageUrl,
        description: fullDescription,
        sku: seoProduct.id,
        brand: { '@type': 'Brand', name: seoProduct.brand },
        offers: {
          '@type': 'Offer',
          url: canonicalUrl,
          priceCurrency: 'INR',
          price: seoProduct.price,
          availability: seoProduct.inStock
            ? 'https://schema.org/InStock'
            : 'https://schema.org/OutOfStock',
        },
      };
      const structuredDataScript = existingStructuredData
        ?? document.head.appendChild(document.createElement('script'));
      structuredDataScript.id = 'product-json-ld';
      structuredDataScript.type = 'application/ld+json';
      structuredDataScript.textContent = JSON.stringify(structuredData);
    } else {
      existingStructuredData?.remove();
    }
  }, [categoryRoute, isProductRoute, isSearchRoute, location.pathname, queryParam, selectedCategory, seoProduct]);

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif] text-slate-900 selection:bg-amber-300 selection:text-slate-950">
      {/* Top Header & Subnav */}
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        onSearch={handleSearch}
      />

      <main className="flex-1">
        <Suspense fallback={<p className="p-8 text-center text-slate-600">Loading page...</p>}>
          <Routes>
          <Route
            path="/"
            element={
              <>
                <FestivalTilesBanner
                  selectedCategory={selectedCategory}
                  onSelectCategory={setSelectedCategory}
                />
                <BankOfferBanner />
                <CatalogSection
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  searchQuery=""
                />
              </>
            }
          />
          <Route
            path="/category/:category"
            element={
              categoryRoute && categoryLabels[selectedCategory] ? (
                <CatalogSection
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  searchQuery=""
                />
              ) : (
                <NotFoundPage />
              )
            }
          />
          <Route
            path="/search"
            element={
              <CatalogSection
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                searchQuery={searchQuery}
              />
            }
          />
          <Route path="/products/:slug" element={<ProductRoute />} />
          <Route path="/account" element={<Navigate to="/account/orders" replace />} />
          <Route
            path="/account/:section"
            element={
              accountSections.includes(location.pathname.split('/').filter(Boolean).pop() || '') ? (
                <AccountModal />
              ) : (
                <NotFoundPage />
              )
            }
          />
          <Route path="/orders" element={<OrdersHistoryModal />} />
          <Route path="/cart" element={<CartDrawer />} />
          <Route path="/checkout" element={<CheckoutModal />} />
          <Route path="/delivery-location" element={<LocationModal />} />
          <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      {(location.pathname === '/' ||
        location.pathname.startsWith('/category/') ||
        location.pathname === '/search') && <Footer />}

      <Toast />
    </div>
  );
}

export default function App() {
  return (
<<<<<<< Updated upstream
    <CartProvider>
      <DashboardContent />
    </CartProvider>
=======
    <BrowserRouter>
      <CartProvider>
        <DashboardContent />
      </CartProvider>
    </BrowserRouter>
>>>>>>> Stashed changes
  );
}
