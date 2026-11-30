import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileNavigation } from './components/MobileNavigation';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Home } from './pages/Home';
import { PRODUCTS } from './data/products';

// Lazy-load secondary pages for optimal mobile performance & code splitting
const Products = lazy(() => import('./pages/Products').then((m) => ({ default: m.Products })));
const ProductDetails = lazy(() =>
  import('./pages/ProductDetails').then((m) => ({ default: m.ProductDetails }))
);
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const WomenEmpowerment = lazy(() =>
  import('./pages/WomenEmpowerment').then((m) => ({ default: m.WomenEmpowerment }))
);
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })));
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })));

const PageLoader: React.FC = () => (
  <div className="max-w-7xl mx-auto px-4 py-12 space-y-6 animate-pulse">
    <div className="h-8 bg-forest/10 rounded-xl w-56" />
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {[1, 2, 3, 4].map((n) => (
        <div key={n} className="bg-white rounded-2xl border border-forest/10 p-3 space-y-3">
          <div className="aspect-square bg-stone-100 rounded-xl" />
          <div className="h-4 bg-stone-200 rounded w-3/4" />
          <div className="h-3 bg-stone-100 rounded w-1/2" />
          <div className="h-9 bg-stone-200 rounded-xl w-full" />
        </div>
      ))}
    </div>
  </div>
);

const BASE_URL = 'https://bhagyaecoware.com';

function upsertMeta(selector: string, attrName: string, attrVal: string, content: string) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrVal);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

const RouteMetaManager: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    const routeMeta: Record<string, { title: string; description: string }> = {
      '/': {
        title: 'BHAGYA Nature-Friendly Tableware | Traditional Indian Leaf Plates (Vistaraku)',
        description:
          'BHAGYA Nature-Friendly Tableware — Leading manufacturer, wholesaler, and bulk supplier of premium natural leaf plates (Vistaraku), cups, bowls, and raw leaf materials. Direct WhatsApp enquiry.',
      },
      '/products': {
        title: 'All Products | BHAGYA Nature-Friendly Tableware Catalogue',
        description:
          'Browse BHAGYA wholesale natural leaf plates (Vistaraku), brown and white board buff plates, sitting plates, leaf cups, bowls, and bulk raw leaves.',
      },
      '/products/brown-board-plates': {
        title: 'Brown Board Plates | BHAGYA Nature-Friendly Tableware',
        description:
          'Sturdy 8 Inch to 14 Inch natural leaf buff plates reinforced with brown board backing for weddings, catering, and events.',
      },
      '/products/white-board-plates': {
        title: 'White Board Plates | BHAGYA Nature-Friendly Tableware',
        description:
          'Refined 12 Inch to 18 Inch natural leaf plates with pristine white board backing for banquets, receptions, and corporate dining.',
      },
      '/products/sitting-plates': {
        title: 'Sitting Plates (Pulla Kuttu & Machine Stitching) | BHAGYA',
        description:
          'Traditional 12 Inch to 18 Inch natural leaf sitting plates (Vistaraku) in hand-stitched Pulla Kuttu and precision Machine Stitching.',
      },
      '/products/cups-and-bowls': {
        title: 'Leaf Cups & Bowls (Dhonas) | BHAGYA Nature-Friendly Tableware',
        description:
          'Leak-resistant pressed natural leaf cups and bowls (4 Inch Small Cups, 6 Inch Big Cups, 6 Inch Big Bowl) for prasad, curries, and snacks.',
      },
      '/products/raw-leaf': {
        title: 'Raw Leaf (Loose, Daggara Kuttu, Duram Kuttu) | BHAGYA',
        description:
          'Bulk raw natural forest leaves, loose leaves per kg, and stitched Daggara Kuttu & Duram Kuttu sheets for manufacturers and food businesses.',
      },
      '/about': {
        title: 'About Us | BHAGYA Nature-Friendly Tableware — Manufacturer & Wholesaler',
        description:
          'Discover the heritage of BHAGYA Nature-Friendly Tableware and our bulk supply of natural leaf plates, stitched leaves, and raw leaves for businesses.',
      },
      '/women-empowerment': {
        title: 'Empowering Women. Preserving Nature. | BHAGYA',
        description:
          'Celebrating the women artisans behind every BHAGYA natural leaf plate — sustainable leaf gathering, hand-stitching, machine stitching, and dignified livelihoods.',
      },
      '/contact': {
        title: 'Contact Us | BHAGYA Nature-Friendly Tableware — Wholesale & Bulk Enquiries',
        description:
          'Contact BHAGYA Nature-Friendly Tableware via WhatsApp or phone for bulk orders, wholesale enquiries, product availability, and quotations.',
      },
    };

    let meta = routeMeta[pathname];

    if (!meta && pathname.startsWith('/products/')) {
      const slug = pathname.replace('/products/', '');
      const legacyCupId =
        slug === '4-inch-small-cups' || slug === '6-inch-big-cups' || slug === '6-inch-big-bowl'
          ? 'natural-leaf-cups-and-bowls-all-sizes'
          : slug;
      const product = PRODUCTS.find((p) => p.id === legacyCupId);
      if (product) {
        meta = {
          title: `${product.name} | ${product.categoryName} | BHAGYA Nature-Friendly Tableware`,
          description: `${product.name} (${product.size}) — ${product.specification}. ${product.description}`,
        };
      }
    }

    const finalTitle =
      meta?.title || 'Page Not Found | BHAGYA Nature-Friendly Tableware';
    const finalDescription =
      meta?.description ||
      'Explore BHAGYA Nature-Friendly Tableware — biodegradable natural leaf plates (Vistaraku), cups, bowls, and raw leaf materials.';
    const canonicalUrl = `${BASE_URL}${pathname === '/' ? '/' : pathname}`;

    document.title = finalTitle;
    upsertMeta('meta[name="description"]', 'name', 'description', finalDescription);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', finalTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', finalDescription);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

    let canonicalLink = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);
  }, [pathname]);

  return null;
};

export function App() {
  return (
    <BrowserRouter>
      <RouteMetaManager />
      <div className="min-h-screen flex flex-col bg-cream pb-16 lg:pb-0">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-forest focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-semibold shadow-md"
        >
          Skip to main content
        </a>
        <Header />

        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route
                path="/products/brown-board-plates"
                element={<Products categorySlug="brown-board-plates" />}
              />
              <Route
                path="/products/white-board-plates"
                element={<Products categorySlug="white-board-plates" />}
              />
              <Route
                path="/products/sitting-plates"
                element={<Products categorySlug="sitting-plates" />}
              />
              <Route
                path="/products/cups-and-bowls"
                element={<Products categorySlug="cups-and-bowls" />}
              />
              <Route
                path="/products/raw-leaf"
                element={<Products categorySlug="raw-leaf" />}
              />
              <Route path="/products/:productId" element={<ProductDetails />} />
              <Route path="/about" element={<About />} />
              <Route path="/women-empowerment" element={<WomenEmpowerment />} />
              <Route path="/craftsmanship" element={<Navigate to="/about" replace />} />
              <Route path="/gallery" element={<Navigate to="/products" replace />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
        <FloatingWhatsApp />
        <MobileNavigation />
      </div>
    </BrowserRouter>
  );
}

export default App;
