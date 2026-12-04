import React, { useState } from 'react';
import { LogOut, MapPin, Package, RotateCcw, Save, UserCheck } from 'lucide-react';
import { DEMO_STORES } from '../data/menuData';
import { CustomerAccount, OrderRecord } from '../types/ordering';

interface AccountViewProps {
  account: CustomerAccount | null;
  onLogin: (acc: CustomerAccount) => void;
  onLogout: () => void;
  orders: OrderRecord[];
  onTrackOrder: (orderNumber: string) => void;
  onReorder: (order: OrderRecord) => void;
}

export const AccountView: React.FC<AccountViewProps> = ({
  account,
  onLogin,
  onLogout,
  orders,
  onTrackOrder,
  onReorder,
}) => {
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  const [editName, setEditName] = useState(account?.name ?? '');
  const [editPhone, setEditPhone] = useState(account?.phone ?? '');
  const [editStreet, setEditStreet] = useState(account?.savedAddress.street ?? '');
  const [editFlat, setEditFlat] = useState(account?.savedAddress.flat ?? '');
  const [editCity, setEditCity] = useState(account?.savedAddress.city ?? 'London');
  const [editPostcode, setEditPostcode] = useState(account?.savedAddress.postcode ?? '');
  const [editStore, setEditStore] = useState(account?.preferredStore ?? DEMO_STORES[0]);

  const handleDemoSignIn = () => {
    const demoAcc: CustomerAccount = {
      id: 'demo-user-01',
      name: 'Oliver Bennett',
      email: 'oliver.bennett@demo.co.uk',
      phone: '07700 900412',
      savedAddress: {
        street: '221B Baker Street',
        flat: 'Flat 2',
        city: 'London',
        postcode: 'NW1 6XE',
      },
      preferredStore: DEMO_STORES[0],
    };
    setEditName(demoAcc.name);
    setEditPhone(demoAcc.phone);
    setEditStreet(demoAcc.savedAddress.street);
    setEditFlat(demoAcc.savedAddress.flat);
    setEditCity(demoAcc.savedAddress.city);
    setEditPostcode(demoAcc.savedAddress.postcode);
    setEditStore(demoAcc.preferredStore);
    onLogin(demoAcc);
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setStatusMessage('Please fill in your email and password.');
      return;
    }
    const derivedName =
      authTab === 'register' && fullName.trim()
        ? fullName.trim()
        : email.split('@')[0].replace(/[._-]/g, ' ');
    const newAccount: CustomerAccount = {
      id: `user-${Date.now()}`,
      name: derivedName.charAt(0).toUpperCase() + derivedName.slice(1),
      email: email.trim(),
      phone: phone.trim() || '07700 900000',
      savedAddress: {
        street: '14 Oxford Circus',
        flat: '',
        city: 'London',
        postcode: 'W1C 1DE',
      },
      preferredStore: DEMO_STORES[0],
    };
    setEditName(newAccount.name);
    setEditPhone(newAccount.phone);
    setEditStreet(newAccount.savedAddress.street);
    setEditFlat(newAccount.savedAddress.flat);
    setEditCity(newAccount.savedAddress.city);
    setEditPostcode(newAccount.savedAddress.postcode);
    setEditStore(newAccount.preferredStore);
    onLogin(newAccount);
    setStatusMessage('');
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!account) return;
    onLogin({
      ...account,
      name: editName.trim() || account.name,
      phone: editPhone.trim() || account.phone,
      savedAddress: {
        street: editStreet.trim(),
        flat: editFlat.trim(),
        city: editCity.trim(),
        postcode: editPostcode.trim().toUpperCase(),
      },
      preferredStore: editStore,
    });
    setStatusMessage('Profile and saved delivery address updated.');
    window.setTimeout(() => setStatusMessage(''), 3000);
  };

  if (!account) {
    return (
      <section className="py-12 sm:py-16 bg-[#F5F5F5] min-h-[75vh]">
        <div className="max-w-md mx-auto px-4">
          <div className="bg-white rounded-xl border border-[#E5E5E5] border-t-4 border-t-[#DA291C] p-6 sm:p-8 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[#DA291C] mb-1">
              Customer Portal (Demo)
            </p>
            <h1 className="font-display text-2xl font-extrabold text-[#111111] mb-2">
              {authTab === 'login' ? 'Sign In to Your Account' : 'Create Demo Account'}
            </h1>
            <p className="text-xs text-[#525252] mb-6">
              Save your delivery address, view order history, and speed through checkout.
            </p>

            <div className="grid grid-cols-2 gap-1 p-1 bg-[#F5F5F5] rounded-lg border border-[#E5E5E5] mb-6">
              <button
                type="button"
                onClick={() => {
                  setAuthTab('login');
                  setStatusMessage('');
                }}
                className={`py-2 text-xs font-bold rounded-md transition-colors ${
                  authTab === 'login'
                    ? 'bg-[#111111] text-white'
                    : 'text-[#525252] hover:text-[#111111]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthTab('register');
                  setStatusMessage('');
                }}
                className={`py-2 text-xs font-bold rounded-md transition-colors ${
                  authTab === 'register'
                    ? 'bg-[#111111] text-white'
                    : 'text-[#525252] hover:text-[#111111]'
                }`}
              >
                Create Account
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authTab === 'register' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-[#525252] mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Oliver Bennett"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111] focus:outline-none focus:bg-white focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#525252] mb-1.5">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="07700 900123"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111] focus:outline-none focus:bg-white focus:border-[#111111]"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#525252] mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.co.uk"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111] focus:outline-none focus:bg-white focus:border-[#111111]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#525252] mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111] focus:outline-none focus:bg-white focus:border-[#111111]"
                />
              </div>

              {statusMessage && (
                <p className="text-xs font-semibold text-[#DA291C]">{statusMessage}</p>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-[#DA291C] hover:bg-[#B71F14] text-white text-sm font-bold transition-colors"
              >
                {authTab === 'login' ? 'Sign In' : 'Create Demo Account'}
              </button>
            </form>

            <div className="mt-5 pt-5 border-t border-[#E5E5E5]">
              <button
                type="button"
                onClick={handleDemoSignIn}
                className="w-full py-2.5 px-4 rounded-lg bg-[#FFC72C] hover:bg-[#F2B705] text-[#111111] text-xs font-bold transition-colors flex items-center justify-center gap-2"
              >
                <UserCheck className="w-4 h-4" />
                <span>Quick Sign-In as Demo Customer</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 sm:py-14 bg-[#F5F5F5] min-h-[80vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-white rounded-xl border border-[#E5E5E5] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#DA291C]">
              Customer Account
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111]">
              Welcome back, {account.name}
            </h1>
            <p className="text-sm text-[#525252]">{account.email}</p>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#E5E5E5] hover:border-[#111111] text-sm font-bold text-[#111111] transition-colors self-start sm:self-auto"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white rounded-xl border border-[#E5E5E5] p-6">
            <h2 className="font-display text-lg font-extrabold text-[#111111] mb-4 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#DA291C]" />
              <span>Saved Profile &amp; Address</span>
            </h2>
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#525252] mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#525252] mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm font-mono-nums bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#525252] mb-1">
                  Street Address
                </label>
                <input
                  type="text"
                  value={editStreet}
                  onChange={(e) => setEditStreet(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#525252] mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={editCity}
                    onChange={(e) => setEditCity(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#525252] mb-1">
                    Postcode
                  </label>
                  <input
                    type="text"
                    value={editPostcode}
                    onChange={(e) => setEditPostcode(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm font-mono-nums bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#525252] mb-1">
                  Preferred Collection Store
                </label>
                <select
                  value={editStore}
                  onChange={(e) => setEditStore(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111]"
                >
                  {DEMO_STORES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {statusMessage && (
                <p className="text-xs font-bold text-[#111111] bg-[#FFC72C] px-3 py-2 rounded-lg">
                  {statusMessage}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-lg bg-[#111111] hover:bg-[#262626] text-white text-sm font-bold transition-colors inline-flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Preferences</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-white rounded-xl border border-[#E5E5E5] p-6">
            <h2 className="font-display text-lg font-extrabold text-[#111111] mb-4 flex items-center gap-2">
              <Package className="w-4 h-4 text-[#DA291C]" />
              <span>Your Recent Demo Orders ({orders.length})</span>
            </h2>

            {orders.length === 0 ? (
              <div className="py-12 text-center bg-[#F5F5F5] rounded-lg">
                <p className="text-sm font-bold text-[#111111] mb-1">
                  No orders placed yet
                </p>
                <p className="text-xs text-[#525252]">
                  Orders you place in this browser will appear here for easy tracking and 1-click reordering.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((ord) => {
                  const stageLabels = [
                    'Order received',
                    'Preparing your food',
                    ord.fulfilment === 'collection'
                      ? 'Ready for collection'
                      : 'Out for delivery',
                    'Completed',
                  ];
                  return (
                    <div
                      key={ord.orderNumber}
                      className="p-4 rounded-lg border border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#525252] mb-1">
                          <span className="font-mono-nums font-bold text-[#111111]">
                            {ord.orderNumber}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {ord.fulfilment === 'collection' ? 'Collection' : 'Delivery'}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-bold text-[#DA291C]">
                            {stageLabels[ord.stageIndex] ?? 'Completed'}
                          </span>
                        </div>
                        <p className="text-sm font-bold text-[#111111]">
                          {ord.items.map((i) => `${i.quantity}× ${i.menuItem.name}`).join(', ')}
                        </p>
                        <p className="text-xs font-mono-nums font-bold text-[#111111] mt-1">
                          Total: £{ord.total.toFixed(2)}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onTrackOrder(ord.orderNumber)}
                          className="px-3.5 py-2 rounded-lg border border-[#E5E5E5] hover:border-[#111111] text-xs font-bold text-[#111111] transition-colors"
                        >
                          Track Status
                        </button>
                        <button
                          type="button"
                          onClick={() => onReorder(ord)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#DA291C] hover:bg-[#B71F14] text-white text-xs font-bold transition-colors"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Reorder</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
