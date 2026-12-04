export type MenuCategory =
  | 'Burgers'
  | 'Chicken'
  | 'Fries and Sides'
  | 'Drinks'
  | 'Desserts'
  | 'Breakfast'
  | 'Happy Meals'
  | 'Meal Deals';

export interface SauceOption {
  id: string;
  name: string;
  price: number;
}

export interface SizeOption {
  id: string;
  label: string;
  priceDelta: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number; // GBP
  calories: number;
  imageUrl: string;
  removableIngredients?: string[];
  availableSauces?: SauceOption[];
  sizeOptions?: SizeOption[];
  mealUpgradePrice?: number;
  dietaryTag?: string;
  featured?: boolean;
}

export interface BasketCustomisation {
  sizeLabel?: string;
  sizePriceDelta: number;
  makeMeal: boolean;
  mealSide?: string;
  mealDrink?: string;
  mealPriceDelta: number;
  removedIngredients: string[];
  selectedSauces: SauceOption[];
  notes?: string;
}

export interface BasketItem {
  basketItemId: string;
  menuItem: MenuItem;
  quantity: number;
  customisation: BasketCustomisation;
  unitPrice: number;
}

export interface PromoCode {
  code: string;
  title: string;
  description: string;
  type: 'percent' | 'fixed' | 'free_delivery';
  value: number;
  minSpend: number;
}

export type FulfilmentMethod = 'delivery' | 'collection';

export type PaymentMethod = 'demo_card' | 'express_demo' | 'pay_on_arrival';

export type OrderStage =
  | 'Order received'
  | 'Preparing your food'
  | 'Ready for collection'
  | 'Out for delivery'
  | 'Completed';

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  items: BasketItem[];
  subtotal: number;
  discountCode?: string;
  discountAmount: number;
  deliveryFee: number;
  total: number;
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
  estimatedWaitMinutes: number;
  paymentMethod: PaymentMethod;
  stageIndex: number; // 0..3
}

export interface CustomerAccount {
  id: string;
  name: string;
  email: string;
  phone: string;
  savedAddress: {
    street: string;
    flat: string;
    city: string;
    postcode: string;
  };
  preferredStore: string;
}

export type ActivePage =
  | 'home'
  | 'menu'
  | 'deals'
  | 'about'
  | 'contact'
  | 'checkout'
  | 'tracking'
  | 'account';
