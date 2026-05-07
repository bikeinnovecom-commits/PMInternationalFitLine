import type { Product } from '../backend';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

// Map backend imageFilename to generated assets
const IMAGE_MAP: Record<string, string> = {
  'dress1.jpg': '/assets/generated/product-1.dim_400x400.png',
  'pants1.jpg': '/assets/generated/product-2.dim_400x400.png',
  'top1.jpg': '/assets/generated/product-3.dim_400x400.png',
  'jacket1.jpg': '/assets/generated/product-4.dim_400x400.png',
  'dress2.jpg': '/assets/generated/product-5.dim_400x400.png',
  'pants2.jpg': '/assets/generated/product-6.dim_400x400.png',
  'top2.jpg': '/assets/generated/product-7.dim_400x400.png',
  'coat1.jpg': '/assets/generated/product-8.dim_400x400.png',
};

export function getProductImage(imageFilename: string): string {
  return IMAGE_MAP[imageFilename] || '/assets/generated/product-1.dim_400x400.png';
}

export function formatPrice(priceCents: bigint): string {
  const euros = Number(priceCents) / 100;
  return new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(euros);
}

export default function ProductCard({ product }: ProductCardProps) {
  const imageUrl = getProductImage(product.imageFilename);

  return (
    <div className="group bg-white border border-brand-grey-mid shadow-xs hover:shadow-card-hover transition-all duration-300 flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden aspect-square bg-brand-grey">
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.isBestseller && (
          <span className="absolute top-3 left-3 bg-brand-red text-white text-xs font-bold uppercase tracking-wider px-2.5 py-1">
            Bestseller
          </span>
        )}
        <span className="absolute top-3 right-3 bg-brand-dark text-white text-xs font-semibold uppercase tracking-wide px-2 py-1">
          {product.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-brand-dark text-sm mb-1 leading-snug">{product.name}</h3>
        <p className="text-muted-foreground text-xs leading-relaxed mb-3 flex-1 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-brand-grey-mid">
          <span className="text-brand-red font-black text-lg">{formatPrice(product.price)}</span>
          <button className="inline-flex items-center gap-1.5 bg-brand-red hover:bg-brand-red-dark text-white text-xs font-bold uppercase tracking-wide px-3 py-2 transition-colors duration-200">
            <ShoppingCart size={13} />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
