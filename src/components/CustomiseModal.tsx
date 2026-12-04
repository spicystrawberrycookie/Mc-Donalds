import React, { useMemo, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { MEAL_DRINKS, MEAL_SIDES } from '../data/menuData';
import { BasketCustomisation, MenuItem, SauceOption } from '../types/ordering';
import { FoodVisual } from './FoodVisual';

interface CustomiseModalProps {
  item: MenuItem;
  onClose: () => void;
  onAddCustomised: (
    item: MenuItem,
    quantity: number,
    customisation: BasketCustomisation,
    unitPrice: number
  ) => void;
}

export const CustomiseModal: React.FC<CustomiseModalProps> = ({
  item,
  onClose,
  onAddCustomised,
}) => {
  const defaultSize = item.sizeOptions
    ? item.sizeOptions.find((s) => s.priceDelta === 0) ?? item.sizeOptions[0]
    : undefined;

  const [selectedSizeId, setSelectedSizeId] = useState<string | undefined>(
    defaultSize?.id
  );
  const [makeMeal, setMakeMeal] = useState(false);
  const [mealSide, setMealSide] = useState(MEAL_SIDES[0]);
  const [mealDrink, setMealDrink] = useState(MEAL_DRINKS[0]);
  const [removedIngredients, setRemovedIngredients] = useState<string[]>([]);
  const [selectedSauces, setSelectedSauces] = useState<SauceOption[]>([]);
  const [notes, setNotes] = useState('');
  const [quantity, setQuantity] = useState(1);

  const selectedSize = item.sizeOptions?.find((s) => s.id === selectedSizeId);

  const mealExtrasPrice = useMemo(() => {
    if (!makeMeal) return 0;
    let extra = item.mealUpgradePrice ?? 2.3;
    if (mealSide.includes('+£0.60')) extra += 0.6;
    if (mealSide.includes('+£0.80')) extra += 0.8;
    if (mealDrink.includes('+£0.90')) extra += 0.9;
    if (mealDrink.includes('+£1.10')) extra += 1.1;
    return extra;
  }, [makeMeal, item.mealUpgradePrice, mealSide, mealDrink]);

  const saucesPrice = useMemo(
    () => selectedSauces.reduce((sum, s) => sum + s.price, 0),
    [selectedSauces]
  );

  const unitPrice = useMemo(() => {
    const base = item.price + (selectedSize?.priceDelta ?? 0);
    return Math.max(0.5, Number((base + mealExtrasPrice + saucesPrice).toFixed(2)));
  }, [item.price, selectedSize, mealExtrasPrice, saucesPrice]);

  const totalPrice = Number((unitPrice * quantity).toFixed(2));

  const toggleIngredient = (ing: string) => {
    setRemovedIngredients((prev) =>
      prev.includes(ing) ? prev.filter((x) => x !== ing) : [...prev, ing]
    );
  };

  const toggleSauce = (sauce: SauceOption) => {
    setSelectedSauces((prev) => {
      const exists = prev.some((s) => s.id === sauce.id);
      if (exists) return prev.filter((s) => s.id !== sauce.id);
      return [...prev, sauce];
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddCustomised(
      item,
      quantity,
      {
        sizeLabel: selectedSize?.label,
        sizePriceDelta: selectedSize?.priceDelta ?? 0,
        makeMeal,
        mealSide: makeMeal ? mealSide : undefined,
        mealDrink: makeMeal ? mealDrink : undefined,
        mealPriceDelta: mealExtrasPrice,
        removedIngredients,
        selectedSauces,
        notes: notes.trim() || undefined,
      },
      unitPrice
    );
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customise-modal-title"
    >
      <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-[#E5E5E5]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E5E5]">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-[#DA291C]">
              Customise Item · {item.category}
            </p>
            <h2
              id="customise-modal-title"
              className="font-display text-xl font-extrabold text-[#111111]"
            >
              {item.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close customisation modal"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-[#525252] hover:bg-[#F5F5F5] hover:text-[#111111] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center pb-5 border-b border-[#E5E5E5]">
            <div className="w-full sm:w-36 aspect-[4/3] rounded-lg overflow-hidden shrink-0 bg-[#F5F5F5] border border-[#E5E5E5]">
              <FoodVisual imageUrl={item.imageUrl} alt={item.name} />
            </div>
            <div className="flex-1">
              <p className="text-sm text-[#525252] leading-relaxed mb-2">
                {item.description}
              </p>
              <div className="flex items-center gap-3 text-xs text-[#525252]">
                <span className="font-bold text-[#111111] text-base font-display tabular-nums">
                  Base £{item.price.toFixed(2)}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums font-mono-nums">{item.calories} kcal</span>
              </div>
            </div>
          </div>

          {item.sizeOptions && item.sizeOptions.length > 0 && (
            <div>
              <h3 className="font-display text-sm font-bold text-[#111111] mb-3">
                Choose Size
              </h3>
              <div className="grid grid-cols-3 gap-2.5">
                {item.sizeOptions.map((size) => {
                  const active = selectedSizeId === size.id;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setSelectedSizeId(size.id)}
                      className={`px-3 py-2.5 rounded-lg border text-sm font-semibold transition-colors text-center ${
                        active
                          ? 'border-[#111111] bg-[#111111] text-white'
                          : 'border-[#E5E5E5] bg-white text-[#111111] hover:bg-[#F5F5F5]'
                      }`}
                    >
                      <span>{size.label}</span>
                      {size.priceDelta !== 0 && (
                        <span className="block text-xs font-normal opacity-80 tabular-nums">
                          {size.priceDelta > 0
                            ? `+£${size.priceDelta.toFixed(2)}`
                            : `-£${Math.abs(size.priceDelta).toFixed(2)}`}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {item.mealUpgradePrice && (
            <div className="p-4 rounded-xl bg-[#F5F5F5] border border-[#E5E5E5]">
              <label className="flex items-center justify-between gap-4 cursor-pointer">
                <div>
                  <span className="font-display text-sm font-bold text-[#111111] block">
                    Make it a Medium Meal (+£{item.mealUpgradePrice.toFixed(2)})
                  </span>
                  <span className="text-xs text-[#525252]">
                    Includes your choice of side and cold or hot drink
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={makeMeal}
                  onChange={(e) => setMakeMeal(e.target.checked)}
                  className="w-5 h-5 accent-[#DA291C] rounded cursor-pointer"
                />
              </label>

              {makeMeal && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 pt-4 border-t border-[#E5E5E5]">
                  <div>
                    <label className="block text-xs font-semibold text-[#525252] mb-1.5">
                      Choose Side
                    </label>
                    <select
                      value={mealSide}
                      onChange={(e) => setMealSide(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#E5E5E5] rounded-lg text-[#111111] focus:outline-none focus:border-[#111111]"
                    >
                      {MEAL_SIDES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#525252] mb-1.5">
                      Choose Drink
                    </label>
                    <select
                      value={mealDrink}
                      onChange={(e) => setMealDrink(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#E5E5E5] rounded-lg text-[#111111] focus:outline-none focus:border-[#111111]"
                    >
                      {MEAL_DRINKS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </div>
          )}

          {item.removableIngredients && item.removableIngredients.length > 0 && (
            <div>
              <h3 className="font-display text-sm font-bold text-[#111111] mb-1">
                Customise Ingredients
              </h3>
              <p className="text-xs text-[#525252] mb-3">
                Select any ingredients you would like removed from this item.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {item.removableIngredients.map((ing) => {
                  const isRemoved = removedIngredients.includes(ing);
                  return (
                    <button
                      key={ing}
                      type="button"
                      onClick={() => toggleIngredient(ing)}
                      className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-xs font-semibold transition-colors text-left ${
                        isRemoved
                          ? 'border-[#DA291C] bg-[#DA291C]/10 text-[#DA291C] line-through'
                          : 'border-[#E5E5E5] bg-white text-[#111111] hover:bg-[#F5F5F5]'
                      }`}
                    >
                      <span className="truncate">{ing}</span>
                      <span className="text-[11px] font-bold shrink-0 no-underline">
                        {isRemoved ? 'Removed' : 'Keep'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {item.availableSauces && item.availableSauces.length > 0 && (
            <div>
              <h3 className="font-display text-sm font-bold text-[#111111] mb-1">
                Add Dipping Sauces
              </h3>
              <p className="text-xs text-[#525252] mb-3">
                Select complimentary or premium dips to accompany your order.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {item.availableSauces.map((sauce) => {
                  const isSelected = selectedSauces.some((s) => s.id === sauce.id);
                  return (
                    <button
                      key={sauce.id}
                      type="button"
                      onClick={() => toggleSauce(sauce)}
                      className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg border text-xs font-semibold transition-colors ${
                        isSelected
                          ? 'border-[#111111] bg-[#111111] text-white'
                          : 'border-[#E5E5E5] bg-white text-[#111111] hover:bg-[#F5F5F5]'
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#FFC72C] shrink-0" />}
                        <span className="truncate">{sauce.name}</span>
                      </span>
                      <span className="tabular-nums font-mono-nums shrink-0">
                        {sauce.price === 0 ? 'Free' : `+£${sauce.price.toFixed(2)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div>
            <label
              htmlFor="kitchen-notes"
              className="block font-display text-sm font-bold text-[#111111] mb-1.5"
            >
              Special Preparation Note (Optional)
            </label>
            <input
              id="kitchen-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              maxLength={120}
              placeholder="e.g. Light ice, extra napkins, allergen awareness"
              className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#111111] placeholder:text-[#525252] focus:outline-none focus:bg-white focus:border-[#111111]"
            />
          </div>

          <div className="pt-4 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="flex items-center justify-between sm:justify-start gap-3">
              <span className="text-xs font-bold uppercase tracking-wide text-[#525252]">
                Quantity
              </span>
              <div className="inline-flex items-center bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg p-0.5">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-8 h-8 rounded-md flex items-center justify-center text-[#111111] hover:bg-white transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-9 text-center font-mono-nums font-bold text-sm text-[#111111]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-8 h-8 rounded-md flex items-center justify-center text-[#111111] hover:bg-white transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="px-6 py-3 rounded-lg bg-[#DA291C] hover:bg-[#B71F14] text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 tabular-nums"
            >
              <span>Add to Order</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-nums">£{totalPrice.toFixed(2)}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
