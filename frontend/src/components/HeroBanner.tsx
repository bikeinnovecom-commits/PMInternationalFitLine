import { useNavigate } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';

export default function HeroBanner() {
  const navigate = useNavigate();

  return (
    <section className="relative w-full overflow-hidden" style={{ minHeight: '520px' }}>
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/generated/hero-banner.dim_1920x800.png')" }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/80 via-brand-dark/50 to-transparent" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center" style={{ minHeight: '520px' }}>
        <div className="max-w-xl py-20">
          <span className="inline-block text-brand-red-light text-xs font-bold uppercase tracking-widest mb-4 bg-white/10 px-3 py-1 rounded-sm">
            PM International · FitLine
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-5">
            Foundation for<br />
            <span className="text-brand-red-light">Health, Fitness</span><br />
            & Beauty
          </h1>
          <p className="text-white/85 text-lg mb-8 leading-relaxed font-light">
            Innovative nutritional supplements developed with the NTC® Nutrient Transport Concept — trusted by over 1,000 athletes worldwide.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => navigate({ to: '/products' })}
              className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white font-bold px-8 py-3.5 text-sm uppercase tracking-wider transition-colors duration-200"
            >
              Shop Now
              <ArrowRight size={16} />
            </button>
            <button
              onClick={() => navigate({ to: '/products' })}
              className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-brand-dark font-bold px-8 py-3.5 text-sm uppercase tracking-wider transition-colors duration-200"
            >
              Discover More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
