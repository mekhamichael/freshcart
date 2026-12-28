import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { StoreProvider, useStore } from './context/StoreContext';

const Home = lazy(() => import('./pages/Home').then((module) => ({ default: module.Home })));
const Products = lazy(() => import('./pages/Products').then((module) => ({ default: module.Products })));
const Search = lazy(() => import('./pages/Search').then((module) => ({ default: module.Search })));
const ProductDetails = lazy(() => import('./pages/ProductDetails').then((module) => ({ default: module.ProductDetails })));
const Categories = lazy(() => import('./pages/Categories').then((module) => ({ default: module.Categories })));
const CategoryDetails = lazy(() => import('./pages/CategoryDetails').then((module) => ({ default: module.CategoryDetails })));
const Brands = lazy(() => import('./pages/Brands').then((module) => ({ default: module.Brands })));
const Cart = lazy(() => import('./pages/Cart').then((module) => ({ default: module.Cart })));
const Wishlist = lazy(() => import('./pages/Wishlist').then((module) => ({ default: module.Wishlist })));
const Checkout = lazy(() => import('./pages/Checkout').then((module) => ({ default: module.Checkout })));
const Orders = lazy(() => import('./pages/Orders').then((module) => ({ default: module.Orders })));
const Profile = lazy(() => import('./pages/Profile').then((module) => ({ default: module.Profile })));
const Login = lazy(() => import('./pages/Login').then((module) => ({ default: module.Login })));
const Signup = lazy(() => import('./pages/Signup').then((module) => ({ default: module.Signup })));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword').then((module) => ({ default: module.ForgotPassword })));
const Contact = lazy(() => import('./pages/Contact').then((module) => ({ default: module.Contact })));
const Privacy = lazy(() => import('./pages/Privacy').then((module) => ({ default: module.Privacy })));
const Terms = lazy(() => import('./pages/Terms').then((module) => ({ default: module.Terms })));
const NotFound = lazy(() => import('./pages/NotFound').then((module) => ({ default: module.NotFound })));

function PageFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" role="status">
      <span className="animate-pulse text-sm font-medium text-gray-500">Loading FreshCart…</span>
    </div>
  );
}

function Page({ children }) {
  return <Suspense fallback={<PageFallback />}>{children}</Suspense>;
}

function ProtectedRoute() {
  const { token } = useStore();
  return token ? <Outlet /> : <Navigate to="/login" replace />;
}

function GuestRoute() {
  const { token } = useStore();
  return token ? <Navigate to="/" replace /> : <Outlet />;
}

export function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Page><Home /></Page>} />
            <Route path="products" element={<Page><Products /></Page>} />
            <Route path="products/:id" element={<Page><ProductDetails /></Page>} />
            <Route path="search" element={<Page><Search /></Page>} />
            <Route path="categories" element={<Page><Categories /></Page>} />
            <Route path="categories/:id" element={<Page><CategoryDetails mode="category" /></Page>} />
            <Route path="subcategories/:id" element={<Page><CategoryDetails mode="subcategory" /></Page>} />
            <Route path="brands" element={<Page><Brands /></Page>} />
            <Route path="cart" element={<Page><Cart /></Page>} />
            <Route path="wishlist" element={<Page><Wishlist /></Page>} />
            <Route path="contact" element={<Page><Contact /></Page>} />
            <Route path="privacy" element={<Page><Privacy /></Page>} />
            <Route path="terms" element={<Page><Terms /></Page>} />

            <Route element={<GuestRoute />}>
              <Route path="login" element={<Page><Login /></Page>} />
              <Route path="signup" element={<Page><Signup /></Page>} />
              <Route path="register" element={<Page><Signup /></Page>} />
              <Route path="forget-password" element={<Page><ForgotPassword /></Page>} />
              <Route path="forgot-password" element={<Page><ForgotPassword /></Page>} />
            </Route>

            <Route element={<ProtectedRoute />}>
              <Route path="checkout" element={<Page><Checkout /></Page>} />
              <Route path="allorders" element={<Page><Orders /></Page>} />
              <Route path="profile" element={<Page><Profile /></Page>} />
              <Route path="profile/orders" element={<Page><Orders /></Page>} />
            </Route>

            <Route path="*" element={<Page><NotFound /></Page>} />
          </Route>
        </Routes>
      </StoreProvider>
    </BrowserRouter>
  );
}
