import React, { useMemo, useState } from 'react';
import { Plus, Search, SlidersHorizontal, X } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import { BasketItem, MenuCategory, MenuItem } from '../types/ordering';
import { FoodVisual } from './FoodVisual';

interface MenuSectionProps {
  onQuickAdd: (item: MenuItem) => void;
  onOpenCustomise: (item: MenuItem) => void;
  basketItems: BasketItem[];
  selectedCategory: MenuCategory | 'All';
  onSelectCategory: (cat: MenuCategory | 'All') => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  onQuickAdd,
  onOpenCustomise,
  basketItems,
  selectedCategory,
  onSelectCategory,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState<'All' | 'Vegan' | 'Vegetarian' | 'Spicy'>('All');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesDiet =
        dietaryFilter === 'All' || item.dietaryTag === dietaryFilter;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesDiet && matchesSearch;
    });
  }, [selectedCategory, dietaryFilter, searchQuery]);

  const getItemQuantityInBasket = (menuItemId: string) =>
    basketItems
      .filter((b) => b.menuItem.id === menuItemId)
      .reduce((acc, b) => acc + b.quantity, 0);

  const handleQuickAdd = (item: MenuItem) => {
    onQuickAdd(item);
    setRecentlyAddedId(item.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === item.id ? null : curr));
    }, 900);
  };

  return (
    <section id="menu-section" className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase text-[#DA291C] mb-1.5">
              Full Sample Menu · Prices in GBP
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight text-balance">
              Explore the Menu
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-80">
              <Search className="w-4 h-4 text-[#525252] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search burgers, fries, coffee..."
                aria-label="Search menu items"
                className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111] placeholder:text-[#525252] focus:outline-none focus:bg-white focus:border-[#111111] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#525252] hover:text-[#111111]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1 bg-[#F5F5F5] p-1 rounded-lg border border-[#E5E5E5] shrink-0">
              {(['All', 'Vegan', 'Vegetarian', 'Spicy'] as const).map((diet) => (
                <button
                  key={diet}
                  type="button"
                  onClick={() => setDietaryFilter(diet)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    dietaryFilter === diet
                      ? 'bg-[#111111] text-white'
                      : 'text-[#525252] hover:text-[#111111]'
                  }`}
                >
                  {diet}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Clean Editorial Category Tabs */}
        <div
          className="flex items-center gap-1 overflow-x-auto no-scrollbar border-b border-[#E5E5E5] mb-8"
          role="tablist"
          aria-label="Menu categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            onClick={() => onSelectCategory('All')}
            className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === 'All'
                ? 'border-[#DA291C] text-[#DA291C]'
                : 'border-transparent text-[#525252] hover:text-[#111111]'
            }`}
          >
            All Categories
          </button>
          {MENU_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(category)}
                className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[#DA291C] text-[#DA291C]'
                    : 'border-transparent text-[#525252] hover:text-[#111111]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Results Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center bg-[#F5F5F5] rounded-xl border border-[#E5E5E5]">
            <p className="font-display text-lg font-bold text-[#111111] mb-2">
              No menu items matched &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-sm text-[#525252] mb-5">
              Try clearing your search or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setDietaryFilter('All');
                onSelectCategory('All');
              }}
              className="px-5 py-2.5 rounded-lg bg-[#111111] text-white text-sm font-semibold hover:bg-[#262626] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {filteredItems.map((item) => {
              const inBasketQty = getItemQuantityInBasket(item.id);
              const isJustAdded = recentlyAddedId === item.id;

              return (
                <article
                  key={item.id}
                  className={`group flex flex-col bg-white border rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-12px_rgba(17,17,17,0.14)] ${
                    item.featured
                      ? 'border-[#E5E5E5] border-t-4 border-t-[#FFC72C]'
                      : 'border-[#E5E5E5] hover:border-[#111111]'
                  }`}
                >
                  {/* 4:3 Studio Food Photography */}
                  <button
                    type="button"
                    onClick={() => onOpenCustomise(item)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAFAFA] text-left border-b border-[#E5E5E5] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#DA291C]"
                    aria-label={`Customise ${item.name}`}
                  >
                    <FoodVisual imageUrl={item.imageUrl} alt={item.name} />
                  </button>

                  {/* Card Content */}
                  <div className="flex flex-col flex-1 p-5">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#525252] mb-2">
                      <span className="font-bold uppercase tracking-wide text-[#DA291C]">
                        {item.category}
                        {item.dietaryTag ? ` · ${item.dietaryTag}` : ''}
                      </span>
                      <span className="tabular-nums font-mono-nums font-medium">
                        {item.calories} kcal
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-extrabold text-[#111111] mb-1.5 leading-snug">
                      {item.name}
                    </h3>

                    <p className="text-sm text-[#525252] leading-relaxed mb-5 line-clamp-2 flex-1">
                      {item.description}
                    </p>

                    {/* Bold McDonald's Card Footer */}
                    <div className="pt-4 border-t border-[#E5E5E5] flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <span className="font-display text-xl font-extrabold text-[#111111] tabular-nums">
                          £{item.price.toFixed(2)}
                        </span>
                        {inBasketQty > 0 && (
                          <span className="block text-xs font-bold text-[#DA291C] tabular-nums">
                            {inBasketQty} in basket
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onOpenCustomise(item)}
                          aria-label={`Customise ${item.name}`}
                          className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#D4D4D4] text-[#111111] hover:border-[#111111] hover:bg-[#F5F5F5] text-xs font-bold transition-colors whitespace-nowrap"
                        >
                          <SlidersHorizontal className="w-3.5 h-3.5" />
                          <span>Customise</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleQuickAdd(item)}
                          className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                            isJustAdded
                              ? 'bg-[#FFC72C] text-[#111111]'
                              : 'bg-[#DA291C] hover:bg-[#B71F14] text-white'
                          }`}
                        >
                          <Plus className="w-3.5 h-3.5 shrink-0" />
                          <span>{isJustAdded ? 'Added' : 'Add to Order'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
