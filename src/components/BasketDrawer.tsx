import React from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { BasketItem, FulfilmentMethod } from '../types/ordering';
import { FoodVisual } from './FoodVisual';

interface BasketDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: BasketItem[];
  onUpdateQuantity: (basketItemId: string, delta: number) => void;
  onRemoveItem: (basketItemId: string) => void;
  onClearBasket: () => void;
  fulfilment: FulfilmentMethod;
  onChangeFulfilment: (method: FulfilmentMethod) => void;
  subtotal: number;
  deliveryFee: number;
  total: number;
  onProceedToCheckout: () => void;
}

export const BasketDrawer: React.FC<BasketDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearBasket,
  fulfilment,
  onChangeFulfilment,
  subtotal,
  deliveryFee,
  total,
  onProceedToCheckout,
}) => {

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping basket"
    >
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-[#E5E5E5]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E5E5E5] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#DA291C]" />
            <h2 className="font-display text-lg font-extrabold text-[#111111]">
              Your Order Basket
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={onClearBasket}
                className="text-xs font-semibold text-[#525252] hover:text-[#DA291C] transition-colors px-2 py-1"
              >
                Clear all
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close basket"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[#525252] hover:bg-[#F5F5F5] hover:text-[#111111] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Fulfilment Toggle */}
        <div className="px-6 py-3 bg-[#F5F5F5] border-b border-[#E5E5E5]">
          <div className="grid grid-cols-2 gap-1 p-1 bg-white rounded-lg border border-[#E5E5E5]">
            <button
              type="button"
              onClick={() => onChangeFulfilment('delivery')}
              className={`py-1.5 text-xs font-bold rounded-md transition-colors ${
                fulfilment === 'delivery'
                  ? 'bg-[#111111] text-white'
                  : 'text-[#525252] hover:text-[#111111]'
              }`}
            >
              Delivery (£1.99)
            </button>
            <button
              type="button"
              onClick={() => onChangeFulfilment('collection')}
              className={`py-1.5 text-xs font-bold rounded-md transition-colors ${
                fulfilment === 'collection'
                  ? 'bg-[#111111] text-white'
                  : 'text-[#525252] hover:text-[#111111]'
              }`}
            >
              Collection (Free)
            </button>
          </div>
        </div>

        {/* Basket Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-xl bg-[#F5F5F5] flex items-center justify-center mb-4">
                <ShoppingBag className="w-7 h-7 text-[#525252]" />
              </div>
              <h3 className="font-display text-base font-bold text-[#111111] mb-1">
                Your basket is empty
              </h3>
              <p className="text-sm text-[#525252] max-w-xs mb-6">
                Add burgers, crispy chicken, fries, or meal deals from the menu to get started.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-lg bg-[#DA291C] text-white text-sm font-bold hover:bg-[#B71F14] transition-colors"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <>
              {items.map((entry) => {
                const { customisation, menuItem } = entry;
                return (
                  <div
                    key={entry.basketItemId}
                    className="flex gap-3.5 pb-4 border-b border-[#E5E5E5] last:border-b-0"
                  >
                    <div className="w-20 h-16 rounded-lg overflow-hidden bg-[#F5F5F5] border border-[#E5E5E5] shrink-0">
                      <FoodVisual imageUrl={menuItem.imageUrl} alt={menuItem.name} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display text-sm font-bold text-[#111111] leading-snug">
                          {menuItem.name}
                        </h4>
                        <span className="font-mono-nums text-sm font-bold text-[#111111] shrink-0">
                          £{(entry.unitPrice * entry.quantity).toFixed(2)}
                        </span>
                      </div>

                      <div className="mt-1 space-y-0.5 text-xs text-[#525252]">
                        {customisation.sizeLabel && (
                          <p>Size: {customisation.sizeLabel}</p>
                        )}
                        {customisation.makeMeal && (
                          <p className="text-[#111111] font-medium">
                            Meal: {customisation.mealSide} · {customisation.mealDrink}
                          </p>
                        )}
                        {customisation.removedIngredients.length > 0 && (
                          <p className="text-[#DA291C]">
                            No {customisation.removedIngredients.join(', No ')}
                          </p>
                        )}
                        {customisation.selectedSauces.length > 0 && (
                          <p>
                            Sauces: {customisation.selectedSauces.map((s) => s.name).join(', ')}
                          </p>
                        )}
                        {customisation.notes && (
                          <p className="italic">Note: {customisation.notes}</p>
                        )}
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg p-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(entry.basketItemId, -1)}
                            aria-label={`Decrease quantity of ${menuItem.name}`}
                            className="w-7 h-7 rounded-md flex items-center justify-center text-[#111111] hover:bg-white transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center font-mono-nums text-xs font-bold text-[#111111]">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(entry.basketItemId, 1)}
                            aria-label={`Increase quantity of ${menuItem.name}`}
                            className="w-7 h-7 rounded-md flex items-center justify-center text-[#111111] hover:bg-white transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(entry.basketItemId)}
                          aria-label={`Remove ${menuItem.name}`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#525252] hover:text-[#DA291C] transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

            </>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && (
          <div className="px-6 py-4 bg-[#F5F5F5] border-t border-[#E5E5E5] space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#525252]">
                <span>Subtotal</span>
                <span className="font-mono-nums">£{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#525252]">
                <span>
                  {fulfilment === 'delivery' ? 'Delivery Fee' : 'Restaurant Collection'}
                </span>
                <span className="font-mono-nums">
                  {deliveryFee === 0 ? 'Free' : `£${deliveryFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-[#111111] pt-2 border-t border-[#E5E5E5]">
                <span>Total</span>
                <span className="font-mono-nums">£{total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full py-3.5 px-6 rounded-lg bg-[#DA291C] hover:bg-[#B71F14] text-white text-sm font-bold transition-colors flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
