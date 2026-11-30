import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Leaf,
  Award,
  Layers,
  Scissors,
  PackageCheck,
  HeartHandshake,
  MapPin,
  Phone,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { SearchBar } from '../components/SearchBar';
import { CategoryNavigation } from '../components/CategoryNavigation';
import { ProductCard } from '../components/ProductCard';
import {
  PRODUCTS,
  PHONE_DISPLAY,
  WHATSAPP_DISPLAY,
  buildWhatsAppLink,
} from '../data/products';

export const Home: React.FC = () => {
  // Select exactly three representative products from the existing catalogue covering different categories:
  // 1. Brown Board Plates: 12 Inch Buff (standard buffet plate)
  // 2. Sitting Plates: 14 Inch Sitting Pulla Kuttu (traditional hand-stitched vistaraku)
  // 3. Cups & Bowls: Natural Leaf Cups & Bowls – All Sizes (traditional leaf dhonas & bowls)
  const FEATURED_PRODUCT_IDS = [
    '12-inch-buff',
    '14-inch-sitting-pulla-kuttu',
    'natural-leaf-cups-and-bowls-all-sizes',
  ];

  const featuredProducts = FEATURED_PRODUCT_IDS.map((id) =>
    PRODUCTS.find((p) => p.id === id)
  ).filter((p): p is (typeof PRODUCTS)[0] => Boolean(p));

  const whyChooseFeatures = [
    {
      icon: Leaf,
      title: 'Nature-Friendly Tableware',
      desc: 'Crafted from authentic broad forest leaves — biodegradable and earth-friendly natural leaf plates.',
    },
    {
      icon: HeartHandshake,
      title: 'Traditional Indian Craftsmanship',
      desc: 'Rooted in generations of Indian culinary heritage and skilled hand-stitching.',
    },
    {
      icon: Layers,
      title: 'Multiple Plate Sizes',
      desc: 'Complete range from 4 Inch cups and 8 Inch snack plates up to 18 Inch royal feast plates.',
    },
    {
      icon: Scissors,
      title: 'Different Stitching Options',
      desc: 'Choose between traditional bamboo-splint Pulla Kuttu and clean uniform Machine Stitching.',
    },
    {
      icon: Sparkles,
      title: 'Traditional Leaf Products',
      desc: 'Includes Brown Board Buff, White Board Buff, Sitting Plates, Cups & Bowls, and Raw Leaf.',
    },
    {
      icon: PackageCheck,
      title: 'Bulk Enquiry Support',
      desc: 'Direct WhatsApp enquiry support for weddings, caterers, temples, events, and wholesale orders.',
    },
  ];

  return (
    <div className="min-h-screen bg-cream">
      {/* =======================================================
          1. BRAND SPOTLIGHT HERO — TRANSPARENT LOGO + BRAND STORY
         ======================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F5F1E3] via-cream to-leaf-tint border-b border-forest/10">
        {/* Subtle organic botanical accent circles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-leaf/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-forest/5 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 md:py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-8 items-center">
            {/* Highlighted Transparent Logo Only */}
            <div className="md:col-span-5 flex justify-center md:justify-center">
              <img
                src="/leaf-opt/bhagya-logo-hero.webp"
                alt="BHAGYA Nature-Friendly Tableware Official Logo"
                width={720}
                height={1073}
                fetchPriority="high"
                className="w-44 sm:w-56 md:w-64 lg:w-72 h-auto object-contain select-none drop-shadow-[0_12px_24px_rgba(24,61,43,0.12)]"
              />
            </div>

            {/* Brand Introduction & Story */}
            <div className="md:col-span-7 text-center md:text-left space-y-3 sm:space-y-4">
              <h1 className="font-heading font-extrabold text-[1.625rem] sm:text-3xl lg:text-4xl text-forest-dark leading-tight">
                BHAGYA Nature-Friendly Tableware
              </h1>

              <h2 className="font-heading font-semibold text-base sm:text-lg lg:text-xl text-forest leading-snug">
                Leading Manufacturer &amp; Wholesaler of Premium Eco-Friendly Leaf Products
              </h2>

              <div className="space-y-3 text-[15px] sm:text-base text-stone-700 leading-relaxed text-left max-w-2xl mx-auto md:mx-0">
                <p>
                  We are a leading manufacturer, wholesaler and bulk supplier of premium natural
                  leaf products, offering a diverse range of traditional leaf plates (Vistaraku),
                  cups, bowls and raw leaf materials.
                </p>

                <p>
                  From ready-to-use leaf tableware to bulk raw leaf supplies for manufacturers, we
                  serve distributors, wholesalers, food service businesses, hotels, restaurants and
                  catering industries. We also supply large natural leaves traditionally used for
                  wrapping, serving and packaging food items such as biryani, meals and tiffins.
                </p>

                <p>
                  With a commitment to quality, traditional craftsmanship, and sustainability, we
                  provide nature-friendly alternatives to plastic for a cleaner and greener future.
                </p>
              </div>

              {/* Subtle Brand Pillars */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-0.5 text-xs font-semibold text-forest-dark">
                <span className="inline-flex items-center gap-1 bg-forest/8 border border-forest/15 px-2.5 py-1 rounded-full">
                  <Leaf className="w-3.5 h-3.5 text-leaf" />
                  100% Natural Biodegradable Leaf
                </span>
                <span className="inline-flex items-center gap-1 bg-forest/8 border border-forest/15 px-2.5 py-1 rounded-full">
                  <HeartHandshake className="w-3.5 h-3.5 text-leaf" />
                  Pulla Kuttu &amp; Machine Stitched
                </span>
                <span className="inline-flex items-center gap-1 bg-forest/8 border border-forest/15 px-2.5 py-1 rounded-full">
                  <Award className="w-3.5 h-3.5 text-leaf" />
                  Women Artisan Craft
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-1">
                <a
                  href="#featured-products"
                  className="inline-flex items-center gap-2 bg-forest hover:bg-forest-dark text-white font-bold text-xs sm:text-sm px-5 py-2.5 sm:py-3 rounded-xl shadow-sm transition-colors"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-xs sm:text-sm px-5 py-2.5 sm:py-3 rounded-xl shadow-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-forest-dark hover:text-forest font-semibold text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-forest/20 hover:bg-forest/5 transition-colors"
                >
                  <span>Our Story</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =======================================================
          2. SEARCH BAR — QUICK CATALOGUE DISCOVERY
         ======================================================= */}
      <section className="bg-white border-b border-forest/10 px-3 sm:px-6 py-2.5 sm:py-3">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <div className="flex-1">
            <SearchBar placeholder="Search Vistaraku, 12 Inch Buff, Pulla Kuttu, Raw Leaf..." />
          </div>
          <p className="hidden md:block text-xs font-medium text-forest/75 shrink-0">
            Traditional Biodegradable Tableware • Direct WhatsApp Enquiry
          </p>
        </div>
      </section>

      {/* =======================================================
          3. HORIZONTAL PRODUCT CATEGORIES CHIPS
         ======================================================= */}
      <CategoryNavigation />

      {/* =======================================================
          4. OUR FEATURED PRODUCTS (EXACTLY 3 CARDS)
         ======================================================= */}
      <section
        id="featured-products"
        className="max-w-7xl mx-auto px-3 sm:px-6 py-8 sm:py-12 md:py-14 scroll-mt-20"
      >
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
          <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-leaf-dark block">
            BHAGYA Catalogue • Natural Leaf Plates
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-forest-dark leading-tight mt-1">
            Our Featured Products
          </h2>
          <p className="text-sm sm:text-base text-stone-600 mt-2 leading-relaxed">
            Explore our premium range of eco-friendly natural leaf tableware, crafted with care for every occasion.
          </p>
        </div>

        {/* 3 Featured Products: 1-Column on Mobile, 3-Columns on Tablet/Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 items-stretch">
          {featuredProducts.map((product) => (
            <div key={product.id} className="h-full">
              <ProductCard product={product} compact={true} />
            </div>
          ))}
        </div>

        {/* Prominent View All Products Button */}
        <div className="mt-8 sm:mt-10 text-center">
          <Link
            to="/products"
            className="inline-flex items-center justify-center gap-2 bg-forest hover:bg-forest-dark active:scale-[0.98] text-white font-bold text-sm sm:text-base px-7 py-3.5 sm:px-8 sm:py-4 rounded-xl sm:rounded-2xl shadow-sm hover:shadow-md transition-all"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </Link>
        </div>
      </section>

      {/* =======================================================
          5. SHORT ABOUT BHAGYA SECTION
         ======================================================= */}
      <section className="py-8 sm:py-12 md:py-14 px-3 sm:px-6 bg-white border-y border-forest/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-start">
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden bg-leaf-tint/60 border border-forest/10 p-3.5 sm:p-5 flex flex-col items-center">
              <img
                src="/leaf-opt/bhagya-amma.webp"
                srcSet="/leaf-opt/bhagya-amma.webp 1200w, /leaf-opt/bhagya-amma-hd.webp 1800w"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 480px"
                alt="Real Bhagya Amma handcrafting traditional natural leaf plates"
                width={1200}
                height={2131}
                loading="lazy"
                decoding="async"
                className="w-full h-72 sm:h-80 md:h-96 lg:h-[440px] object-cover [object-position:center_36%] rounded-xl sm:rounded-2xl shadow-sm"
              />
              <img
                src="/leaf-opt/bhagya-logo-hero.webp"
                alt="BHAGYA Nature-Friendly Tableware Heritage Logo"
                width={720}
                height={1073}
                loading="lazy"
                className="mt-3 sm:mt-4 w-32 sm:w-40 lg:w-44 h-auto object-contain select-none"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4 pt-1 sm:pt-2 lg:pt-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-leaf-dark">
              <Leaf className="w-3.5 h-3.5" />
              About BHAGYA
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-forest-dark leading-tight">
              Rooted in Tradition. Inspired by Nature.
            </h2>
            <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
              <strong>BHAGYA Nature-Friendly Tableware</strong> was inspired by a loving
              grandmother named Bhagya, who spent her days crafting traditional natural leaf plates
              (<em>Vistaraku</em>) with care and devotion. Her hands turned simple forest leaves into biodegradable plates carrying the warmth of
              tradition and the wisdom of nature.
            </p>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              As a manufacturer and wholesaler, we supply authentic brown board buff plates, white
              board buff plates, traditional sitting plates (Pulla Kuttu and Machine Stitching),
              cups, bowls, and raw forest leaves for weddings, temples, caterers, and families.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-forest hover:bg-forest-dark text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-xs transition-colors"
              >
                <span>Read Our Full Story</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-cream hover:bg-beige text-forest-dark font-semibold text-sm px-5 py-2.5 rounded-xl border border-forest/15 transition-colors"
              >
                <span>Browse Full Catalogue</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =======================================================
          6. WHY CHOOSE BHAGYA
         ======================================================= */}
      <section className="py-8 sm:py-12 md:py-14 px-3 sm:px-6 bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-leaf-dark">
              The BHAGYA Promise
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-forest-dark mt-1">
              Why Choose BHAGYA
            </h2>
            <p className="text-sm text-stone-600 mt-2">
              Authentic traditional Indian leaf tableware crafted for modern gatherings, functions,
              and everyday nature-friendly dining.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {whyChooseFeatures.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="bg-white rounded-2xl p-5 border border-forest/10 shadow-subtle hover:shadow-card transition-shadow flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-leaf-tint text-forest flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-sm sm:text-base text-forest-dark">
                      {feat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =======================================================
          7. CONTACT SECTION
         ======================================================= */}
      <section className="py-8 sm:py-12 md:py-14 px-3 sm:px-6 bg-white border-t border-forest/10">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-forest to-forest-dark rounded-3xl p-6 sm:p-10 text-white shadow-card">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-leaf-light">
                Direct Wholesale & Bulk Enquiries
              </span>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl leading-tight">
                Need Leaf Plates for Your Function or Business?
              </h2>
              <p className="text-sm text-cream/85 leading-relaxed">
                Contact BHAGYA Nature-Friendly Tableware directly via WhatsApp or phone for product
                availability, bulk orders, custom quantities, and quotations.
              </p>
              <div className="flex items-start gap-2 text-xs sm:text-sm text-cream/80 pt-1">
                <MapPin className="w-4 h-4 text-leaf-light shrink-0 mt-0.5" />
                <span>6-21-9/2, Dubba, Nizamabad, Telangana, 503001, India.</span>
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col gap-3">
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-3.5 px-5 rounded-xl shadow-md transition-all text-sm sm:text-base"
              >
                <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
                <span>WhatsApp {WHATSAPP_DISPLAY}</span>
              </a>

              <a
                href={`tel:${PHONE_DISPLAY}`}
                className="w-full inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-5 rounded-xl border border-white/20 transition-all text-sm"
              >
                <Phone className="w-4 h-4" />
                <span>Call {PHONE_DISPLAY}</span>
              </a>

              <Link
                to="/contact"
                className="text-center text-xs font-semibold text-cream/80 hover:text-white underline underline-offset-4 mt-1"
              >
                View Full Address & Location Details →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
