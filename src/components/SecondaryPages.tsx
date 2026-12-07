import React, { useState } from 'react';
import { Clock, Mail, MapPin, Phone, Plus, Send, ShieldCheck, Tag } from 'lucide-react';
import { DEMO_STORES, MENU_ITEMS } from '../data/menuData';
import { MenuItem } from '../types/ordering';
import { FoodVisual } from './FoodVisual';

interface DealsPageProps {
  onAddDealItem: (item: MenuItem) => void;
  onBrowseMenu: () => void;
}

export const DealsPage: React.FC<DealsPageProps> = ({
  onAddDealItem,
  onBrowseMenu,
}) => {
  const mealDeals = MENU_ITEMS.filter(
    (item) => item.category === 'Meal Deals' || item.featured
  );

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111111]">
              Featured Value Bundles &amp; Meal Deals
            </h1>
          </div>
          <button
            type="button"
            onClick={onBrowseMenu}
            className="px-5 py-2.5 rounded-lg bg-[#111111] text-white text-sm font-bold hover:bg-[#262626] transition-colors self-start"
          >
            View Full Menu
          </button>
        </div>

        {/* Meal Deal Bundles */}
        <div>
          <h2 className="font-display text-2xl font-extrabold text-[#111111] mb-6">
            Signature Meal Deals
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mealDeals.map((deal) => (
              <article
                key={deal.id}
                className="group flex flex-col bg-white border border-[#E5E5E5] border-t-4 border-t-[#FFC72C] rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-12px_rgba(17,17,17,0.14)]"
              >
                <div className="aspect-[4/3] bg-[#FAFAFA] border-b border-[#E5E5E5] overflow-hidden">
                  <FoodVisual imageUrl={deal.imageUrl} alt={deal.name} />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <span className="text-xs font-bold text-[#DA291C] uppercase tracking-wide mb-1">
                    Meal Deal · {deal.calories} kcal
                  </span>
                  <h3 className="font-display text-base font-extrabold text-[#111111] mb-1.5">
                    {deal.name}
                  </h3>
                  <p className="text-xs text-[#525252] leading-relaxed mb-4 flex-1">
                    {deal.description}
                  </p>
                  <div className="pt-3 border-t border-[#E5E5E5] flex items-center justify-between">
                    <span className="font-display text-lg font-extrabold text-[#111111] tabular-nums">
                      £{deal.price.toFixed(2)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAddDealItem(deal)}
                      className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#DA291C] hover:bg-[#B71F14] text-white text-xs font-bold transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Deal</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export const AboutPage: React.FC<{ onOrderNow: () => void }> = ({ onOrderNow }) => {
  const highlights = [
    {
      title: '01. Made-to-Order Customisation',
      body: 'Every burger, chicken sandwich, wrap, and breakfast item can be customised.',
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 text-[#111111]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 10a8 8 0 0 1 16 0H4Z" />
          <path d="M3.5 13.5h17" />
          <path d="M4.5 16.5h15a1.5 1.5 0 0 1-1.5 2H6a1.5 1.5 0 0 1-1.5-2Z" />
        </svg>
      ),
    },
    {
      title: '02. Transparent GBP Pricing',
      body: 'All item prices, meal upgrades, premium dips, and delivery fees calculate automatically in Pounds.',
      icon: <Tag className="w-5 h-5 text-[#111111]" strokeWidth={1.9} />,
    },
    {
      title: '03. Privacy-First Demo Checkout',
      body: 'Checkout supports delivery and restaurant collection options.',
      icon: <ShieldCheck className="w-5 h-5 text-[#111111]" strokeWidth={1.9} />,
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111111]">
          About Us
        </h1>

        <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E5E5E5] shadow-[0_4px_16px_-8px_rgba(17,17,17,0.08)] flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6">
          <div className="w-12 h-12 rounded-full bg-[#F5F5F5] border border-[#E5E5E5] flex items-center justify-center shrink-0">
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 text-[#111111]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 21s-7-3.5-7-9.5V5.5l7-2.5 7 2.5v6C19 17.5 12 21 12 21Z" />
              <path d="M12 11.5v4" />
              <path d="M12 8.2h.01" />
            </svg>
          </div>

          <div className="hidden sm:block w-px self-stretch bg-[#D4D4D4]" aria-hidden="true" />

          <div>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#111111] mb-1.5">
              Independent Demonstration Notice
            </h2>
            <p className="text-sm text-[#525252] leading-relaxed">
              This website is an independent UI and software demonstration and is <strong className="font-semibold text-[#111111]">not</strong> an official McDonald&apos;s website, nor is it affiliated with, endorsed by, or connected to McDonald&apos;s Corporation. All menu items, prices, restaurant locations, and order confirmations are sample data for demonstration purposes only.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="p-6 rounded-2xl bg-white border border-[#E5E5E5] shadow-[0_4px_16px_-8px_rgba(17,17,17,0.08)] flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-full bg-[#F5F5F5] border border-[#E5E5E5] flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-base font-extrabold text-[#111111] leading-snug mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#525252] leading-relaxed">{item.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={onOrderNow}
            className="px-6 py-3 rounded-lg bg-[#DA291C] hover:bg-[#B71F14] text-white text-sm font-bold transition-colors"
          >
            Explore the Menu
          </button>
        </div>
      </div>
    </section>
  );
};

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Order Feedback');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section className="py-12 sm:py-16 bg-[#F5F5F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#DA291C] mb-1.5">
            Customer Support &amp; Locations
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111111]">
            Get in Touch
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white rounded-xl border border-[#E5E5E5] p-6 sm:p-8">
            <h2 className="font-display text-xl font-extrabold text-[#111111] mb-2">
              Send a Message
            </h2>
            <p className="text-sm text-[#525252] mb-6">
              Have feedback on this demonstration menu or ordering experience? Drop us a note below.
            </p>

            {submitted ? (
              <div className="p-6 rounded-lg bg-[#F5F5F5] border border-[#E5E5E5] text-center space-y-3">
                <p className="font-display text-lg font-extrabold text-[#111111]">
                  Message Received (Demo)
                </p>
                <p className="text-sm text-[#525252]">
                  Thank you for your feedback. Since this is an independent demo, no external email was dispatched.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2 rounded-lg bg-[#111111] text-white text-xs font-bold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#525252] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Taylor"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111] focus:outline-none focus:bg-white focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#525252] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@example.co.uk"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111] focus:outline-none focus:bg-white focus:border-[#111111]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#525252] mb-1.5">
                    Topic
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111]"
                  >
                    <option>Order Feedback</option>
                    <option>Dietary &amp; Allergen Question</option>
                    <option>Delivery Enquiry</option>
                    <option>General Feedback</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#525252] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help?"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111] focus:outline-none focus:bg-white focus:border-[#111111]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#DA291C] hover:bg-[#B71F14] text-white text-sm font-bold transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Enquiry</span>
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-xl border border-[#E5E5E5] p-6">
              <h2 className="font-display text-lg font-extrabold text-[#111111] mb-4">
                Demo Kitchen Hours
              </h2>
              <div className="space-y-3 text-sm text-[#525252]">
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#DA291C] shrink-0" />
                  <span>Breakfast Menu: 06:00 – 11:00 Daily</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#DA291C] shrink-0" />
                  <span>Main Menu &amp; Delivery: 11:00 – 23:30 Daily</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#DA291C] shrink-0" />
                  <span className="font-mono-nums">Demo Support: 0800 000 0000</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#DA291C] shrink-0" />
                  <span>demo@mcdonalds-showcase.co.uk</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#E5E5E5] p-6">
              <h2 className="font-display text-lg font-extrabold text-[#111111] mb-4">
                Sample UK Collection Locations
              </h2>
              <ul className="space-y-2.5 text-sm text-[#525252]">
                {DEMO_STORES.map((store) => (
                  <li key={store} className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#DA291C] shrink-0 mt-0.5" />
                    <span>{store}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
