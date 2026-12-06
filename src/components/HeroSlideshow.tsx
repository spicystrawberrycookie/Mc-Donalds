import React, { useEffect, useState } from 'react';
import { ArrowRight, Tag } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  HERO_IMAGE_URL,
  PHOTO_BACON_BURGER_URL,
  PHOTO_COLD_DRINKS_URL,
  PHOTO_FRIES_URL,
  PHOTO_ICED_LATTE_URL,
} from '../data/menuData';

interface HeroSlide {
  id: string;
  headline: string;
  imageUrl: string;
  alt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-burgers-combo',
    headline: 'Double Signature Stack',
    imageUrl: HERO_IMAGE_URL,
    alt: 'Double stacked sesame cheeseburger with golden fries and iced cola',
  },
  {
    id: 'slide-fries',
    headline: 'Golden Shoestring Fries',
    imageUrl: PHOTO_FRIES_URL,
    alt: 'Crispy golden shoestring fries in a red carton with tomato ketchup',
  },
  {
    id: 'slide-cola',
    headline: 'Classic Sparkling Cola',
    imageUrl: PHOTO_COLD_DRINKS_URL,
    alt: 'Chilled glass of sparkling cola over ice cubes with paper straw',
  },
  {
    id: 'slide-bacon-burger',
    headline: 'Smoky Bacon & Cheese Clubhouse',
    imageUrl: PHOTO_BACON_BURGER_URL,
    alt: 'Smoky bacon double cheeseburger on a white plate',
  },
  {
    id: 'slide-iced-latte',
    headline: 'Iced Caramel Espresso Latte',
    imageUrl: PHOTO_ICED_LATTE_URL,
    alt: 'Tall iced caramel latte topped with whipped cream and caramel drizzle',
  },
];

interface HeroSlideshowProps {
  onOrderNow: () => void;
  onViewDeals: () => void;
}

export const HeroSlideshow: React.FC<HeroSlideshowProps> = ({
  onOrderNow,
  onViewDeals,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 2000);

    return () => window.clearInterval(interval);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];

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
        {/* Bottom Welcome Content + Current Item Name */}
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

          <p className="font-display text-lg sm:text-xl font-bold text-white lg:text-right">
            {currentSlide.headline}
          </p>
        </div>
      </div>
    </div>
  );
};
