import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

import ScrollToTop from './components/ScrollToTop';

import { WishlistProvider } from './contexts/WishlistContext';
import { AuthProvider } from './contexts/AuthContext';
import { ToastProvider } from './contexts/ToastContext.jsx';
import { PropertyProvider } from './contexts/PropertyContext';
import Wishlist from './pages/Wishlist';
import PropertyDetails from './pages/PropertyDetails';
import SearchPage from './pages/SearchPage';
import Properties from './pages/Properties';

import Login from './pages/Login';
import Profile from './pages/Profile';
import ChangePassword from './pages/ChangePassword';
import Settings from './pages/Settings';
import Subscription from './pages/Subscription';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProperties from './pages/admin/AdminProperties';
import PropertyForm from './pages/admin/PropertyForm';

import { HelmetProvider } from 'react-helmet-async';

export default function App() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <ToastProvider>
          <PropertyProvider>
            <WishlistProvider>
              <Router>
                <ScrollToTop />
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/property/:id" element={<PropertyDetails />} />
                  <Route path="/faqs" element={<FAQ />} />
                  <Route path="/privacy" element={<Privacy />} />
                  <Route path="/terms" element={<Terms />} />
                  <Route path="/wishlist" element={<Wishlist />} />
                  <Route path="/search" element={<SearchPage />} />
                  <Route path="/properties" element={<Properties />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/change-password" element={<ChangePassword />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="/subscription" element={<Subscription />} />

                  {/* Admin Routes */}
                  <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<AdminDashboard />} />

                    <Route path="properties" element={<AdminProperties />} />
                    <Route path="properties/new" element={<PropertyForm />} />
                    <Route path="properties/edit/:id" element={<PropertyForm />} />

                    {/* Placeholder routes for other admin pages */}
                    <Route path="users" element={<div className="p-8">Users (Coming Soon)</div>} />
                    <Route path="inquiries" element={<div className="p-8">Inquiries (Coming Soon)</div>} />
                  </Route>
                  {/* Fallback for other links demo */}
                  <Route path="*" element={<Home />} />
                </Routes>
              </Router>
            </WishlistProvider>
          </PropertyProvider>
        </ToastProvider>
      </AuthProvider>
    </HelmetProvider>
  );
}
