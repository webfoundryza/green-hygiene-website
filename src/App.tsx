import { useState } from "react"
import { Routes, Route, useLocation } from "react-router-dom"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { CartDrawer } from "@/components/CartDrawer"
import { CartToast } from "@/components/CartToast"
import { WhatsAppButton } from "@/components/WhatsAppButton"
import { ScrollToHash } from "@/components/ScrollToHash"
import { CartProvider } from "@/lib/cart"
import { WishlistProvider } from "@/lib/wishlist"
import { ServiceSelectionProvider } from "@/lib/serviceSelection"
import { Home } from "@/pages/Home"
import { ShopPage } from "@/pages/ShopPage"
import { ServicesPage } from "@/pages/ServicesPage"
import { ContactPage } from "@/pages/ContactPage"
import { About } from "@/pages/About"
import { WishlistPage } from "@/pages/WishlistPage"
import { RefillsPage } from "@/pages/RefillsPage"

function PageRoutes() {
  const location = useLocation()
  // Fade pages in on client-side navigation only — not on the first paint,
  // where it would just delay the hero (Largest Contentful Paint).
  const [firstPath] = useState(location.pathname)
  const [navigated, setNavigated] = useState(false)
  if (!navigated && location.pathname !== firstPath) setNavigated(true)
  return (
    <main
      id="main"
      tabIndex={-1}
      key={location.pathname}
      className={navigated ? "animate-page-in outline-none" : "outline-none"}
    >
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/refills" element={<RefillsPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
      </Routes>
    </main>
  )
}

function App() {
  return (
    <WishlistProvider>
      <CartProvider>
        <ServiceSelectionProvider>
          <div className="min-h-screen overflow-x-clip bg-background">
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-background focus:px-4 focus:py-2 focus:font-semibold focus:text-foreground focus:shadow-lg"
            >
              Skip to content
            </a>
            <ScrollToHash />
            <Header />
            <PageRoutes />
            <Footer />
            <CartDrawer />
            <CartToast />
            <WhatsAppButton />
          </div>
        </ServiceSelectionProvider>
      </CartProvider>
    </WishlistProvider>
  )
}

export default App
