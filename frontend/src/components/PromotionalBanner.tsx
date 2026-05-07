import { useNavigate } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';

export default function PromotionalBanner() {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-brand-red py-16">
      {/* Decorative background pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            oklch(1 0 0) 0px,
            oklch(1 0 0) 1px,
            transparent 1px,
            transparent 20px
          )`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block text-white/70 text-xs font-bold uppercase tracking-widest mb-4">
          Limited Time Offer
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4 leading-tight">
          1,000,000,000 FitLine Products Sold
        </h2>
        <p className="text-white/85 text-lg mb-8 max-w-2xl mx-auto leading-relaxed font-light">
          Trusted worldwide. One billion times. Join millions of satisfied customers and experience the FitLine difference today.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => navigate({ to: '/products' })}
            className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-brand-red font-bold px-8 py-3.5 text-sm uppercase tracking-wider transition-colors duration-200"
          >
            Shop Now <ArrowRight size={16} />
          </button>
          <button
            onClick={() => navigate({ to: '/products' })}
            className="inline-flex items-center gap-2 bg-white text-brand-red hover:bg-white/90 font-bold px-8 py-3.5 text-sm uppercase tracking-wider transition-colors duration-200"
          >
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
