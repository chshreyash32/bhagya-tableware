import React from 'react';
import { Link } from 'react-router-dom';
import { Home, LayoutGrid, MessageCircle, Leaf } from 'lucide-react';
import { buildWhatsAppLink } from '../data/products';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-[65vh] bg-cream flex items-center justify-center px-4 py-12">
      <div className="max-w-lg w-full bg-white rounded-3xl border border-forest/10 shadow-subtle p-6 sm:p-10 text-center space-y-5">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-leaf-tint text-forest flex items-center justify-center">
          <Leaf className="w-7 h-7" />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-leaf-dark">
            404 — Page Not Found
          </p>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-forest-dark">
            We Could Not Find That Page
          </h1>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            The link you followed may have moved or is no longer available. Explore our natural leaf
            plate catalogue or reach out directly on WhatsApp.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-forest hover:bg-forest-dark text-white font-semibold text-sm px-5 py-3 rounded-xl transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-cream hover:bg-beige text-forest-dark font-semibold text-sm px-5 py-3 rounded-xl border border-forest/15 transition-colors"
          >
            <LayoutGrid className="w-4 h-4 text-forest" />
            <span>View All Products</span>
          </Link>
        </div>

        <div className="pt-2 border-t border-stone-100">
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:underline"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" />
            <span>Enquire on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};
