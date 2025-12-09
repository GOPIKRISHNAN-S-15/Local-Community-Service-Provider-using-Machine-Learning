import React, { useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import PageTransition from './components/PageTransition';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Chatbot
import Chatbot from './components/Chatbot';

// Components
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import Footer from './components/Footer';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import AdminDashboard from './pages/AdminDashboard';
import AdminBookingsPage from './pages/AdminBookingsPage';
import ServicesPage from './pages/ServicesPage';
import RecommendationsPage from './pages/RecommendationsPage';
import FeedbackPage from './pages/FeedbackPage';
import DashboardPage from './pages/DashboardPage';
import ProviderDetailPage from './pages/ProviderDetailPage';
import VisionPage from './pages/VisionPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import BookingPage from './pages/BookingPage';
import PaymentPage from './pages/PaymentPage';
import BookingsListPage from './pages/BookingsListPage';
import ProviderLoginPage from './pages/ProviderLoginPage';
import ProviderBookingsPage from './pages/ProviderBookingsPage';

// Wrapper component to conditionally render the Chatbot
const AppContent = () => {
  const location = useLocation();
  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);

  const hideChatbotPaths = ['/login', '/register', '/provider/login'];
  const shouldShowChatbot = !hideChatbotPaths.some(path =>
    location.pathname.startsWith(path)
  );

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {shouldShowChatbot && <Chatbot />}

      {/* Header with Hamburger & Profile */}
      <Header onMenuClick={() => setIsDrawerOpen(true)} />

      {/* Drawer Sidebar */}
      <Sidebar isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />

      <div className="flex-1 flex flex-col overflow-x-hidden pt-16 pb-16">
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
              <Route path="/login" element={<PageTransition><LoginPage /></PageTransition>} />
              <Route path="/provider/login" element={<PageTransition><ProviderLoginPage /></PageTransition>} />
              <Route path="/register" element={<PageTransition><RegisterPage /></PageTransition>} />
              <Route path="/forgot-password" element={<PageTransition><ForgotPasswordPage /></PageTransition>} />
              <Route path="/reset-password/:token" element={<PageTransition><ResetPasswordPage /></PageTransition>} />
              <Route path="/profile" element={<PageTransition><ProfilePage /></PageTransition>} />
              <Route path="/admin/dashboard" element={<PageTransition><AdminDashboard /></PageTransition>} />
              <Route path="/admin/bookings" element={<PageTransition><AdminBookingsPage /></PageTransition>} />
              <Route path="/services" element={<PageTransition><ServicesPage /></PageTransition>} />
              <Route path="/recommendations" element={<PageTransition><RecommendationsPage /></PageTransition>} />
              <Route path="/feedback" element={<PageTransition><FeedbackPage /></PageTransition>} />
              <Route path="/dashboard" element={<PageTransition><DashboardPage /></PageTransition>} />
              <Route path="/provider/:id" element={<PageTransition><ProviderDetailPage /></PageTransition>} />
              <Route path="/booking/:providerId" element={<PageTransition><BookingPage /></PageTransition>} />
              <Route path="/payment/:bookingId" element={<PageTransition><PaymentPage /></PageTransition>} />
              <Route path="/bookings" element={<PageTransition><BookingsListPage /></PageTransition>} />
              <Route path="/provider/bookings" element={<PageTransition><ProviderBookingsPage /></PageTransition>} />
              <Route path="/vision" element={<PageTransition><VisionPage /></PageTransition>} />
              <Route path="/about" element={<PageTransition><AboutPage /></PageTransition>} />
              <Route path="/contact" element={<PageTransition><ContactPage /></PageTransition>} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
        <BottomNav />
      </div>
    </div>
  );
};

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-in-out',
    });
  }, []);

  return (
    <Router>
      <AuthProvider>
        <ThemeProvider>
          <AppContent />
        </ThemeProvider>
      </AuthProvider>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </Router>
  );
}

export default App;
