import { useNavigate } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { useGetBestsellers } from '../hooks/useQueries';
import ProductCard from './ProductCard';
import { Skeleton } from '@/components/ui/skeleton';

export default function BestsellersSection() {
  const navigate = useNavigate();
  const { data: bestsellers, isLoading } = useGetBestsellers();

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-brand-red text-xs font-bold uppercase tracking-widest">Top Picks</span>
            <h2 className="text-3xl sm:text-4xl font-black text-brand-dark mt-2">
              Bestsellers
            </h2>
          </div>
          <button
            onClick={() => navigate({ to: '/products' })}
            className="inline-flex items-center gap-2 text-brand-red font-bold text-sm uppercase tracking-wide hover:gap-3 transition-all duration-200 self-start sm:self-auto"
          >
            View All Products <ArrowRight size={15} />
          </button>
        </div>

        {/* Products grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex flex-col gap-3">
                <Skeleton className="aspect-square w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-8 w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {(bestsellers || []).slice(0, 4).map((product) => (
              <ProductCard key={String(product.id)} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
