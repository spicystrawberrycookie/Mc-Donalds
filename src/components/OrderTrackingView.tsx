import React from 'react';
import {
  Check,
  ChefHat,
  Clock,
  FastForward,
  Info,
  MapPin,
  PackageCheck,
  Receipt,
  Truck,
} from 'lucide-react';
import { OrderRecord } from '../types/ordering';

interface OrderTrackingViewProps {
  order: OrderRecord | null;
  onAdvanceStage: (orderNumber: string) => void;
  onBackToMenu: () => void;
}

export const OrderTrackingView: React.FC<OrderTrackingViewProps> = ({
  order,
  onAdvanceStage,
  onBackToMenu,
}) => {
  if (!order) {
    return (
      <section className="py-16 max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <h1 className="font-display text-3xl font-extrabold text-[#111111] mb-3">
          No Active Order Selected
        </h1>
        <p className="text-[#525252] mb-6">
          Place a sample order from the menu to see live confirmation and stage-by-stage tracking.
        </p>
        <button
          type="button"
          onClick={onBackToMenu}
          className="px-6 py-3 rounded-lg bg-[#DA291C] text-white text-sm font-bold hover:bg-[#B71F14]"
        >
          Browse Menu
        </button>
      </section>
    );
  }

  const stages = [
    {
      label: 'Order received',
      desc: 'Your simulated order has been logged in the demonstration queue.',
      Icon: Receipt,
    },
    {
      label: 'Preparing your food',
      desc: 'Burgers are being seared to order and fries are freshly salted.',
      Icon: ChefHat,
    },
    {
      label:
        order.fulfilment === 'collection'
          ? 'Ready for collection'
          : 'Out for delivery',
      desc:
        order.fulfilment === 'collection'
          ? 'Packed hot and waiting at the demonstration collection counter.'
          : 'Your courier is on the way to your specified postcode.',
      Icon: order.fulfilment === 'collection' ? PackageCheck : Truck,
    },
    {
      label: 'Completed',
      desc: 'Enjoy your meal! Thank you for testing this online ordering demo.',
      Icon: Check,
    },
  ];

  const isCompleted = order.stageIndex >= 3;

  return (
    <section className="py-10 sm:py-14 bg-[#F5F5F5] min-h-[80vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="bg-white rounded-xl border border-[#E5E5E5] border-t-4 border-t-[#DA291C] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E5E5]">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#DA291C] mb-1">
                Demo Order Confirmed
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111]">
                Thank you, {order.customerName.split(' ')[0]}!
              </h1>
              <p className="text-sm text-[#525252] mt-1">
                Order reference{' '}
                <span className="font-mono-nums font-bold text-[#111111]">
                  {order.orderNumber}
                </span>{' '}
                · Placed {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>

            <div className="bg-[#FFC72C] text-[#111111] px-5 py-3 rounded-lg shrink-0">
              <span className="block text-[11px] font-bold uppercase tracking-wide">
                Estimated {order.fulfilment === 'collection' ? 'Collection' : 'Delivery'}
              </span>
              <span className="font-display text-lg font-extrabold flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                <span>{order.scheduledTime}</span>
              </span>
            </div>
          </div>

          <div className="mt-5 flex items-start gap-2.5 text-xs text-[#525252] bg-[#F5F5F5] px-4 py-3 rounded-lg">
            <Info className="w-4 h-4 text-[#DA291C] shrink-0 mt-0.5" />
            <span>
              <strong>Independent Demonstration Notice:</strong> This is a simulated confirmation screen. No real payment was charged and no order was sent to an official McDonald&apos;s restaurant.
            </span>
          </div>

          {/* 4-Stage Order Tracker */}
          <div className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <h2 className="font-display text-lg font-extrabold text-[#111111]">
                Live Order Status
              </h2>
              {!isCompleted && (
                <button
                  type="button"
                  onClick={() => onAdvanceStage(order.orderNumber)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E5E5E5] bg-white hover:border-[#111111] text-xs font-bold text-[#111111] transition-colors"
                >
                  <FastForward className="w-3.5 h-3.5 text-[#DA291C]" />
                  <span>Simulate Next Stage</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              {stages.map((stage, idx) => {
                const Icon = stage.Icon;
                const done = idx <= order.stageIndex;
                const current = idx === order.stageIndex;

                return (
                  <div
                    key={stage.label}
                    className={`p-4 rounded-xl border transition-colors ${
                      current
                        ? 'border-[#DA291C] bg-[#DA291C]/5'
                        : done
                        ? 'border-[#111111] bg-white'
                        : 'border-[#E5E5E5] bg-[#F5F5F5] opacity-65'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                          current
                            ? 'bg-[#DA291C] text-white'
                            : done
                            ? 'bg-[#FFC72C] text-[#111111]'
                            : 'bg-white text-[#525252] border border-[#E5E5E5]'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-mono-nums text-xs font-bold text-[#525252]">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-display text-sm font-bold text-[#111111] mb-1">
                      {stage.label}
                    </h3>
                    <p className="text-xs text-[#525252] leading-relaxed">
                      {stage.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-[#E5E5E5] p-6">
            <h2 className="font-display text-base font-extrabold text-[#111111] mb-4 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#DA291C]" />
              <span>
                {order.fulfilment === 'delivery' ? 'Delivery Details' : 'Collection Restaurant'}
              </span>
            </h2>
            <div className="text-sm text-[#525252] space-y-1.5">
              <p className="font-bold text-[#111111]">{order.customerName}</p>
              <p>{order.customerEmail}</p>
              <p className="font-mono-nums">{order.customerPhone}</p>
              {order.fulfilment === 'delivery' && order.deliveryAddress ? (
                <div className="pt-2 text-[#111111]">
                  <p>
                    {order.deliveryAddress.flat ? `${order.deliveryAddress.flat}, ` : ''}
                    {order.deliveryAddress.street}
                  </p>
                  <p>
                    {order.deliveryAddress.city},{' '}
                    <span className="font-mono-nums">{order.deliveryAddress.postcode}</span>
                  </p>
                  {order.deliveryAddress.instructions && (
                    <p className="text-xs text-[#525252] mt-1">
                      Note: {order.deliveryAddress.instructions}
                    </p>
                  )}
                </div>
              ) : (
                <p className="pt-2 font-medium text-[#111111]">
                  {order.collectionStore}
                </p>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-[#E5E5E5] p-6">
            <h2 className="font-display text-base font-extrabold text-[#111111] mb-4">
              Items Ordered
            </h2>
            <div className="space-y-2.5 text-sm mb-4">
              {order.items.map((item) => (
                <div key={item.basketItemId} className="flex justify-between gap-2">
                  <span className="text-[#111111]">
                    <span className="font-mono-nums font-bold text-[#DA291C] mr-1.5">
                      {item.quantity}×
                    </span>
                    {item.menuItem.name}
                  </span>
                  <span className="font-mono-nums font-bold text-[#111111]">
                    £{(item.unitPrice * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#E5E5E5] space-y-1 text-xs text-[#525252]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono-nums">£{order.subtotal.toFixed(2)}</span>
              </div>
              {order.discountAmount > 0 && (
                <div className="flex justify-between text-[#DA291C] font-bold">
                  <span>Discount ({order.discountCode})</span>
                  <span className="font-mono-nums">-£{order.discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery / Collection</span>
                <span className="font-mono-nums">
                  {order.deliveryFee === 0 ? 'Free' : `£${order.deliveryFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-[#111111] pt-2 border-t border-[#E5E5E5]">
                <span>Total Paid (Demo)</span>
                <span className="font-mono-nums">£{order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={onBackToMenu}
            className="px-6 py-3 rounded-lg bg-[#111111] text-white text-sm font-bold hover:bg-[#262626] transition-colors"
          >
            Order More Food
          </button>
        </div>
      </div>
    </section>
  );
};
