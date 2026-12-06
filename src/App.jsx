import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { CartProvider } from './cart.jsx'
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import { SignUp, LogIn } from './pages/Auth.jsx'
import ComingSoon from './pages/ComingSoon.jsx'
import Membership from './pages/Membership.jsx'
import CourtBooking from './pages/CourtBooking.jsx'
import Community from './pages/Community.jsx'
import Profile from './pages/Profile.jsx'

const DESIGN_WIDTH = 1440

// The Figma frames are 1440px wide; scale the whole page so it matches the design at any window width
function useScale() {
  const [scale, setScale] = useState(() => window.innerWidth / DESIGN_WIDTH)
  useEffect(() => {
    const on = () => setScale(document.documentElement.clientWidth / DESIGN_WIDTH)
    on()
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return scale
}

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) { setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50); return }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  const scale = useScale()
  return (
    <CartProvider>
      <ScrollManager />
      <main className="pp-page" style={{ zoom: scale }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/menu" element={<Products />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<LogIn />} />
          <Route path="/membership" element={<Membership />} />
          <Route path="/court-booking" element={<CourtBooking />} />
          <Route path="/community" element={<Community />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<ComingSoon />} />
        </Routes>
      </main>
    </CartProvider>
  )
}
