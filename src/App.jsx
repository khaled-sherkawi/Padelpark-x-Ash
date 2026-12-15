import { Route, Routes } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { FavouritesProvider } from './context/FavouritesContext.jsx'
import { ToastProvider } from './context/ToastContext.jsx'
import ScrollToTop from './components/layout/ScrollToTop.jsx'
import HomePage from './pages/HomePage.jsx'
import MenuPage from './pages/MenuPage.jsx'
import CourtBookingPage from './pages/CourtBookingPage.jsx'
import CommunityPage from './pages/CommunityPage.jsx'
import MembershipPage from './pages/MembershipPage.jsx'
import LogInPage from './pages/LogInPage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import ComingSoonPage from './pages/ComingSoonPage.jsx'
import EventsPage from './pages/EventsPage.jsx'
import EventRegistrationPage from './pages/EventRegistrationPage.jsx'

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <CartProvider>
        <FavouritesProvider>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/products" element={<MenuPage />} />
            <Route path="/court-booking" element={<CourtBookingPage />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/membership" element={<MembershipPage />} />
            <Route path="/login" element={<LogInPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/events/:eventId/register" element={<EventRegistrationPage />} />
            <Route path="*" element={<ComingSoonPage />} />
          </Routes>
        </FavouritesProvider>
        </CartProvider>
      </AuthProvider>
    </ToastProvider>
  )
}
