import { useEffect, useRef, useState } from 'react';
import { Suspense } from 'react';
import { Outlet, useLocation, useNavigate, useNavigationType, useSearchParams } from 'react-router-dom';
import { getProductBySlug } from '../features/user/products/productRoutes';
import { Footer } from '../shared/components/Footer';
import { Header } from '../shared/components/Header';
import { Toast } from '../shared/components/Toast';

const categoryLabels = {
  'state-crafts': 'State Famous Crafts',
  'home-essentials': 'Home Essentials',
  sneakers: 'Trendy Sneakers',
  bedsheets: 'Bedsheets & More',
  electronics: 'Electronics & Mobiles',
  kitchen: 'Festive Kitchen',
};

function setMetaContent(attribute, key, content) {
  let meta = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attribute, key);
    document.head.appendChild(meta);
  }
  meta.content = content;
}

function usePageMetadata(location, selectedCategory, queryParam, isSearchRoute, categoryRoute) {
  useEffect(() => {
    const slug = /^\/products\/([^/]+)\/?$/.exec(location.pathname)?.[1];
    const product = slug ? getProductBySlug(slug) : undefined;
    const isProductRoute = location.pathname.startsWith('/products/');
    const categoryName = categoryLabels[selectedCategory];
    const title = product
      ? `${product.name.slice(0, 55).trimEnd()}${product.name.length > 55 ? '...' : ''} | Indian Things`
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
    const fullDescription = product?.description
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
    const imageUrl = product
      ? new URL(product.image, window.location.origin).toString()
      : new URL('/assets/images/tile_festival_hero_1790340009092.jpg', window.location.origin).toString();

    document.title = title;
    setMetaContent('name', 'description', description);
    setMetaContent('property', 'og:title', title);
    setMetaContent('property', 'og:description', description);
    setMetaContent('property', 'og:type', product ? 'product' : 'website');
    setMetaContent('property', 'og:url', canonicalUrl);
    setMetaContent('property', 'og:image', imageUrl);
    setMetaContent('name', 'twitter:card', 'summary_large_image');
    setMetaContent('name', 'twitter:title', title);
    setMetaContent('name', 'twitter:description', description);
    setMetaContent('name', 'twitter:image', imageUrl);

    const privateRoute =
      isSearchRoute ||
      location.pathname.startsWith('/account') ||
      ['/orders', '/cart', '/checkout', '/delivery-location', '/login'].includes(location.pathname) ||
      (isProductRoute && !product);
    setMetaContent('name', 'robots', privateRoute ? 'noindex,follow' : 'index,follow');

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const existingStructuredData = document.head.querySelector('#product-json-ld');
    if (product) {
      const structuredData = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        image: imageUrl,
        description: fullDescription,
        sku: product.id,
        brand: { '@type': 'Brand', name: product.brand },
        offers: {
          '@type': 'Offer',
          url: canonicalUrl,
          priceCurrency: 'INR',
          price: product.price,
          availability: product.inStock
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
  }, [categoryRoute, isSearchRoute, location.pathname, queryParam, selectedCategory]);
}

export function CustomerLayout() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const navigationType = useNavigationType();
  const queryParam = searchParams.get('q') || '';
  const isSearchRoute = location.pathname === '/search';
  const [festivalHeadline, setFestivalHeadline] = useState('Great Indian Festival');
  const [isProductGridVisible, setIsProductGridVisible] = useState(false);
  const categoryRoute = /^\/category\/([^/]+)\/?$/.exec(location.pathname)?.[1];
  const selectedCategory = categoryRoute
    ? categoryRoute
    : isSearchRoute
      ? searchParams.get('category') || 'all-deals'
      : 'all-deals';
  const [searchQuery, setSearchQuery] = useState(queryParam);
  const previousLocation = useRef(location);
  const currentLocationKey = useRef(location.key);

  useEffect(() => {
    setSearchQuery(queryParam);
  }, [queryParam]);

  const setSelectedCategory = (category) => {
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
    if (previousLocation.current.key !== location.key) {
      const savedScroll = Number(sessionStorage.getItem(`it_scroll_${location.key}`) || 0);
      requestAnimationFrame(() => {
        window.scrollTo(0, navigationType === 'POP' ? savedScroll : 0);
      });
      currentLocationKey.current = location.key;
    }
    previousLocation.current = location;
  }, [location, navigationType]);

  usePageMetadata(location, selectedCategory, queryParam, isSearchRoute, categoryRoute);

  return (
    <div className="flex min-h-screen flex-col bg-slate-100 font-['Plus_Jakarta_Sans',sans-serif] text-slate-900 selection:bg-amber-300 selection:text-slate-950">
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        onSearch={handleSearch}
        festivalHeadline={location.pathname === '/' ? festivalHeadline : 'Great Indian Festival'}
        showLiveNotice={
          isProductGridVisible &&
          (location.pathname === '/' || isSearchRoute || Boolean(categoryRoute))
        }
      />
      <main className="flex-1">
        <Suspense fallback={<p className="p-8 text-center text-slate-600">Loading page...</p>}>
          <Outlet
            context={{
              selectedCategory,
              setSelectedCategory,
              searchQuery,
              setFestivalHeadline,
              setProductsVisible: setIsProductGridVisible,
            }}
          />
        </Suspense>
      </main>
      <Footer />
      <Toast />
    </div>
  );
}
