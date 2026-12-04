/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, SlidersHorizontal, Tag } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AccountView } from './components/AccountView';
import { BasketDrawer } from './components/BasketDrawer';
import { CheckoutView } from './components/CheckoutView';
import { CustomiseModal } from './components/CustomiseModal';
import { FoodVisual } from './components/FoodVisual';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { OrderTrackingView } from './components/OrderTrackingView';
import { AboutPage, ContactPage, DealsPage } from './components/SecondaryPages';
import { HERO_IMAGE_URL, MENU_ITEMS, PROMO_CODES } from './data/menuData';
import {
  ActivePage,
  BasketCustomisation,
  BasketItem,
  CustomerAccount,
  FulfilmentMethod,
  MenuCategory,
  MenuItem,
  OrderRecord,
  PaymentMethod,
} from './types/ordering';

const STORAGE_KEYS = {
  BASKET: 'mc_demo_basket_v1',
  ACCOUNT: 'mc_demo_account_v1',
  ORDERS: 'mc_demo_orders_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | 'All'>('All');

  const [basketItems, setBasketItems] = useState<BasketItem[]>(() =>
    readStorage<BasketItem[]>(STORAGE_KEYS.BASKET, [])
  );
  const [basketOpen, setBasketOpen] = useState(false);
  const [customisingItem, setCustomisingItem] = useState<MenuItem | null>(null);

  const [fulfilment, setFulfilment] = useState<FulfilmentMethod>('delivery');
  const [appliedPromoCode, setAppliedPromoCode] = useState<string>('');

  const [account, setAccount] = useState<CustomerAccount | null>(() =>
    readStorage<CustomerAccount | null>(STORAGE_KEYS.ACCOUNT, null)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage<OrderRecord[]>(STORAGE_KEYS.ORDERS, [])
  );
  const [activeTrackingNumber, setActiveTrackingNumber] = useState<string | null>(
    () => {
      const saved = readStorage<OrderRecord[]>(STORAGE_KEYS.ORDERS, []);
      return saved.length > 0 ? saved[0].orderNumber : null;
    }
  );

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.BASKET, JSON.stringify(basketItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [basketItems]);

  useEffect(() => {
    try {
      if (account) {
        window.localStorage.setItem(STORAGE_KEYS.ACCOUNT, JSON.stringify(account));
      } else {
        window.localStorage.removeItem(STORAGE_KEYS.ACCOUNT);
      }
    } catch {
      // Ignore storage errors
    }
  }, [account]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {
      // Ignore storage errors
    }
  }, [orders]);

  useEffect(() => {
    if (activePage !== 'tracking' || !activeTrackingNumber) return;
    const currentOrder = orders.find((o) => o.orderNumber === activeTrackingNumber);
    if (!currentOrder || currentOrder.stageIndex >= 3) return;

    const timer = window.setTimeout(() => {
      setOrders((prev) =>
        prev.map((o) =>
          o.orderNumber === activeTrackingNumber && o.stageIndex < 3
            ? { ...o, stageIndex: o.stageIndex + 1 }
            : o
        )
      );
    }, 8000);

    return () => window.clearTimeout(timer);
  }, [activePage, activeTrackingNumber, orders]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const navigateTo = (page: ActivePage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToMenu = (category?: MenuCategory | 'All') => {
    if (category) setSelectedCategory(category);
    if (activePage !== 'home' && activePage !== 'menu') {
      setActivePage('menu');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById('menu-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const basketCount = useMemo(
    () => basketItems.reduce((sum, item) => sum + item.quantity, 0),
    [basketItems]
  );

  const subtotal = useMemo(
    () =>
      Number(
        basketItems
          .reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
          .toFixed(2)
      ),
    [basketItems]
  );

  const baseDeliveryFee = fulfilment === 'delivery' && basketItems.length > 0 ? 1.99 : 0;

  const { discountAmount, effectiveDeliveryFee } = useMemo(() => {
    if (!appliedPromoCode || subtotal === 0) {
      return { discountAmount: 0, effectiveDeliveryFee: baseDeliveryFee };
    }
    const promo = PROMO_CODES.find((p) => p.code === appliedPromoCode);
    if (!promo || subtotal < promo.minSpend) {
      return { discountAmount: 0, effectiveDeliveryFee: baseDeliveryFee };
    }

    if (promo.type === 'percent') {
      return {
        discountAmount: Number(((subtotal * promo.value) / 100).toFixed(2)),
        effectiveDeliveryFee: baseDeliveryFee,
      };
    }
    if (promo.type === 'fixed') {
      return {
        discountAmount: Math.min(subtotal, promo.value),
        effectiveDeliveryFee: baseDeliveryFee,
      };
    }
    if (promo.type === 'free_delivery') {
      return {
        discountAmount: 0,
        effectiveDeliveryFee: 0,
      };
    }
    return { discountAmount: 0, effectiveDeliveryFee: baseDeliveryFee };
  }, [appliedPromoCode, subtotal, baseDeliveryFee]);

  const total = useMemo(
    () =>
      Number(
        Math.max(0, subtotal - discountAmount + effectiveDeliveryFee).toFixed(2)
      ),
    [subtotal, discountAmount, effectiveDeliveryFee]
  );

  const handleQuickAdd = (item: MenuItem) => {
    const defaultSize = item.sizeOptions
      ? item.sizeOptions.find((s) => s.priceDelta === 0) ?? item.sizeOptions[0]
      : undefined;

    const unitPrice = Number(
      (item.price + (defaultSize?.priceDelta ?? 0)).toFixed(2)
    );

    const defaultCustomisation: BasketCustomisation = {
      sizeLabel: defaultSize?.label,
      sizePriceDelta: defaultSize?.priceDelta ?? 0,
      makeMeal: false,
      mealPriceDelta: 0,
      removedIngredients: [],
      selectedSauces: [],
    };

    addBasketEntry(item, 1, defaultCustomisation, unitPrice);
  };

  const addBasketEntry = (
    menuItem: MenuItem,
    quantity: number,
    customisation: BasketCustomisation,
    unitPrice: number
  ) => {
    const signature = JSON.stringify({
      id: menuItem.id,
      customisation,
    });

    setBasketItems((prev) => {
      const existingIndex = prev.findIndex(
        (b) =>
          JSON.stringify({ id: b.menuItem.id, customisation: b.customisation }) ===
          signature
      );
      if (existingIndex >= 0) {
        return prev.map((entry, idx) =>
          idx === existingIndex
            ? { ...entry, quantity: entry.quantity + quantity }
            : entry
        );
      }
      return [
        ...prev,
        {
          basketItemId: `${menuItem.id}-${Date.now()}-${Math.random()
            .toString(36)
            .slice(2, 6)}`,
          menuItem,
          quantity,
          customisation,
          unitPrice,
        },
      ];
    });

    showToast(`Added ${quantity}× ${menuItem.name} to basket`);
  };

  const handleUpdateQuantity = (basketItemId: string, delta: number) => {
    setBasketItems((prev) =>
      prev
        .map((item) =>
          item.basketItemId === basketItemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (basketItemId: string) => {
    setBasketItems((prev) =>
      prev.filter((item) => item.basketItemId !== basketItemId)
    );
  };

  const handleApplyPromoCode = (rawCode: string): { ok: boolean; message: string } => {
    const normalized = rawCode.trim().toUpperCase();
    const promo = PROMO_CODES.find((p) => p.code === normalized);
    if (!promo) {
      return {
        ok: false,
        message: 'Promo code not recognised. Try SAVE15, FREEDEL, or WELCOME5.',
      };
    }
    if (subtotal < promo.minSpend) {
      return {
        ok: false,
        message: `${promo.code} requires a minimum spend of £${promo.minSpend.toFixed(2)}.`,
      };
    }
    setAppliedPromoCode(promo.code);
    return { ok: true, message: `${promo.code} applied!` };
  };

  const handlePlaceOrder = (details: {
    fulfilment: FulfilmentMethod;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    deliveryAddress?: {
      street: string;
      flat?: string;
      city: string;
      postcode: string;
      instructions?: string;
    };
    collectionStore?: string;
    scheduledTime: string;
    paymentMethod: PaymentMethod;
  }) => {
    const orderNumber = `#MC-${Math.floor(10000 + Math.random() * 89999)}`;
    const newOrder: OrderRecord = {
      orderNumber,
      createdAt: new Date().toISOString(),
      items: [...basketItems],
      subtotal,
      discountCode: appliedPromoCode || undefined,
      discountAmount,
      deliveryFee: effectiveDeliveryFee,
      total,
      fulfilment: details.fulfilment,
      customerName: details.customerName,
      customerEmail: details.customerEmail,
      customerPhone: details.customerPhone,
      deliveryAddress: details.deliveryAddress,
      collectionStore: details.collectionStore,
      scheduledTime: details.scheduledTime,
      estimatedWaitMinutes: details.fulfilment === 'collection' ? 12 : 25,
      paymentMethod: details.paymentMethod,
      stageIndex: 0,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setActiveTrackingNumber(orderNumber);
    setBasketItems([]);
    setAppliedPromoCode('');
    setActivePage('tracking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdvanceOrderStage = (orderNumber: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.orderNumber === orderNumber && o.stageIndex < 3
          ? { ...o, stageIndex: o.stageIndex + 1 }
          : o
      )
    );
  };

  const handleReorder = (order: OrderRecord) => {
    setBasketItems(
      order.items.map((item) => ({
        ...item,
        basketItemId: `${item.menuItem.id}-${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 6)}`,
      }))
    );
    setFulfilment(order.fulfilment);
    setBasketOpen(true);
    showToast(`Loaded items from ${order.orderNumber} into basket`);
  };

  const activeOrder = useMemo(
    () => orders.find((o) => o.orderNumber === activeTrackingNumber) ?? orders[0] ?? null,
    [orders, activeTrackingNumber]
  );

  const featuredDeals = useMemo(
    () => MENU_ITEMS.filter((item) => item.featured).slice(0, 3),
    []
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        basketCount={basketCount}
        onOpenBasket={() => setBasketOpen(true)}
        account={account}
        hasActiveOrder={orders.length > 0}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {activePage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              {/* Storefront Hero Banner */}
              <section className="bg-white border-b border-[#E5E5E5]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                    <div className="lg:col-span-5 flex flex-col justify-center">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#DA291C] mb-3">
                        McDonald&apos;s Online Ordering Demo
                      </p>
                      <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#111111] tracking-tight leading-[1.08] text-balance mb-5">
                        Flame-Seared Burgers &amp; Golden Fries, Made Your Way.
                      </h1>
                      <p className="text-base text-[#525252] leading-relaxed mb-8 max-w-lg">
                        Customise any burger, upgrade to a meal in one tap, apply promo codes like{' '}
                        <span className="font-mono-nums font-bold text-[#111111]">
                          SAVE15
                        </span>
                        , and track your simulated order from kitchen to doorstep.
                      </p>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => scrollToMenu('All')}
                          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#DA291C] hover:bg-[#B71F14] text-white text-sm font-bold transition-colors"
                        >
                          <span>Order Now</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => navigateTo('deals')}
                          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#FFC72C] hover:bg-[#F2B705] text-[#111111] text-sm font-bold transition-colors"
                        >
                          <Tag className="w-4 h-4" />
                          <span>View Deals</span>
                        </button>
                      </div>
                    </div>

                    <div className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-[#F5F5F5] min-h-[280px] sm:min-h-[380px] lg:min-h-[440px]">
                      <img
                        src={HERO_IMAGE_URL}
                        alt="Double stacked sesame cheeseburger with golden fries and sparkling cola"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover lg:absolute lg:inset-0"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent flex items-end p-6 sm:p-8"
                        aria-hidden="false"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 w-full text-white">
                          <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-[#FFC72C] block mb-1">
                              Featured Meal Deal
                            </span>
                            <p className="font-display text-xl sm:text-2xl font-extrabold">
                              Double Signature Large Meal — £7.99
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              const deal = MENU_ITEMS.find(
                                (m) => m.id === 'deal-double-signature-meal'
                              );
                              if (deal) setCustomisingItem(deal);
                            }}
                            className="px-4 py-2.5 rounded-lg bg-[#FFC72C] text-[#111111] hover:bg-[#F2B705] text-xs font-bold transition-colors self-start sm:self-auto shrink-0"
                          >
                            Customise Meal
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 4-Column Highlights Strip */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10 pt-8 border-t border-[#E5E5E5]">
                    {[
                      { label: 'Menu Categories', value: '8 Full Sections' },
                      { label: 'Collection Ready', value: '15–20 Mins' },
                      { label: 'Promo Savings', value: 'Use SAVE15 · 15% Off' },
                      { label: 'Demonstration Mode', value: 'Sample GBP Menu' },
                    ].map((stat) => (
                      <div key={stat.label}>
                        <p className="text-xs text-[#525252] mb-0.5">{stat.label}</p>
                        <p className="font-display text-sm sm:text-base font-extrabold text-[#111111]">
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Featured Favourites & Deals Row */}
              <section className="py-12 bg-[#F5F5F5] border-b border-[#E5E5E5]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#DA291C] mb-1">
                        Customer Favourites
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111]">
                        Most Ordered Today
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateTo('deals')}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#111111] hover:text-[#DA291C] transition-colors self-start sm:self-auto"
                    >
                      <span>See all promo codes &amp; meal deals</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {featuredDeals.map((item) => (
                      <article
                        key={item.id}
                        className="group bg-white rounded-xl border border-[#E5E5E5] border-t-4 border-t-[#FFC72C] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-12px_rgba(17,17,17,0.14)]"
                      >
                        <button
                          type="button"
                          onClick={() => setCustomisingItem(item)}
                          className="aspect-[4/3] bg-[#FAFAFA] border-b border-[#E5E5E5] overflow-hidden text-left"
                        >
                          <FoodVisual imageUrl={item.imageUrl} alt={item.name} />
                        </button>
                        <div className="p-5 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between text-xs text-[#525252] mb-1.5">
                              <span className="uppercase font-bold text-[#DA291C]">
                                {item.category}
                              </span>
                              <span className="font-mono-nums font-medium">
                                {item.calories} kcal
                              </span>
                            </div>
                            <h3 className="font-display text-lg font-extrabold text-[#111111] mb-1.5">
                              {item.name}
                            </h3>
                            <p className="text-sm text-[#525252] line-clamp-2 mb-4">
                              {item.description}
                            </p>
                          </div>
                          <div className="flex items-center justify-between pt-4 border-t border-[#E5E5E5] gap-2">
                            <span className="font-display text-xl font-extrabold text-[#111111] tabular-nums">
                              £{item.price.toFixed(2)}
                            </span>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setCustomisingItem(item)}
                                aria-label={`Customise ${item.name}`}
                                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#D4D4D4] hover:border-[#111111] text-xs font-bold text-[#111111] transition-colors"
                              >
                                <SlidersHorizontal className="w-3.5 h-3.5" />
                                <span>Customise</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleQuickAdd(item)}
                                className="px-4 py-2 rounded-lg bg-[#DA291C] hover:bg-[#B71F14] text-white text-xs font-bold transition-colors"
                              >
                                Add to Order
                              </button>
                            </div>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </section>

              {/* Full Interactive Menu */}
              <MenuSection
                onQuickAdd={handleQuickAdd}
                onOpenCustomise={(item) => setCustomisingItem(item)}
                basketItems={basketItems}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
            </motion.div>
          )}

          {activePage === 'menu' && (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <MenuSection
                onQuickAdd={handleQuickAdd}
                onOpenCustomise={(item) => setCustomisingItem(item)}
                basketItems={basketItems}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
            </motion.div>
          )}

          {activePage === 'deals' && (
            <motion.div
              key="deals"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <DealsPage
                onApplyPromoAndOpenBasket={(code) => {
                  const res = handleApplyPromoCode(code);
                  setBasketOpen(true);
                  if (!res.ok) showToast(res.message);
                }}
                onAddDealItem={handleQuickAdd}
                onBrowseMenu={() => navigateTo('menu')}
              />
            </motion.div>
          )}

          {activePage === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <AboutPage onOrderNow={() => navigateTo('menu')} />
            </motion.div>
          )}

          {activePage === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <ContactPage />
            </motion.div>
          )}

          {activePage === 'checkout' && (
            <motion.div
              key="checkout"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <CheckoutView
                items={basketItems}
                fulfilment={fulfilment}
                onChangeFulfilment={setFulfilment}
                subtotal={subtotal}
                discountCode={appliedPromoCode}
                discountAmount={discountAmount}
                deliveryFee={effectiveDeliveryFee}
                total={total}
                account={account}
                onBackToMenu={() => navigateTo('menu')}
                onPlaceOrder={handlePlaceOrder}
              />
            </motion.div>
          )}

          {activePage === 'tracking' && (
            <motion.div
              key="tracking"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <OrderTrackingView
                order={activeOrder}
                onAdvanceStage={handleAdvanceOrderStage}
                onBackToMenu={() => navigateTo('menu')}
              />
            </motion.div>
          )}

          {activePage === 'account' && (
            <motion.div
              key="account"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <AccountView
                account={account}
                onLogin={(acc) => setAccount(acc)}
                onLogout={() => setAccount(null)}
                orders={orders}
                onTrackOrder={(orderNo) => {
                  setActiveTrackingNumber(orderNo);
                  navigateTo('tracking');
                }}
                onReorder={handleReorder}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-[#111111] text-white border-t border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/15">
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <svg viewBox="0 0 40 34" className="w-7 h-6" aria-hidden="true">
                  <path
                    d="M4 32 C4 10 13 3 17.5 3 C20 3 20 17 20 21 C20 17 20 3 22.5 3 C27 3 36 10 36 32"
                    fill="none"
                    stroke="#FFC72C"
                    strokeWidth="4.8"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="font-display text-lg font-extrabold tracking-tight">
                  McDonald&apos;s
                </span>
              </div>
              <p className="text-xs text-[#D4D4D4] leading-relaxed max-w-md">
                <strong className="text-[#FFC72C]">Independent Demonstration Website:</strong>{' '}
                This McDonald&apos;s-themed storefront is an interactive online ordering demonstration using sample menu data and GBP pricing. It is not an official McDonald&apos;s platform, and no orders are transmitted to real McDonald&apos;s restaurants.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2 text-sm">
              <p className="font-display font-bold text-white mb-2">Explore</p>
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className="block text-[#D4D4D4] hover:text-white transition-colors"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => navigateTo('menu')}
                className="block text-[#D4D4D4] hover:text-white transition-colors"
              >
                Full Menu
              </button>
              <button
                type="button"
                onClick={() => navigateTo('deals')}
                className="block text-[#D4D4D4] hover:text-white transition-colors"
              >
                Deals &amp; Promo Codes
              </button>
              <button
                type="button"
                onClick={() => navigateTo('about')}
                className="block text-[#D4D4D4] hover:text-white transition-colors"
              >
                About Us
              </button>
            </div>

            <div className="md:col-span-4 space-y-2 text-sm">
              <p className="font-display font-bold text-white mb-2">Ordering &amp; Support</p>
              <button
                type="button"
                onClick={() => navigateTo('account')}
                className="block text-[#D4D4D4] hover:text-white transition-colors"
              >
                Customer Account &amp; Sign In
              </button>
              <button
                type="button"
                onClick={() => setBasketOpen(true)}
                className="block text-[#D4D4D4] hover:text-white transition-colors"
              >
                Open Basket ({basketCount})
              </button>
              {orders.length > 0 && (
                <button
                  type="button"
                  onClick={() => navigateTo('tracking')}
                  className="block text-[#D4D4D4] hover:text-white transition-colors"
                >
                  Track Recent Order
                </button>
              )}
              <button
                type="button"
                onClick={() => navigateTo('contact')}
                className="block text-[#D4D4D4] hover:text-white transition-colors"
              >
                Contact &amp; Locations
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A3A3A3]">
            <p>
              © {new Date().getFullYear()} McDonald&apos;s Online Ordering Demo. Independent Demonstration.
            </p>
            <p>Sample Menu · Prices in GBP (£) · Simulated Checkout</p>
          </div>
        </div>
      </footer>

      {customisingItem && (
        <CustomiseModal
          item={customisingItem}
          onClose={() => setCustomisingItem(null)}
          onAddCustomised={addBasketEntry}
        />
      )}

      <BasketDrawer
        isOpen={basketOpen}
        onClose={() => setBasketOpen(false)}
        items={basketItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBasket={() => {
          setBasketItems([]);
          setAppliedPromoCode('');
        }}
        fulfilment={fulfilment}
        onChangeFulfilment={setFulfilment}
        appliedPromoCode={appliedPromoCode}
        onApplyPromoCode={handleApplyPromoCode}
        onRemovePromoCode={() => setAppliedPromoCode('')}
        subtotal={subtotal}
        discountAmount={discountAmount}
        deliveryFee={effectiveDeliveryFee}
        total={total}
        onProceedToCheckout={() => {
          setBasketOpen(false);
          navigateTo('checkout');
        }}
      />

      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.18 }}
            className="fixed bottom-5 right-5 z-50 bg-[#111111] text-white px-4 py-3 rounded-lg shadow-lg border border-white/15 flex items-center gap-3 text-sm font-medium max-w-sm"
            role="status"
            aria-live="polite"
          >
            <CheckCircle2 className="w-4 h-4 text-[#FFC72C] shrink-0" />
            <span className="truncate">{toastMessage}</span>
            <button
              type="button"
              onClick={() => setBasketOpen(true)}
              className="text-xs font-bold text-[#FFC72C] hover:underline shrink-0 ml-1"
            >
              View Basket
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
