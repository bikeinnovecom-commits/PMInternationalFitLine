import { useState, useMemo } from 'react';
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import { useGetAllProducts } from '../hooks/useQueries';
import ProductCard from '../components/ProductCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

const CATEGORIES = ['All', 'Dresses', 'Pants', 'Tops', 'Outerwear'];

const SORT_OPTIONS = [
  { value: 'default', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A–Z' },
  { value: 'bestseller', label: 'Bestsellers First' },
];

export default function ProductsPage() {
  const { data: products, isLoading } = useGetAllProducts();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [maxPrice, setMaxPrice] = useState(200);
  const [bestsellersOnly, setBestsellersOnly] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  const filtered = useMemo(() => {
    if (!products) return [];
    let result = [...products];

    // Category filter
    if (selectedCategory !== 'All') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Price filter (maxPrice in euros)
    result = result.filter((p) => Number(p.price) / 100 <= maxPrice);

    // Bestsellers filter
    if (bestsellersOnly) {
      result = result.filter((p) => p.isBestseller);
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => Number(a.price) - Number(b.price));
        break;
      case 'price-desc':
        result.sort((a, b) => Number(b.price) - Number(a.price));
        break;
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'bestseller':
        result.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
        break;
      default:
        break;
    }

    return result;
  }, [products, selectedCategory, sortBy, maxPrice, bestsellersOnly]);

  const activeFilterCount = [
    selectedCategory !== 'All',
    maxPrice < 200,
    bestsellersOnly,
  ].filter(Boolean).length;

  const clearFilters = () => {
    setSelectedCategory('All');
    setMaxPrice(200);
    setBestsellersOnly(false);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Page header */}
      <div className="bg-brand-grey border-b border-brand-grey-mid py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2 uppercase tracking-wider font-medium">
            <span>Home</span>
            <span>/</span>
            <span className="text-brand-red">Products</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-brand-dark">All Products</h1>
          <p className="text-muted-foreground mt-2 text-sm">
            {isLoading ? 'Loading...' : `${filtered.length} product${filtered.length !== 1 ? 's' : ''} found`}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar filter — desktop */}
          <aside className="hidden lg:block w-60 flex-shrink-0">
            <FilterPanel
              categories={CATEGORIES}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              maxPrice={maxPrice}
              onMaxPriceChange={setMaxPrice}
              bestsellersOnly={bestsellersOnly}
              onBestsellersOnlyChange={setBestsellersOnly}
              activeFilterCount={activeFilterCount}
              onClearFilters={clearFilters}
            />
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Sort bar */}
            <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
              {/* Mobile filter toggle */}
              <button
                className="lg:hidden inline-flex items-center gap-2 border border-brand-grey-mid px-4 py-2 text-sm font-semibold text-brand-dark hover:border-brand-red hover:text-brand-red transition-colors"
                onClick={() => setFilterOpen(!filterOpen)}
              >
                <SlidersHorizontal size={15} />
                Filters
                {activeFilterCount > 0 && (
                  <span className="bg-brand-red text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <div className="flex items-center gap-3 ml-auto">
                <span className="text-sm text-muted-foreground hidden sm:block">Sort by:</span>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48 text-sm border-brand-grey-mid">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {SORT_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Mobile filter panel */}
            {filterOpen && (
              <div className="lg:hidden mb-6 border border-brand-grey-mid p-4">
                <FilterPanel
                  categories={CATEGORIES}
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                  maxPrice={maxPrice}
                  onMaxPriceChange={setMaxPrice}
                  bestsellersOnly={bestsellersOnly}
                  onBestsellersOnlyChange={setBestsellersOnly}
                  activeFilterCount={activeFilterCount}
                  onClearFilters={clearFilters}
                />
              </div>
            )}

            {/* Product grid */}
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="flex flex-col gap-3">
                    <Skeleton className="aspect-square w-full" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-8 w-1/2" />
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg mb-4">No products match your filters.</p>
                <button
                  onClick={clearFilters}
                  className="inline-flex items-center gap-2 text-brand-red font-bold text-sm uppercase tracking-wide hover:underline"
                >
                  <X size={14} /> Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map((product) => (
                  <ProductCard key={String(product.id)} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

interface FilterPanelProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
  maxPrice: number;
  onMaxPriceChange: (val: number) => void;
  bestsellersOnly: boolean;
  onBestsellersOnlyChange: (val: boolean) => void;
  activeFilterCount: number;
  onClearFilters: () => void;
}

function FilterPanel({
  categories,
  selectedCategory,
  onCategoryChange,
  maxPrice,
  onMaxPriceChange,
  bestsellersOnly,
  onBestsellersOnlyChange,
  activeFilterCount,
  onClearFilters,
}: FilterPanelProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-black text-brand-dark text-sm uppercase tracking-wider flex items-center gap-2">
          <SlidersHorizontal size={14} />
          Filters
        </h3>
        {activeFilterCount > 0 && (
          <button
            onClick={onClearFilters}
            className="text-xs text-brand-red font-semibold hover:underline flex items-center gap-1"
          >
            <X size={11} /> Clear all
          </button>
        )}
      </div>

      {/* Category */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-widest text-brand-dark mb-3 flex items-center justify-between">
          Category <ChevronDown size={13} />
        </h4>
        <ul className="space-y-1">
          {categories.map((cat) => (
            <li key={cat}>
              <button
                onClick={() => onCategoryChange(cat)}
                className={`w-full text-left text-sm py-1.5 px-2 transition-colors ${
                  selectedCategory === cat
                    ? 'text-brand-red font-bold bg-brand-red/5'
                    : 'text-brand-charcoal hover:text-brand-red hover:bg-brand-grey'
                }`}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Price range */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-widest text-brand-dark mb-3">
          Max Price: €{maxPrice}
        </h4>
        <Slider
          min={10}
          max={200}
          step={5}
          value={[maxPrice]}
          onValueChange={([val]) => onMaxPriceChange(val)}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-2">
          <span>€10</span>
          <span>€200</span>
        </div>
      </div>

      {/* Bestsellers only */}
      <div className="flex items-center gap-2.5">
        <Checkbox
          id="bestsellers-only"
          checked={bestsellersOnly}
          onCheckedChange={(checked) => onBestsellersOnlyChange(!!checked)}
          className="border-brand-grey-mid data-[state=checked]:bg-brand-red data-[state=checked]:border-brand-red"
        />
        <Label htmlFor="bestsellers-only" className="text-sm text-brand-charcoal cursor-pointer font-medium">
          Bestsellers only
        </Label>
      </div>
    </div>
  );
}
