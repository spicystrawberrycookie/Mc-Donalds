import React, { useEffect, useState } from 'react';
import { ArrowRight, Tag } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  HERO_IMAGE_URL,
  MENU_ITEMS,
  PHOTO_BACON_BURGER_URL,
  PHOTO_COLD_DRINKS_URL,
  PHOTO_FRIES_URL,
  PHOTO_ICED_LATTE_URL,
} from '../data/menuData';
import { MenuItem } from '../types/ordering';

interface HeroSlide {
  id: string;
  categoryLabel: string;
  headline: string;
  imageUrl: string;
  alt: string;
  menuItemId: string;
  priceText: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-burgers-combo',
    categoryLabel: 'Signature Burgers',
    headline: 'Double Signature Stack',
    imageUrl: HERO_IMAGE_URL,
    alt: 'Double stacked sesame cheeseburger with golden fries and iced cola',
    menuItemId: 'burger-double-signature',
    priceText: '£5.49',
  },
  {
    id: 'slide-fries',
    categoryLabel: 'Crispy Golden Fries',
    headline: 'Golden Shoestring Fries',
    imageUrl: PHOTO_FRIES_URL,
    alt: 'Crispy golden shoestring fries in a red carton with tomato ketchup',
    menuItemId: 'sides-golden-fries',
    priceText: '£2.19',
  },
  {
    id: 'slide-cola',
    categoryLabel: 'Ice-Cold Drinks',
    headline: 'Classic Sparkling Cola',
    imageUrl: PHOTO_COLD_DRINKS_URL,
    alt: 'Chilled glass of sparkling cola over ice cubes with paper straw',
    menuItemId: 'drink-classic-cola',
    priceText: '£1.89',
  },
  {
    id: 'slide-bacon-burger',
    categoryLabel: 'Flame-Seared Burgers',
    headline: 'Smoky Bacon & Cheese Clubhouse',
    imageUrl: PHOTO_BACON_BURGER_URL,
    alt: 'Smoky bacon double cheeseburger on a white plate',
    menuItemId: 'burger-smoky-clubhouse',
    priceText: '£6.29',
  },
  {
    id: 'slide-iced-latte',
    categoryLabel: 'Iced Coffee & Drinks',
    headline: 'Iced Caramel Espresso Latte',
    imageUrl: PHOTO_ICED_LATTE_URL,
    alt: 'Tall iced caramel latte topped with whipped cream and caramel drizzle',
    menuItemId: 'drink-iced-latte',
    priceText: '£2.99',
  },
];

interface HeroSlideshowProps {
  onOrderNow: () => void;
  onViewDeals: () => void;
  onCustomiseItem: (item: MenuItem) => void;
}

export const HeroSlideshow: React.FC<HeroSlideshowProps> = ({
  onOrderNow,
  onViewDeals,
  onCustomiseItem,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 2000);

    return () => window.clearInterval(interval);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];
  const matchedItem = MENU_ITEMS.find((m) => m.id === currentSlide.menuItemId);

  return (
    <div className="relative rounded-2xl overflow-hidden bg-[#111111] min-h-[380px] sm:min-h-[450px] lg:min-h-[520px]">
      <AnimatePresence mode="sync">
        <motion.img
          key={currentSlide.id}
          src={currentSlide.imageUrl}
          alt={currentSlide.alt}
          referrerPolicy="no-referrer"
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full object-cover absolute inset-0"
        />
      </AnimatePresence>

      {/* Dark Contrast Scrim */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15 flex flex-col justify-end p-6 sm:p-10 lg:p-12"
        aria-hidden="false"
      >

        {/* Bottom Welcome Content + Current Featured Slide Card */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 w-full text-white">
          <div className="max-w-xl">
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-balance mb-4">
              Welcome to McDonald&apos;s
            </h1>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOrderNow}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#DA291C] hover:bg-[#B71F14] text-white text-sm font-bold transition-colors"
              >
                <span>Order Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onViewDeals}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#FFC72C] hover:bg-[#F2B705] text-[#111111] text-sm font-bold transition-colors"
              >
                <Tag className="w-4 h-4" />
                <span>View Deals</span>
              </button>
            </div>
          </div>

          {/* Live Synced Slide Showcase Card */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 bg-black/65 backdrop-blur-xs px-5 py-4 rounded-xl border border-white/15 shrink-0 min-w-[280px]">
            <div className="min-w-0 flex-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#FFC72C] block mb-0.5">
                {currentSlide.categoryLabel}
              </span>
              <p className="font-display text-lg font-extrabold truncate">
                {currentSlide.headline} — {currentSlide.priceText}
              </p>
            </div>
            {matchedItem && (
              <button
                type="button"
                onClick={() => onCustomiseItem(matchedItem)}
                className="px-4 py-2.5 rounded-lg bg-white text-[#111111] hover:bg-[#FFC72C] text-xs font-bold transition-colors self-start sm:self-auto shrink-0"
              >
                Customise
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
