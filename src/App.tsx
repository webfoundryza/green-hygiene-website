import { Routes, Route, useLocation } from "react-router-dom"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { CartDrawer } from "@/components/CartDrawer"
import { CartToast } from "@/components/CartToast"
import { WhatsAppButton } from "@/components/WhatsAppButton"
import { ScrollToHash } from "@/components/ScrollToHash"
import { CartProvider } from "@/lib/cart"
import { WishlistProvider } from "@/lib/wishlist"
import { Home } from "@/pages/Home"
import { ShopPage } from "@/pages/ShopPage"
import { About } from "@/pages/About"
import { WishlistPage } from "@/pages/WishlistPage"
import { RefillsPage } from "@/pages/RefillsPage"

function PageRoutes() {
  const location = useLocation()
  return (
    <main key={location.pathname} className="animate-page-in">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/refills" element={<RefillsPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/wishlist" element={<WishlistPage />} />
      </Routes>
    </main>
  )
}

function App() {
  return (
    <WishlistProvider>
      <CartProvider>
        <div className="min-h-screen bg-background">
          <ScrollToHash />
          <Header />
          <PageRoutes />
          <Footer />
          <CartDrawer />
          <CartToast />
          <WhatsAppButton />
        </div>
      </CartProvider>
    </WishlistProvider>
  )
}

export default App
