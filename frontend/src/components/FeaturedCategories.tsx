import { useNavigate } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';

const categories = [
  {
    title: 'FitLine Basics',
    subtitle: 'Daily Nutrition',
    description: 'Complete nutritional foundation for your daily health and vitality.',
    image: '/assets/generated/category-nutrition.dim_600x400.png',
    tag: 'Nutrition',
  },
  {
    title: 'Sport & Performance',
    subtitle: 'Athletic Excellence',
    description: 'Fuel your performance with scientifically formulated sports supplements.',
    image: '/assets/generated/category-sport.dim_600x400.png',
    tag: 'Sport',
  },
  {
    title: 'Beauty & Wellness',
    subtitle: 'Skin & Vitality',
    description: 'Nourish your skin from within with our exclusive NTC® beauty range.',
    image: '/assets/generated/category-beauty.dim_600x400.png',
    tag: 'Beauty',
  },
];

export default function FeaturedCategories() {
  const navigate = useNavigate();

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="text-brand-red text-xs font-bold uppercase tracking-widest">Our Range</span>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark mt-2 mb-3">
            Our Product Lines
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-base">
            Discover our comprehensive range of premium nutritional supplements, sports nutrition, and beauty products.
          </p>
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="group relative overflow-hidden bg-white border border-brand-grey-mid shadow-card hover:shadow-card-hover transition-all duration-300 cursor-pointer"
              onClick={() => navigate({ to: '/products' })}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-[3/2]">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 to-transparent" />
                <span className="absolute top-3 left-3 bg-brand-red text-white text-xs font-bold uppercase tracking-wider px-2.5 py-1">
                  {cat.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-5">
                <p className="text-brand-red text-xs font-semibold uppercase tracking-wider mb-1">{cat.subtitle}</p>
                <h3 className="text-lg font-black text-brand-dark mb-2">{cat.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{cat.description}</p>
                <span className="inline-flex items-center gap-1.5 text-brand-red text-sm font-bold uppercase tracking-wide group-hover:gap-3 transition-all duration-200">
                  View All <ArrowRight size={14} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
