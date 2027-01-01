import { lazy, Suspense } from 'react';
import { useOutletContext, useParams, Routes, Route, Navigate } from 'react-router-dom';
import { CustomerLayout } from '../layouts/CustomerLayout';
import { NotFoundPage } from '../pages/NotFoundPage';
import { FestivalTilesBanner } from '../features/user/home/components/FestivalTilesBanner';
import { BankOfferBanner } from '../features/user/home/components/BankOfferBanner';
import { ProductListingPage } from '../features/user/products/ProductListingPage';
import { getProductBySlug } from '../features/user/products/productRoutes';
import { AuthLayout } from '../layouts/AuthLayout';

const ProductDetailsPage = lazy(() =>
  import('../features/user/products/ProductDetailsPage').then(({ ProductDetailPage }) => ({
    default: ProductDetailPage,
  }))
);
const CartPage = lazy(() =>
  import('../features/user/cart/CartPage').then(({ CartDrawer }) => ({ default: CartDrawer }))
);
const CheckoutPage = lazy(() =>
  import('../features/user/checkout/CheckoutPage').then(({ CheckoutModal }) => ({
    default: CheckoutModal,
  }))
);
const OrdersPage = lazy(() =>
  import('../features/user/orders/OrdersPage').then(({ OrdersHistoryModal }) => ({
    default: OrdersHistoryModal,
  }))
);
const DeliveryLocationPage = lazy(() =>
  import('../features/user/addresses/DeliveryLocationPage').then(({ LocationModal }) => ({
    default: LocationModal,
  }))
);
const ProfilePage = lazy(() =>
  import('../features/user/profile/ProfilePage').then(({ AccountModal }) => ({
    default: AccountModal,
  }))
);
const LoginPage = lazy(() =>
  import('../features/auth/LoginPage').then(({ LoginPage }) => ({ default: LoginPage }))
);
const RegisterPage = lazy(() =>
  import('../features/auth/RegisterPage').then(({ RegisterPage }) => ({ default: RegisterPage }))
);

const categories = new Set([
  'state-crafts',
  'home-essentials',
  'sneakers',
  'bedsheets',
  'electronics',
  'kitchen',
]);
const accountSections = new Set(['orders', 'addresses', 'support', 'returns', 'payments', 'vendor-request']);

function HomeRoute() {
  const {
    selectedCategory,
    setSelectedCategory,
    setFestivalHeadline,
    setProductsVisible,
  } = useOutletContext();
  return (
    <>
      <FestivalTilesBanner
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onHeadlineChange={setFestivalHeadline}
      />
      <BankOfferBanner />
      <ProductListingPage
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        searchQuery=""
        onProductsVisible={setProductsVisible}
      />
    </>
  );
}

function CatalogRoute() {
  const {
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setProductsVisible,
  } = useOutletContext();
  return (
    <ProductListingPage
      selectedCategory={selectedCategory}
      setSelectedCategory={setSelectedCategory}
      searchQuery={searchQuery}
      onProductsVisible={setProductsVisible}
    />
  );
}

function CategoryRoute() {
  const { category } = useParams();
  return categories.has(category) ? <CatalogRoute /> : <NotFoundPage />;
}

function ProductRoute() {
  const { slug } = useParams();
  const product = slug ? getProductBySlug(slug) : undefined;
  return product ? (
    <Suspense fallback={<p className="p-8 text-center text-slate-600">Loading product details...</p>}>
      <ProductDetailsPage product={product} />
    </Suspense>
  ) : (
    <NotFoundPage />
  );
}

function AccountRoute() {
  const { section } = useParams();
  return accountSections.has(section) ? <ProfilePage /> : <NotFoundPage />;
}

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
      </Route>
      <Route element={<CustomerLayout />}>
        <Route index element={<HomeRoute />} />
        <Route path="category/:category" element={<CategoryRoute />} />
        <Route path="search" element={<CatalogRoute />} />
        <Route path="products/:slug" element={<ProductRoute />} />
        <Route path="account" element={<Navigate to="/account/orders" replace />} />
        <Route path="account/:section" element={<AccountRoute />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="delivery-location" element={<DeliveryLocationPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
