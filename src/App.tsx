/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { LanguageProvider } from './context/LanguageContext';
import { StoreProvider } from './context/StoreContext';
import { ToastProvider } from './context/ToastContext';
import { WishlistProvider } from './context/WishlistContext';
import { AdminPage } from './pages/AdminPage';
import { AuthPage } from './pages/AuthPage';
import { CartPage } from './pages/CartPage';
import { CategoryPage } from './pages/CategoryPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { DashboardPage } from './pages/DashboardPage';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  BlogPage,
  ContactPage,
  NotFoundPage,
  PolicyPage,
} from './pages/InfoPages';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { OrderTrackingPage } from './pages/OrderTrackingPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ResellerDashboardPage } from './pages/ResellerDashboardPage';
import { ResellerProgramPage } from './pages/ResellerProgramPage';
import { SearchPage } from './pages/SearchPage';
import { ShopPage } from './pages/ShopPage';
import { SupplierPage } from './pages/SupplierPage';
import { WishlistPage } from './pages/WishlistPage';

export default function App() {
  return (
    <LanguageProvider>
      <ToastProvider>
        <AuthProvider>
          <StoreProvider>
            <CartProvider>
              <WishlistProvider>
                <BrowserRouter>
                  <Layout>
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/shop" element={<ShopPage />} />
                      <Route path="/category/:slug" element={<CategoryPage />} />
                      <Route path="/search" element={<SearchPage />} />
                      <Route path="/product/:id" element={<ProductDetailPage />} />
                      <Route path="/cart" element={<CartPage />} />
                      <Route path="/checkout" element={<CheckoutPage />} />
                      <Route
                        path="/order-confirmation/:orderId"
                        element={<OrderConfirmationPage />}
                      />
                      <Route path="/track-order" element={<OrderTrackingPage />} />
                      <Route path="/track-order/:orderId" element={<OrderTrackingPage />} />
                      <Route path="/wishlist" element={<WishlistPage />} />
                      <Route path="/login" element={<AuthPage />} />
                      <Route path="/signup" element={<AuthPage />} />
                      <Route path="/dashboard" element={<DashboardPage />} />
                      <Route path="/reseller" element={<ResellerProgramPage />} />
                      <Route path="/reseller/dashboard" element={<ResellerDashboardPage />} />
                      <Route path="/supplier" element={<SupplierPage />} />
                      <Route path="/admin" element={<AdminPage />} />
                      <Route path="/about" element={<AboutPage />} />
                      <Route path="/contact" element={<ContactPage />} />
                      <Route path="/blog" element={<BlogPage />} />
                      <Route path="/terms" element={<PolicyPage type="terms" />} />
                      <Route path="/privacy" element={<PolicyPage type="privacy" />} />
                      <Route path="/returns" element={<PolicyPage type="returns" />} />
                      <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                  </Layout>
                </BrowserRouter>
              </WishlistProvider>
            </CartProvider>
          </StoreProvider>
        </AuthProvider>
      </ToastProvider>
    </LanguageProvider>
  );
}
