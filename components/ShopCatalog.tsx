"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { PRODUCTS, ProductCategory, ProductGender } from "@/data/products";
import { ProductGrid } from "@/components/ProductGrid";
import { formatINR } from "@/lib/utils";

interface ShopCatalogProps {
  title: string;
  subtitle: string;
  eyebrow?: string;
  fixedCategory?: ProductCategory;
  fixedGender?: ProductGender;
  bannerBg?: string;
}

type SortOption = "featured" | "newest" | "price-asc" | "price-desc" | "bestselling";

const CATEGORIES: ProductCategory[] = ["Women", "Men", "Shoes", "Accessories"];
const GENDERS: ProductGender[] = ["Women", "Men", "Unisex"];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "One Size"];
const COLOR_FILTERS = [
  { label: "Black", hex: "#111111" },
  { label: "Ivory", hex: "#F8F2E7" },
  { label: "Taupe", hex: "#D8B56A" },
  { label: "Charcoal", hex: "#25221E" },
  { label: "Bronze", hex: "#B8893D" },
  { label: "White", hex: "#FFFFFF" },
];

interface FilterPanelProps {
  fixedCategory?: ProductCategory;
  fixedGender?: ProductGender;
  selectedCategories: ProductCategory[];
  setSelectedCategories: (next: ProductCategory[]) => void;
  selectedGenders: ProductGender[];
  setSelectedGenders: (next: ProductGender[]) => void;
  selectedSizes: string[];
  setSelectedSizes: (next: string[]) => void;
  selectedColors: string[];
  setSelectedColors: (next: string[]) => void;
  maxPrice: number;
  setMaxPrice: (val: number) => void;
  onlyNew: boolean;
  setOnlyNew: (val: boolean) => void;
  onlyInStock: boolean;
  setOnlyInStock: (val: boolean) => void;
  activeFilterCount: number;
  resetFilters: () => void;
}

function toggleItem<T>(list: T[], item: T, setter: (next: T[]) => void) {
  setter(list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
}

function FilterPanel({
  fixedCategory,
  fixedGender,
  selectedCategories,
  setSelectedCategories,
  selectedGenders,
  setSelectedGenders,
  selectedSizes,
  setSelectedSizes,
  selectedColors,
  setSelectedColors,
  maxPrice,
  setMaxPrice,
  onlyNew,
  setOnlyNew,
  onlyInStock,
  setOnlyInStock,
  activeFilterCount,
  resetFilters,
}: FilterPanelProps) {
  return (
    <div className="space-y-8">
      {!fixedCategory && (
        <div>
          <h3 className="text-[11px] tracking-[0.26em] uppercase text-[#B8893D] mb-3.5">
            CATEGORY
          </h3>
          <div className="space-y-2.5">
            {CATEGORIES.map((cat) => (
              <label key={cat} className="flex items-center gap-3 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat)}
                  onChange={() =>
                    toggleItem(selectedCategories, cat, setSelectedCategories)
                  }
                  className="h-4 w-4 accent-[#111111]"
                />
                <span>{cat}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {!fixedGender && (
        <div>
          <h3 className="text-[11px] tracking-[0.26em] uppercase text-[#B8893D] mb-3.5">
            GENDER
          </h3>
          <div className="space-y-2.5">
            {GENDERS.map((g) => (
              <label key={g} className="flex items-center gap-3 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedGenders.includes(g)}
                  onChange={() => toggleItem(selectedGenders, g, setSelectedGenders)}
                  className="h-4 w-4 accent-[#111111]"
                />
                <span>{g}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[11px] tracking-[0.26em] uppercase text-[#B8893D]">
            MAX PRICE
          </h3>
          <span className="text-xs font-medium">{formatINR(maxPrice)}</span>
        </div>
        <input
          type="range"
          min={3000}
          max={18000}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Maximum price"
          className="w-full accent-[#B8893D]"
        />
        <div className="mt-1.5 flex justify-between text-[10px] tracking-[0.16em] text-[#25221E]">
          <span>₹3,000</span>
          <span>₹18,000</span>
        </div>
      </div>

      <div>
        <h3 className="text-[11px] tracking-[0.26em] uppercase text-[#B8893D] mb-3.5">
          COLOR PALETTE
        </h3>
        <div className="flex flex-wrap gap-2.5">
          {COLOR_FILTERS.map((c) => {
            const active = selectedColors.includes(c.label);
            return (
              <button
                key={c.label}
                type="button"
                onClick={() => toggleItem(selectedColors, c.label, setSelectedColors)}
                className={`inline-flex items-center gap-2 border px-2.5 py-1.5 text-[11px] tracking-[0.12em] uppercase transition-colors ${
                  active
                    ? "border-[#111111] bg-[#111111] text-[#F8F2E7]"
                    : "border-[#111111]/15 bg-[#FFFFFF]/70 hover:border-[#111111]"
                }`}
              >
                <span
                  className="h-3 w-3 rounded-full border border-[#111111]/25"
                  style={{ backgroundColor: c.hex }}
                />
                <span>{c.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="text-[11px] tracking-[0.26em] uppercase text-[#B8893D] mb-3.5">
          SIZE
        </h3>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((size) => {
            const active = selectedSizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                onClick={() => toggleItem(selectedSizes, size, setSelectedSizes)}
                className={`px-2.5 py-1.5 text-[11px] tracking-[0.12em] uppercase border transition-colors ${
                  active
                    ? "border-[#111111] bg-[#111111] text-[#F8F2E7]"
                    : "border-[#111111]/15 bg-[#FFFFFF]/70 hover:border-[#111111]"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="text-[11px] tracking-[0.26em] uppercase text-[#B8893D] mb-3.5">
          AVAILABILITY
        </h3>
        <div className="space-y-2.5">
          <label className="flex items-center gap-3 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={onlyNew}
              onChange={(e) => setOnlyNew(e.target.checked)}
              className="h-4 w-4 accent-[#111111]"
            />
            <span>New Arrivals Only</span>
          </label>
          <label className="flex items-center gap-3 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={onlyInStock}
              onChange={(e) => setOnlyInStock(e.target.checked)}
              className="h-4 w-4 accent-[#111111]"
            />
            <span>Ready to Ship (In Stock)</span>
          </label>
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full border border-[#111111]/30 py-3 text-[11px] tracking-[0.22em] uppercase hover:bg-[#111111] hover:text-[#F8F2E7] transition-colors"
        >
          CLEAR ALL FILTERS ({activeFilterCount})
        </button>
      )}
    </div>
  );
}

function ShopCatalogInner({
  title,
  subtitle,
  eyebrow = "MT BREND ARCHIVE",
  fixedCategory,
  fixedGender,
  bannerBg = "bg-[#111111] text-[#F8F2E7]",
  initialFilter,
}: ShopCatalogProps & { initialFilter: string | null }) {
  const [selectedCategories, setSelectedCategories] = useState<ProductCategory[]>(
    fixedCategory ? [fixedCategory] : []
  );
  const [selectedGenders, setSelectedGenders] = useState<ProductGender[]>(
    fixedGender ? [fixedGender] : []
  );
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(18000);
  const [onlyNew, setOnlyNew] = useState<boolean>(initialFilter === "new");
  const [onlyInStock, setOnlyInStock] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortOption>(
    initialFilter === "new" ? "newest" : "featured"
  );
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const resetFilters = () => {
    setSelectedCategories(fixedCategory ? [fixedCategory] : []);
    setSelectedGenders(fixedGender ? [fixedGender] : []);
    setSelectedSizes([]);
    setSelectedColors([]);
    setMaxPrice(18000);
    setOnlyNew(false);
    setOnlyInStock(false);
    setSortBy("featured");
  };

  const filteredProducts = useMemo(() => {
    const base = PRODUCTS.filter((product) => {
      if (fixedCategory && product.category !== fixedCategory) return false;
      if (fixedGender && product.gender !== fixedGender && product.gender !== "Unisex") {
        return false;
      }
      if (
        !fixedCategory &&
        selectedCategories.length > 0 &&
        !selectedCategories.includes(product.category)
      ) {
        return false;
      }
      if (
        !fixedGender &&
        selectedGenders.length > 0 &&
        !selectedGenders.includes(product.gender)
      ) {
        return false;
      }
      if (
        selectedSizes.length > 0 &&
        !selectedSizes.some((s) => product.sizes.includes(s))
      ) {
        return false;
      }
      if (
        selectedColors.length > 0 &&
        !selectedColors.some((cLabel) =>
          product.colors.some((pc) =>
            pc.name.toLowerCase().includes(cLabel.toLowerCase())
          )
        )
      ) {
        return false;
      }
      if (product.price > maxPrice) return false;
      if (onlyNew && !product.newArrival) return false;
      if (onlyInStock && !product.inStock) return false;
      return true;
    });

    const sorted = [...base];
    switch (sortBy) {
      case "newest":
        sorted.sort((a, b) => Number(b.newArrival) - Number(a.newArrival));
        break;
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "bestselling":
        sorted.sort((a, b) => Number(b.bestseller) - Number(a.bestseller) || b.reviews - a.reviews);
        break;
      case "featured":
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }
    return sorted;
  }, [
    fixedCategory,
    fixedGender,
    selectedCategories,
    selectedGenders,
    selectedSizes,
    selectedColors,
    maxPrice,
    onlyNew,
    onlyInStock,
    sortBy,
  ]);

  const activeFilterCount =
    (!fixedCategory ? selectedCategories.length : 0) +
    (!fixedGender ? selectedGenders.length : 0) +
    selectedSizes.length +
    selectedColors.length +
    (maxPrice < 18000 ? 1 : 0) +
    (onlyNew ? 1 : 0) +
    (onlyInStock ? 1 : 0);

  const filterPanelProps: FilterPanelProps = {
    fixedCategory,
    fixedGender,
    selectedCategories,
    setSelectedCategories,
    selectedGenders,
    setSelectedGenders,
    selectedSizes,
    setSelectedSizes,
    selectedColors,
    setSelectedColors,
    maxPrice,
    setMaxPrice,
    onlyNew,
    setOnlyNew,
    onlyInStock,
    setOnlyInStock,
    activeFilterCount,
    resetFilters,
  };

  return (
    <div className="pt-28 sm:pt-32">
      <section className={`${bannerBg} py-16 sm:py-24 border-b border-[#111111]/12`}>
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <p className="text-[11px] tracking-[0.34em] uppercase text-[#B8893D]">
            {eyebrow}
          </p>
          <h1 className="mt-4 font-display text-4xl sm:text-6xl font-light tracking-[0.06em] uppercase">
            {title}
          </h1>
          <p className="mt-4 max-w-xl text-sm sm:text-base opacity-80 leading-relaxed font-light">
            {subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#111111]/12 pb-5 mb-10">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 border border-[#111111]/25 px-4 py-2.5 text-[11px] tracking-[0.2em] uppercase"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>FILTERS {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}</span>
            </button>
            <p className="text-xs tracking-[0.2em] uppercase text-[#25221E]">
              SHOWING <span className="text-[#111111] font-medium">{filteredProducts.length}</span>{" "}
              {filteredProducts.length === 1 ? "PIECE" : "PIECES"}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <label
              htmlFor="catalog-sort"
              className="text-[11px] tracking-[0.2em] uppercase text-[#25221E]"
            >
              SORT:
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="border border-[#111111]/20 bg-[#FFFFFF] px-3.5 py-2 text-xs tracking-[0.12em] uppercase focus:border-[#B8893D] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price Low → High</option>
              <option value="price-desc">Price High → Low</option>
              <option value="bestselling">Best Selling</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <aside className="hidden lg:block lg:col-span-3 border-r border-[#111111]/10 pr-8">
            <FilterPanel {...filterPanelProps} />
          </aside>

          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="border border-[#111111]/12 bg-[#FFFFFF]/60 py-20 px-6 text-center">
                <p className="font-serif text-2xl font-light uppercase">
                  No pieces match these filters
                </p>
                <p className="mt-2 text-sm text-[#25221E]">
                  Adjust your price ceiling or clear selected attributes to view the full collection.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 bg-[#111111] px-7 py-3 text-[11px] tracking-[0.22em] uppercase text-[#F8F2E7] hover:bg-[#B8893D] transition-colors"
                >
                  RESET FILTERS
                </button>
              </div>
            ) : (
              <ProductGrid products={filteredProducts} columns={3} />
            )}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 z-[75] bg-[#111111]/55 lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed left-0 top-0 bottom-0 z-[80] w-full max-w-sm bg-[#F8F2E7] p-6 overflow-y-auto lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Filter products"
            >
              <div className="flex items-center justify-between border-b border-[#111111]/12 pb-4 mb-6">
                <span className="font-serif text-xl tracking-[0.14em] uppercase">
                  FILTERS
                </span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="p-1.5"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <FilterPanel {...filterPanelProps} />

              <div className="mt-8 pt-4 border-t border-[#111111]/12">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="w-full bg-[#111111] py-3.5 text-xs tracking-[0.22em] uppercase text-[#F8F2E7]"
                >
                  VIEW {filteredProducts.length} RESULTS
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ShopCatalog(props: ShopCatalogProps) {
  const searchParams = useSearchParams();
  const initialFilter = searchParams.get("filter");

  return (
    <ShopCatalogInner
      key={initialFilter ?? "all"}
      {...props}
      initialFilter={initialFilter}
    />
  );
}
