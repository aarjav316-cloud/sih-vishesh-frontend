import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MobileBottomNav from './components/MobileBottomNav';
import HomePage from './pages/HomePage';
import FindStayPage from './pages/FindStayPage';
import PropertyDetailPage from './pages/PropertyDetailPage';
import FoodPage from './pages/FoodPage';
import ServicesPage from './pages/ServicesPage';
import EmergencyPage from './pages/EmergencyPage';
import SearchPage from './pages/SearchPage';
import SavedPage from './pages/SavedPage';
import ProfilePage from './pages/ProfilePage';
import NotificationsPage from './pages/NotificationsPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import NearbyPage from './pages/NearbyPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppLayout() {
  const { pathname } = useLocation();
  const isAuthPage = pathname === '/login' || pathname === '/signup';
  const isMapPage = pathname === '/nearby';

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">
      <ScrollToTop />
      {!isAuthPage && <Navbar />}
      <main className={`flex-1 ${!isMapPage ? 'pb-20 md:pb-0' : ''}`}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/find-stay" element={<FindStayPage />} />
          <Route path="/property/:id" element={<PropertyDetailPage />} />
          <Route path="/food" element={<FoodPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/emergency" element={<EmergencyPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/saved" element={<SavedPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/nearby" element={<NearbyPage />} />
        </Routes>
      </main>
      {!isAuthPage && !isMapPage && <Footer />}
      {!isAuthPage && <MobileBottomNav />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}
