import { lazy, Suspense, useState } from "react"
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
import { RouteMeta } from "@/seo/RouteMeta"

// Each page loads its own code on demand (the home page ships with the app),
// so no page pays for every other page's JavaScript up front.
const ShopPage = lazy(() => import("@/pages/ShopPage").then((m) => ({ default: m.ShopPage })))
const ProductPage = lazy(() => import("@/pages/ProductPage").then((m) => ({ default: m.ProductPage })))
const RefillsPage = lazy(() => import("@/pages/RefillsPage").then((m) => ({ default: m.RefillsPage })))
const ServicesPage = lazy(() => import("@/pages/ServicesPage").then((m) => ({ default: m.ServicesPage })))
const About = lazy(() => import("@/pages/About").then((m) => ({ default: m.About })))
const ContactPage = lazy(() => import("@/pages/ContactPage").then((m) => ({ default: m.ContactPage })))
const WishlistPage = lazy(() => import("@/pages/WishlistPage").then((m) => ({ default: m.WishlistPage })))
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage })))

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
      {/* a full-screen placeholder keeps the footer out of view while a page loads (no layout shift) */}
      <Suspense fallback={<div className="min-h-[100svh]" aria-busy="true" />}>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/shop/:group" element={<ProductPage />} />
        <Route path="/refills" element={<RefillsPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      </Suspense>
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
            <RouteMeta />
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
