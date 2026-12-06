import React, { useState } from 'react';
import { Menu, ShoppingBag, User, X } from 'lucide-react';
import { ActivePage, CustomerAccount } from '../types/ordering';

interface NavbarProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
  basketCount: number;
  onOpenBasket: () => void;
  account: CustomerAccount | null;
  hasActiveOrder: boolean;
}

const NAV_LINKS: { id: ActivePage; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'deals', label: 'Deals' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  basketCount,
  onOpenBasket,
  account,
  hasActiveOrder,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: ActivePage) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DA291C] rounded-md"
        >
          <svg
            viewBox="0 0 40 35"
            className="w-8 h-7 shrink-0"
            aria-hidden="true"
          >
            <path
              d="M 2.5 33 C 2.5 14, 6.5 2.5, 12 2.5 C 15.5 2.5, 18.5 8.5, 20 14.5 C 21.5 8.5, 24.5 2.5, 28 2.5 C 33.5 2.5, 37.5 14, 37.5 33 L 34 33 C 34 16.5, 31.2 6.2, 28 6.2 C 25.0 6.2, 22.4 13.5, 22.1 24.5 L 17.9 24.5 C 17.6 13.5, 15.0 6.2, 12 6.2 C 8.8 6.2, 6 16.5, 6 33 Z"
              fill="#FFC72C"
            />
          </svg>
          <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#111111]">
            McDonald&apos;s
          </span>
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#525252]"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNav(link.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DA291C] ${
                  isActive
                    ? 'text-[#111111] font-bold'
                    : 'hover:text-[#111111]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-[3px] bg-[#DA291C]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action Area */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {hasActiveOrder && (
            <button
              type="button"
              onClick={() => handleNav('tracking')}
              className={`hidden sm:inline-flex items-center px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                activePage === 'tracking'
                  ? 'border-[#111111] bg-[#111111] text-white'
                  : 'border-[#E5E5E5] text-[#111111] hover:border-[#111111]'
              }`}
            >
              Track Order
            </button>
          )}

          <button
            type="button"
            onClick={() => handleNav('account')}
            aria-label={account ? `Account: ${account.name}` : 'Sign in to customer account'}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              activePage === 'account'
                ? 'bg-[#F5F5F5] text-[#111111]'
                : 'text-[#525252] hover:text-[#111111] hover:bg-[#F5F5F5]'
            }`}
          >
            <User className="w-4 h-4 shrink-0" />
            <span className="hidden lg:inline max-w-[100px] truncate">
              {account ? account.name.split(' ')[0] : 'Sign In'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenBasket}
            aria-label={`Open shopping basket with ${basketCount} items`}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#FFC72C] hover:bg-[#F2B705] text-[#111111] text-sm font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4 text-[#111111] shrink-0" />
            <span className="tabular-nums font-mono-nums text-xs">
              {basketCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleNav('menu')}
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-[#DA291C] hover:bg-[#B71F14] text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0"
          >
            Order Now
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#111111] hover:bg-[#F5F5F5]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E5E5E5] bg-white px-4 py-3 space-y-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNav(link.id)}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activePage === link.id
                  ? 'bg-[#F5F5F5] text-[#DA291C] font-bold'
                  : 'text-[#111111] hover:bg-[#F5F5F5]'
              }`}
            >
              {link.label}
            </button>
          ))}
          {hasActiveOrder && (
            <button
              type="button"
              onClick={() => handleNav('tracking')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-[#111111] hover:bg-[#F5F5F5]"
            >
              Track Active Order
            </button>
          )}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleNav('menu')}
              className="w-full py-2.5 rounded-lg bg-[#DA291C] text-white text-sm font-bold"
            >
              Order Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
