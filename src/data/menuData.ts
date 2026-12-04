import { MenuCategory, MenuItem, PromoCode, SauceOption } from '../types/ordering';

export const HERO_IMAGE_URL = '/src/assets/images/hero_burger_feast_1796409004583.jpg';
export const PHOTO_BURGER_URL = '/src/assets/images/burger_double_stack_1796409004314.jpg';
export const PHOTO_BACON_BURGER_URL = '/src/assets/images/burger_bacon_clubhouse_1796411323905.jpg';
export const PHOTO_PLANT_BURGER_URL = '/src/assets/images/food_plant_burger_1796409552199.jpg';
export const PHOTO_CHICKEN_URL = '/src/assets/images/chicken_crispy_fillet_1796409004459.jpg';
export const PHOTO_NUGGETS_WRAP_URL = '/src/assets/images/food_nuggets_wrap_1796409552915.jpg';
export const PHOTO_FRIES_URL = '/src/assets/images/fries_golden_sides_1796409005548.jpg';
export const PHOTO_MOZZARELLA_URL = '/src/assets/images/sides_mozzarella_dippers_1796411324110.jpg';
export const PHOTO_SALAD_JUICE_URL = '/src/assets/images/food_salad_juice_1796409555109.jpg';
export const PHOTO_COLD_DRINKS_URL = '/src/assets/images/food_cold_drinks_1796409552294.jpg';
export const PHOTO_ICED_LATTE_URL = '/src/assets/images/drink_iced_latte_1796411324600.jpg';
export const PHOTO_DESSERT_URL = '/src/assets/images/dessert_sundae_shake_1796409006789.jpg';
export const PHOTO_APPLE_PIE_URL = '/src/assets/images/dessert_apple_pie_1796411325181.jpg';
export const PHOTO_BREAKFAST_URL = '/src/assets/images/breakfast_muffin_combo_1796409005594.jpg';
export const PHOTO_PANCAKES_PIE_URL = '/src/assets/images/food_pancakes_pie_1796409553777.jpg';
export const PHOTO_FLAT_WHITE_URL = '/src/assets/images/breakfast_flat_white_1796411326008.jpg';
export const PHOTO_HAPPY_MEAL_URL = '/src/assets/images/food_happy_meal_1796409553933.jpg';
export const PHOTO_FAMILY_FEAST_URL = '/src/assets/images/deal_family_feast_1796411324611.jpg';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Burgers',
  'Chicken',
  'Fries and Sides',
  'Drinks',
  'Desserts',
  'Breakfast',
  'Happy Meals',
  'Meal Deals',
];

export const STANDARD_SAUCES: SauceOption[] = [
  { id: 'tangy-signature', name: 'Signature Burger Sauce', price: 0 },
  { id: 'smoky-bbq', name: 'Smoky BBQ Dip', price: 0 },
  { id: 'sweet-curry', name: 'Sweet Curry Dip', price: 0 },
  { id: 'tomato-ketchup', name: 'Classic Tomato Ketchup', price: 0 },
  { id: 'garlic-mayo', name: 'Roasted Garlic Mayo', price: 0.35 },
  { id: 'spicy-chilli', name: 'Fiery Peri Chilli Dip', price: 0.35 },
];

export const MEAL_SIDES = [
  'Medium Golden Fries',
  'Large Golden Fries (+£0.60)',
  'Side Garden Salad',
  'Mozzarella Melt Dippers (+£0.80)',
];

export const MEAL_DRINKS = [
  'Classic Sparkling Cola (Medium)',
  'Diet Cola Zero Sugar (Medium)',
  'Fresh Apple Juice',
  'Iced Caramel Latte (+£0.90)',
  'Thick Chocolate Shake (+£1.10)',
];

export const DEMO_STORES = [
  'London Oxford Street — 114 Oxford St, W1D 1LT',
  'London Victoria Station — Terminus Place, SW1V 1JT',
  'Manchester Piccadilly Gardens — 42 Market St, M1 1PW',
  'Birmingham Bullring — Upper Mall East, B5 4BU',
  'Edinburgh Princes Street — 137 Princes St, EH2 4BL',
];

export const TIME_SLOTS = [
  'ASAP (15–20 mins)',
  'In 30 minutes',
  'In 45 minutes',
  '12:30 – 12:45',
  '13:00 – 13:15',
  '18:00 – 18:15',
  '19:00 – 19:15',
];

export const PROMO_CODES: PromoCode[] = [
  {
    code: 'SAVE15',
    title: '15% Off Orders Over £10',
    description: 'Enjoy 15% off your entire basket when you spend £10 or more.',
    type: 'percent',
    value: 15,
    minSpend: 10,
  },
  {
    code: 'FREEDEL',
    title: 'Free Delivery (£1.99 Saved)',
    description: 'Waives the £1.99 delivery fee on any delivery order.',
    type: 'free_delivery',
    value: 1.99,
    minSpend: 5,
  },
  {
    code: 'WELCOME5',
    title: '£5 Off Sharing Orders Over £20',
    description: 'Take £5.00 off family feasts and group orders of £20 or more.',
    type: 'fixed',
    value: 5,
    minSpend: 20,
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // BURGERS (3 unique images)
  {
    id: 'burger-double-signature',
    name: 'Double Signature Stack',
    category: 'Burgers',
    description:
      'Two seared 100% beef patties, melted cheddar, crisp shredded lettuce, red onion, pickles, and signature tangy sauce on a toasted sesame bun.',
    price: 5.49,
    calories: 560,
    imageUrl: PHOTO_BURGER_URL,
    removableIngredients: ['Pickles', 'Red Onion', 'Iceberg Lettuce', 'Cheddar Cheese', 'Signature Sauce'],
    availableSauces: STANDARD_SAUCES,
    mealUpgradePrice: 2.3,
    featured: true,
  },
  {
    id: 'burger-smoky-clubhouse',
    name: 'Smoky Bacon & Cheese Clubhouse',
    category: 'Burgers',
    description:
      'Double beef patties, crispy beechwood smoked bacon, melted cheddar, crispy fried onions, and smoky peppercorn sauce in a glazed brioche bun.',
    price: 6.29,
    calories: 645,
    imageUrl: PHOTO_BACON_BURGER_URL,
    removableIngredients: ['Smoked Bacon', 'Crispy Onions', 'Cheddar Cheese', 'Peppercorn Sauce', 'Lettuce'],
    availableSauces: STANDARD_SAUCES,
    mealUpgradePrice: 2.3,
  },
  {
    id: 'burger-plant-deluxe',
    name: 'Plant Deluxe Garden Burger',
    category: 'Burgers',
    description:
      'Seared plant-based patty made with peas and herbs, vegan cheddar alternative, fresh tomato, lettuce, pickles, and mustard mayo.',
    price: 4.99,
    calories: 429,
    imageUrl: PHOTO_PLANT_BURGER_URL,
    removableIngredients: ['Vegan Cheese', 'Pickles', 'Red Onion', 'Tomato', 'Mustard Mayo'],
    availableSauces: STANDARD_SAUCES,
    mealUpgradePrice: 2.3,
    dietaryTag: 'Vegan',
  },

  // CHICKEN (2 unique images)
  {
    id: 'chicken-crispy-fillet',
    name: 'Crispy Buttermilk Chicken Fillet & Tenders',
    category: 'Chicken',
    description:
      'Whole chicken breast fillet coated in golden crunchy buttermilk batter with iceberg lettuce and cracked black pepper mayo, paired with two crispy tenders.',
    price: 5.79,
    calories: 540,
    imageUrl: PHOTO_CHICKEN_URL,
    removableIngredients: ['Iceberg Lettuce', 'Black Pepper Mayo'],
    availableSauces: STANDARD_SAUCES,
    mealUpgradePrice: 2.3,
    featured: true,
  },
  {
    id: 'chicken-nuggets-wrap',
    name: '9 Chicken Nuggets & Crispy Salad Wrap',
    category: 'Chicken',
    description:
      'Nine tender 100% chicken breast nuggets with smoky BBQ dip alongside a toasted crispy chicken salad tortilla wrap.',
    price: 6.49,
    calories: 620,
    imageUrl: PHOTO_NUGGETS_WRAP_URL,
    removableIngredients: ['Tomato', 'Cucumber', 'Red Onion', 'Lettuce'],
    availableSauces: STANDARD_SAUCES,
    mealUpgradePrice: 2.3,
  },

  // FRIES AND SIDES (3 unique images)
  {
    id: 'sides-golden-fries',
    name: 'Golden Shoestring Fries',
    category: 'Fries and Sides',
    description:
      'Fluffy on the inside, crisp and golden outside, lightly dusted with fine sea salt and served with classic tomato ketchup.',
    price: 2.19,
    calories: 337,
    imageUrl: PHOTO_FRIES_URL,
    sizeOptions: [
      { id: 'small', label: 'Small', priceDelta: -0.5 },
      { id: 'medium', label: 'Medium', priceDelta: 0 },
      { id: 'large', label: 'Large', priceDelta: 0.6 },
    ],
    removableIngredients: ['Sea Salt'],
    availableSauces: STANDARD_SAUCES,
    dietaryTag: 'Vegan',
    featured: true,
  },
  {
    id: 'sides-mozzarella-dippers',
    name: 'Mozzarella Melt Dippers (5 pcs)',
    category: 'Fries and Sides',
    description:
      'Five golden sticks of stretched mozzarella cheese coated in crisp herb breadcrumbs, served with rich tomato salsa dip.',
    price: 2.99,
    calories: 355,
    imageUrl: PHOTO_MOZZARELLA_URL,
    availableSauces: STANDARD_SAUCES,
    dietaryTag: 'Vegetarian',
  },
  {
    id: 'sides-garden-salad',
    name: 'Crisp Garden Salad & Pressed Apple Juice',
    category: 'Fries and Sides',
    description:
      'Fresh baby spinach, cherry tomatoes, sliced cucumber, and red onion paired with a chilled bottle of 100% cold-pressed apple juice.',
    price: 3.19,
    calories: 137,
    imageUrl: PHOTO_SALAD_JUICE_URL,
    removableIngredients: ['Cherry Tomatoes', 'Cucumber', 'Red Onion'],
    availableSauces: STANDARD_SAUCES,
    dietaryTag: 'Vegan',
  },

  // DRINKS (2 unique images)
  {
    id: 'drink-classic-cola',
    name: 'Classic Sparkling Cola',
    category: 'Drinks',
    description:
      'Ice-cold fizzy cola served over filtered crystal ice cubes with a fresh lime wedge.',
    price: 1.89,
    calories: 170,
    imageUrl: PHOTO_COLD_DRINKS_URL,
    sizeOptions: [
      { id: 'small', label: 'Small', priceDelta: -0.3 },
      { id: 'medium', label: 'Medium', priceDelta: 0 },
      { id: 'large', label: 'Large', priceDelta: 0.4 },
    ],
    removableIngredients: ['Ice Cubes', 'Lime Slice'],
    dietaryTag: 'Vegan',
  },
  {
    id: 'drink-iced-latte',
    name: 'Iced Caramel Espresso Latte',
    category: 'Drinks',
    description:
      'Freshly pulled espresso poured over chilled milk, ice cubes, whipped cream, and rich golden caramel drizzle.',
    price: 2.99,
    calories: 192,
    imageUrl: PHOTO_ICED_LATTE_URL,
    sizeOptions: [
      { id: 'regular', label: 'Regular', priceDelta: 0 },
      { id: 'large', label: 'Large', priceDelta: 0.5 },
    ],
    removableIngredients: ['Caramel Drizzle', 'Whipped Cream', 'Ice Cubes'],
    dietaryTag: 'Vegetarian',
  },

  // DESSERTS (2 unique images)
  {
    id: 'dessert-caramel-sundae',
    name: 'Salted Caramel Sundae & Chocolate Shake',
    category: 'Desserts',
    description:
      'Creamy vanilla soft-serve sundae with salted caramel sauce and biscuit crumble alongside a thick whipped-cream chocolate milkshake.',
    price: 4.29,
    calories: 590,
    imageUrl: PHOTO_DESSERT_URL,
    removableIngredients: ['Salted Caramel Sauce', 'Biscuit Crumble', 'Whipped Cream'],
    dietaryTag: 'Vegetarian',
  },
  {
    id: 'dessert-apple-pie',
    name: 'Warm Cinnamon Apple Pie',
    category: 'Desserts',
    description:
      'Crisp golden flaky baked pastry filled with warm spiced diced apples and dusted with cinnamon sugar.',
    price: 1.79,
    calories: 243,
    imageUrl: PHOTO_APPLE_PIE_URL,
    dietaryTag: 'Vegan',
  },

  // BREAKFAST (3 unique images)
  {
    id: 'breakfast-sausage-muffin',
    name: 'Sausage & Egg Muffin Combo',
    category: 'Breakfast',
    description:
      'Seasoned pork sausage patty, folded free-range egg, and melted cheddar in a toasted English muffin with a hash brown and flat white.',
    price: 4.69,
    calories: 659,
    imageUrl: PHOTO_BREAKFAST_URL,
    removableIngredients: ['Cheddar Cheese', 'Folded Egg', 'Butter'],
    availableSauces: STANDARD_SAUCES,
  },
  {
    id: 'breakfast-pancakes-syrup',
    name: 'Fluffy Pancakes & Maple Syrup',
    category: 'Breakfast',
    description:
      'Three warm golden buttermilk pancakes served with melting butter and sweet maple-flavoured syrup.',
    price: 3.49,
    calories: 477,
    imageUrl: PHOTO_PANCAKES_PIE_URL,
    removableIngredients: ['Whipped Butter', 'Maple Syrup'],
    dietaryTag: 'Vegetarian',
  },
  {
    id: 'breakfast-flat-white',
    name: 'Barista Flat White & Crispy Hash Brown',
    category: 'Breakfast',
    description:
      'Double shot of Rainforest Alliance arabica espresso topped with velvety microfoam paired with a crisp golden hash brown.',
    price: 3.29,
    calories: 229,
    imageUrl: PHOTO_FLAT_WHITE_URL,
    sizeOptions: [
      { id: 'regular', label: 'Regular', priceDelta: 0 },
      { id: 'large', label: 'Large', priceDelta: 0.4 },
    ],
    dietaryTag: 'Vegetarian',
  },

  // HAPPY MEALS (1 unique image)
  {
    id: 'happy-meal-cheeseburger',
    name: 'Kids Cheeseburger Happy Meal',
    category: 'Happy Meals',
    description:
      'Classic beef cheeseburger with mild cheddar, small golden fries, chilled pressed apple juice, and a cheerful kids activity box.',
    price: 3.99,
    calories: 412,
    imageUrl: PHOTO_HAPPY_MEAL_URL,
    removableIngredients: ['Pickles', 'Onions', 'Cheddar Cheese', 'Ketchup', 'Mustard'],
    availableSauces: STANDARD_SAUCES,
  },

  // MEAL DEALS (1 unique image)
  {
    id: 'deal-family-share-bundle',
    name: 'Family Share Bundle (4 Meals)',
    category: 'Meal Deals',
    description:
      '2 Double Cheeseburgers, 2 Crispy Chicken Burgers, 4 cartons of Golden Fries, Chicken Nuggets to share, dipping sauces, and 4 Cold Drinks.',
    price: 21.99,
    calories: 3680,
    imageUrl: PHOTO_FAMILY_FEAST_URL,
    availableSauces: STANDARD_SAUCES,
  },
];
