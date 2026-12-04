import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  CreditCard,
  Info,
  MapPin,
  ShieldCheck,
  Store,
  Truck,
} from 'lucide-react';
import { DEMO_STORES, TIME_SLOTS } from '../data/menuData';
import {
  BasketItem,
  CustomerAccount,
  FulfilmentMethod,
  PaymentMethod,
} from '../types/ordering';

interface CheckoutViewProps {
  items: BasketItem[];
  fulfilment: FulfilmentMethod;
  onChangeFulfilment: (m: FulfilmentMethod) => void;
  subtotal: number;
  discountCode: string;
  discountAmount: number;
  deliveryFee: number;
  total: number;
  account: CustomerAccount | null;
  onBackToMenu: () => void;
  onPlaceOrder: (details: {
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
  }) => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  items,
  fulfilment,
  onChangeFulfilment,
  subtotal,
  discountCode,
  discountAmount,
  deliveryFee,
  total,
  account,
  onBackToMenu,
  onPlaceOrder,
}) => {
  const [name, setName] = useState(account?.name ?? '');
  const [email, setEmail] = useState(account?.email ?? '');
  const [phone, setPhone] = useState(account?.phone ?? '');
  const [street, setStreet] = useState(account?.savedAddress.street ?? '');
  const [flat, setFlat] = useState(account?.savedAddress.flat ?? '');
  const [city, setCity] = useState(account?.savedAddress.city ?? 'London');
  const [postcode, setPostcode] = useState(account?.savedAddress.postcode ?? '');
  const [instructions, setInstructions] = useState('');
  const [collectionStore, setCollectionStore] = useState(
    account?.preferredStore ?? DEMO_STORES[0]
  );
  const [scheduledTime, setScheduledTime] = useState(TIME_SLOTS[0]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('demo_card');
  const [reviewedConfirmed, setReviewedConfirmed] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  if (items.length === 0) {
    return (
      <section className="py-16 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <h1 className="font-display text-3xl font-extrabold text-[#111111] mb-3">
          Your Basket is Empty
        </h1>
        <p className="text-[#525252] mb-6">
          Add some food or drinks to your basket before proceeding to checkout.
        </p>
        <button
          type="button"
          onClick={onBackToMenu}
          className="px-6 py-3 rounded-lg bg-[#DA291C] text-white text-sm font-bold hover:bg-[#B71F14] transition-colors"
        >
          Return to Menu
        </button>
      </section>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setErrorMsg('Please enter your full name, email address, and mobile number.');
      return;
    }

    if (fulfilment === 'delivery' && (!street.trim() || !city.trim() || !postcode.trim())) {
      setErrorMsg('Please complete your street address, city, and UK postcode for delivery.');
      return;
    }

    if (!reviewedConfirmed) {
      setErrorMsg('Please confirm you have reviewed your order summary before placing.');
      return;
    }

    onPlaceOrder({
      fulfilment,
      customerName: name.trim(),
      customerEmail: email.trim(),
      customerPhone: phone.trim(),
      deliveryAddress:
        fulfilment === 'delivery'
          ? {
              street: street.trim(),
              flat: flat.trim() || undefined,
              city: city.trim(),
              postcode: postcode.trim().toUpperCase(),
              instructions: instructions.trim() || undefined,
            }
          : undefined,
      collectionStore: fulfilment === 'collection' ? collectionStore : undefined,
      scheduledTime,
      paymentMethod,
    });
  };

  return (
    <section className="py-10 sm:py-14 bg-[#F5F5F5] min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackToMenu}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#525252] hover:text-[#111111] mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Menu</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#DA291C] mb-1">
              Simulated Demo Checkout
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111111]">
              Complete Your Order
            </h1>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#525252] bg-white px-4 py-2.5 rounded-lg border border-[#E5E5E5]">
            <Info className="w-4 h-4 text-[#DA291C] shrink-0" />
            <span>
              Independent demonstration only — no real payments are taken and no real restaurant order is transmitted.
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-xl border border-[#E5E5E5] p-6">
              <h2 className="font-display text-lg font-extrabold text-[#111111] mb-4">
                1. Delivery or Collection
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                <button
                  type="button"
                  onClick={() => onChangeFulfilment('delivery')}
                  className={`flex items-center gap-3 p-4 rounded-lg border text-left transition-colors ${
                    fulfilment === 'delivery'
                      ? 'border-[#111111] bg-[#111111] text-white'
                      : 'border-[#E5E5E5] bg-white text-[#111111] hover:bg-[#F5F5F5]'
                  }`}
                >
                  <Truck className="w-5 h-5 shrink-0" />
                  <div>
                    <span className="font-display text-sm font-bold block">
                      Home Delivery
                    </span>
                    <span className="text-xs opacity-80">
                      Arrives warm · £1.99 fee
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onChangeFulfilment('collection')}
                  className={`flex items-center gap-3 p-4 rounded-lg border text-left transition-colors ${
                    fulfilment === 'collection'
                      ? 'border-[#111111] bg-[#111111] text-white'
                      : 'border-[#E5E5E5] bg-white text-[#111111] hover:bg-[#F5F5F5]'
                  }`}
                >
                  <Store className="w-5 h-5 shrink-0" />
                  <div>
                    <span className="font-display text-sm font-bold block">
                      Restaurant Collection
                    </span>
                    <span className="text-xs opacity-80">
                      Counter or Click &amp; Serve · Free
                    </span>
                  </div>
                </button>
              </div>

              {fulfilment === 'collection' ? (
                <div>
                  <label
                    htmlFor="collection-store"
                    className="block text-xs font-semibold text-[#525252] mb-1.5"
                  >
                    Select Demo Collection Restaurant
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#525252] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="collection-store"
                      value={collectionStore}
                      onChange={(e) => setCollectionStore(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111] focus:outline-none focus:bg-white focus:border-[#111111]"
                    >
                      {DEMO_STORES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="addr-street"
                      className="block text-xs font-semibold text-[#525252] mb-1.5"
                    >
                      Street Address *
                    </label>
                    <input
                      id="addr-street"
                      type="text"
                      required
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      placeholder="e.g. 24 Baker Street"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111] focus:outline-none focus:bg-white focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="addr-flat"
                      className="block text-xs font-semibold text-[#525252] mb-1.5"
                    >
                      Flat / Apartment (Optional)
                    </label>
                    <input
                      id="addr-flat"
                      type="text"
                      value={flat}
                      onChange={(e) => setFlat(e.target.value)}
                      placeholder="e.g. Flat 4B"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111] focus:outline-none focus:bg-white focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="addr-city"
                      className="block text-xs font-semibold text-[#525252] mb-1.5"
                    >
                      Town / City *
                    </label>
                    <input
                      id="addr-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="London"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111] focus:outline-none focus:bg-white focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="addr-postcode"
                      className="block text-xs font-semibold text-[#525252] mb-1.5"
                    >
                      Postcode *
                    </label>
                    <input
                      id="addr-postcode"
                      type="text"
                      required
                      value={postcode}
                      onChange={(e) => setPostcode(e.target.value)}
                      placeholder="e.g. NW1 6XE"
                      className="w-full px-3.5 py-2.5 text-sm font-mono-nums bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111] focus:outline-none focus:bg-white focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="addr-notes"
                      className="block text-xs font-semibold text-[#525252] mb-1.5"
                    >
                      Drop-off Instructions (Optional)
                    </label>
                    <input
                      id="addr-notes"
                      type="text"
                      value={instructions}
                      onChange={(e) => setInstructions(e.target.value)}
                      placeholder="e.g. Ring bell 4"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111] focus:outline-none focus:bg-white focus:border-[#111111]"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl border border-[#E5E5E5] p-6">
              <h2 className="font-display text-lg font-extrabold text-[#111111] mb-4">
                2. Contact Details &amp; Time Slot
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="cust-name"
                    className="block text-xs font-semibold text-[#525252] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="cust-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Taylor"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111] focus:outline-none focus:bg-white focus:border-[#111111]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cust-email"
                    className="block text-xs font-semibold text-[#525252] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="cust-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.co.uk"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111] focus:outline-none focus:bg-white focus:border-[#111111]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cust-phone"
                    className="block text-xs font-semibold text-[#525252] mb-1.5"
                  >
                    UK Mobile Number *
                  </label>
                  <input
                    id="cust-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="07700 900123"
                    className="w-full px-3.5 py-2.5 text-sm font-mono-nums bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111] focus:outline-none focus:bg-white focus:border-[#111111]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="time-slot"
                    className="block text-xs font-semibold text-[#525252] mb-1.5"
                  >
                    Available {fulfilment === 'delivery' ? 'Delivery' : 'Collection'} Time
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-[#525252] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="time-slot"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111] focus:outline-none focus:bg-white focus:border-[#111111]"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#E5E5E5] p-6">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h2 className="font-display text-lg font-extrabold text-[#111111]">
                  3. Payment Method (Simulated)
                </h2>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#111111]">
                  <ShieldCheck className="w-4 h-4 text-[#DA291C]" />
                  <span>No real card stored</span>
                </span>
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    id: 'demo_card' as const,
                    title: 'Simulated Debit / Credit Card',
                    desc: 'Instant demonstration payment approval without entering real card details.',
                  },
                  {
                    id: 'express_demo' as const,
                    title: 'Express Wallet (Demo)',
                    desc: 'Simulated 1-tap wallet confirmation for mobile and desktop.',
                  },
                  {
                    id: 'pay_on_arrival' as const,
                    title:
                      fulfilment === 'collection'
                        ? 'Pay at Restaurant Counter'
                        : 'Cash on Delivery (Demo)',
                    desc: 'Settle your order when picking up or receiving delivery.',
                  },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-start gap-3.5 p-4 rounded-lg border cursor-pointer transition-colors ${
                      paymentMethod === opt.id
                        ? 'border-[#111111] bg-[#F5F5F5]'
                        : 'border-[#E5E5E5] bg-white hover:bg-[#F5F5F5]/60'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment-method"
                      checked={paymentMethod === opt.id}
                      onChange={() => setPaymentMethod(opt.id)}
                      className="mt-1 w-4 h-4 accent-[#DA291C]"
                    />
                    <div className="flex-1">
                      <span className="font-display text-sm font-bold text-[#111111] flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-[#525252]" />
                        <span>{opt.title}</span>
                      </span>
                      <p className="text-xs text-[#525252] mt-0.5">{opt.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Order Review */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-white rounded-xl border border-[#E5E5E5] border-t-4 border-t-[#FFC72C] p-6 space-y-5">
            <h2 className="font-display text-lg font-extrabold text-[#111111] pb-3 border-b border-[#E5E5E5]">
              Order Review ({items.reduce((s, i) => s + i.quantity, 0)} items)
            </h2>

            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {items.map((entry) => (
                <div key={entry.basketItemId} className="flex justify-between gap-3 text-sm">
                  <div className="min-w-0">
                    <p className="font-semibold text-[#111111]">
                      <span className="font-mono-nums font-bold text-[#DA291C] mr-1.5">
                        {entry.quantity}×
                      </span>
                      {entry.menuItem.name}
                    </p>
                    {entry.customisation.makeMeal && (
                      <p className="text-xs text-[#525252]">
                        Meal: {entry.customisation.mealSide}, {entry.customisation.mealDrink}
                      </p>
                    )}
                    {entry.customisation.removedIngredients.length > 0 && (
                      <p className="text-xs text-[#DA291C]">
                        No {entry.customisation.removedIngredients.join(', No ')}
                      </p>
                    )}
                    {entry.customisation.selectedSauces.length > 0 && (
                      <p className="text-xs text-[#525252]">
                        +{entry.customisation.selectedSauces.map((s) => s.name).join(', ')}
                      </p>
                    )}
                  </div>
                  <span className="font-mono-nums font-bold text-[#111111] shrink-0">
                    £{(entry.unitPrice * entry.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E5E5E5] space-y-2 text-sm">
              <div className="flex justify-between text-[#525252]">
                <span>Subtotal</span>
                <span className="font-mono-nums">£{subtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#DA291C] font-bold">
                  <span>Promo ({discountCode})</span>
                  <span className="font-mono-nums">-£{discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#525252]">
                <span>{fulfilment === 'delivery' ? 'Delivery Fee' : 'Collection Fee'}</span>
                <span className="font-mono-nums">
                  {deliveryFee === 0 ? 'Free' : `£${deliveryFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-lg font-extrabold text-[#111111] pt-3 border-t border-[#E5E5E5]">
                <span>Total (GBP)</span>
                <span className="font-mono-nums">£{total.toFixed(2)}</span>
              </div>
            </div>

            <label className="flex items-start gap-2.5 text-xs text-[#525252] cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={reviewedConfirmed}
                onChange={(e) => setReviewedConfirmed(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#DA291C]"
              />
              <span>
                I have reviewed my items and understand this is a simulated demonstration order (not sent to a real McDonald&apos;s kitchen).
              </span>
            </label>

            {errorMsg && (
              <p className="text-xs font-bold text-[#DA291C] bg-[#DA291C]/10 px-3.5 py-2.5 rounded-lg">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-lg bg-[#DA291C] hover:bg-[#B71F14] text-white text-sm font-bold transition-colors flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Confirm &amp; Place Demo Order · £{total.toFixed(2)}</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
