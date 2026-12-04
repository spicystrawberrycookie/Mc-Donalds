import { MenuCategory, MenuItem, PromoCode, SauceOption } from '../types/ordering';

export const HERO_IMAGE_URL = '/src/assets/images/hero_burger_feast_1796409004583.jpg';
export const PHOTO_BURGER_URL = '/src/assets/images/burger_double_stack_1796409004314.jpg';
export const PHOTO_PLANT_BURGER_URL = '/src/assets/images/food_plant_burger_1796409552199.jpg';
export const PHOTO_CHICKEN_URL = '/src/assets/images/chicken_crispy_fillet_1796409004459.jpg';
export const PHOTO_NUGGETS_WRAP_URL = '/src/assets/images/food_nuggets_wrap_1796409552915.jpg';
export const PHOTO_FRIES_URL = '/src/assets/images/fries_golden_sides_1796409005548.jpg';
export const PHOTO_SALAD_JUICE_URL = '/src/assets/images/food_salad_juice_1796409555109.jpg';
export const PHOTO_COLD_DRINKS_URL = '/src/assets/images/food_cold_drinks_1796409552294.jpg';
export const PHOTO_BREAKFAST_URL = '/src/assets/images/breakfast_muffin_combo_1796409005594.jpg';
export const PHOTO_PANCAKES_PIE_URL = '/src/assets/images/food_pancakes_pie_1796409553777.jpg';
export const PHOTO_DESSERT_URL = '/src/assets/images/dessert_sundae_shake_1796409006789.jpg';
export const PHOTO_HAPPY_MEAL_URL = '/src/assets/images/food_happy_meal_1796409553933.jpg';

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
  // BURGERS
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
    id: 'burger-quarter-melt',
    name: 'Quarter Pound Melt with Cheese',
    category: 'Burgers',
    description:
      'Thick seared beef patty topped with double melted cheddar slices, slivered onions, tangy pickles, ketchup, and mustard.',
    price: 5.19,
    calories: 518,
    imageUrl: PHOTO_BURGER_URL,
    removableIngredients: ['Pickles', 'Slivered Onions', 'Double Cheddar', 'Ketchup', 'Mustard'],
    availableSauces: STANDARD_SAUCES,
    mealUpgradePrice: 2.3,
  },
  {
    id: 'burger-smoky-clubhouse',
    name: 'Smoky Bacon & Cheese Clubhouse',
    category: 'Burgers',
    description:
      'Double beef patties, beechwood smoked bacon, cheddar cheese, crispy onions, and smoky peppercorn sauce.',
    price: 6.29,
    calories: 645,
    imageUrl: HERO_IMAGE_URL,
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

  // CHICKEN
  {
    id: 'chicken-crispy-fillet',
    name: 'Crispy Buttermilk Chicken Fillet',
    category: 'Chicken',
    description:
      'Whole chicken breast fillet coated in golden crunchy buttermilk batter with iceberg lettuce and cracked black pepper mayo on a glazed brioche bun.',
    price: 5.29,
    calories: 488,
    imageUrl: PHOTO_CHICKEN_URL,
    removableIngredients: ['Iceberg Lettuce', 'Black Pepper Mayo'],
    availableSauces: STANDARD_SAUCES,
    mealUpgradePrice: 2.3,
    featured: true,
  },
  {
    id: 'chicken-spicy-peri',
    name: 'Spicy Peri Crunch Burger',
    category: 'Chicken',
    description:
      'Crispy spiced chicken fillet layered with fiery peri-peri glaze, cooling mayo, crisp lettuce, and sliced jalapeños.',
    price: 5.49,
    calories: 505,
    imageUrl: PHOTO_CHICKEN_URL,
    removableIngredients: ['Jalapeños', 'Peri Glaze', 'Cooling Mayo', 'Lettuce'],
    availableSauces: STANDARD_SAUCES,
    mealUpgradePrice: 2.3,
    dietaryTag: 'Spicy',
  },
  {
    id: 'chicken-9-dippers',
    name: '9 Golden Chicken Nuggets',
    category: 'Chicken',
    description:
      'Nine tender 100% chicken breast nuggets fried to a crisp golden crunch, served with your choice of dipping sauces.',
    price: 4.99,
    calories: 388,
    imageUrl: PHOTO_NUGGETS_WRAP_URL,
    availableSauces: STANDARD_SAUCES,
    mealUpgradePrice: 2.3,
  },
  {
    id: 'chicken-sweet-chilli-wrap',
    name: 'Sweet Chilli Crispy Chicken Wrap',
    category: 'Chicken',
    description:
      'Crispy chicken strips tucked into a toasted soft flour tortilla with shredded lettuce, cucumber, tomato, and sweet chilli sauce.',
    price: 3.99,
    calories: 440,
    imageUrl: PHOTO_NUGGETS_WRAP_URL,
    removableIngredients: ['Cucumber', 'Tomato', 'Lettuce', 'Sweet Chilli Sauce', 'Cool Mayo'],
    availableSauces: STANDARD_SAUCES,
    mealUpgradePrice: 2.3,
  },

  // FRIES AND SIDES
  {
    id: 'sides-golden-fries',
    name: 'Golden Shoestring Fries',
    category: 'Fries and Sides',
    description:
      'Fluffy on the inside, crisp and golden outside, lightly dusted with fine sea salt.',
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
    name: 'Mozzarella Melt Dippers (4 pcs)',
    category: 'Fries and Sides',
    description:
      'Four sticks of stretched mozzarella cheese coated in crisp herb breadcrumbs, paired with rich tomato dip.',
    price: 2.79,
    calories: 329,
    imageUrl: PHOTO_FRIES_URL,
    availableSauces: STANDARD_SAUCES,
    dietaryTag: 'Vegetarian',
  },
  {
    id: 'sides-hash-brown',
    name: 'Crispy Potato Hash Brown',
    category: 'Fries and Sides',
    description:
      'Shredded seasoned potato fried until irresistibly crisp and golden.',
    price: 1.59,
    calories: 127,
    imageUrl: PHOTO_BREAKFAST_URL,
    availableSauces: STANDARD_SAUCES,
    dietaryTag: 'Vegan',
  },
  {
    id: 'sides-garden-salad',
    name: 'Crisp Side Garden Salad',
    category: 'Fries and Sides',
    description:
      'Fresh baby spinach, cherry tomatoes, sliced cucumber, and red onion.',
    price: 1.89,
    calories: 32,
    imageUrl: PHOTO_SALAD_JUICE_URL,
    removableIngredients: ['Cherry Tomatoes', 'Cucumber', 'Red Onion'],
    availableSauces: STANDARD_SAUCES,
    dietaryTag: 'Vegan',
  },

  // DRINKS
  {
    id: 'drink-classic-cola',
    name: 'Classic Sparkling Cola',
    category: 'Drinks',
    description:
      'Ice-cold fizzy cola served with crisp filtered ice cubes and a fresh lime wedge.',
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
    name: 'Iced Caramel Latte',
    category: 'Drinks',
    description:
      'Freshly pulled espresso poured over chilled milk, ice, whipped cream, and caramel drizzle.',
    price: 2.99,
    calories: 192,
    imageUrl: PHOTO_COLD_DRINKS_URL,
    sizeOptions: [
      { id: 'regular', label: 'Regular', priceDelta: 0 },
      { id: 'large', label: 'Large', priceDelta: 0.5 },
    ],
    removableIngredients: ['Caramel Drizzle', 'Whipped Cream', 'Ice Cubes'],
    dietaryTag: 'Vegetarian',
  },
  {
    id: 'drink-choc-shake',
    name: 'Thick Chocolate Milkshake',
    category: 'Drinks',
    description:
      'Velvety dairy shake blended with rich cocoa and topped with whipped cream.',
    price: 3.19,
    calories: 380,
    imageUrl: PHOTO_DESSERT_URL,
    sizeOptions: [
      { id: 'medium', label: 'Medium', priceDelta: 0 },
      { id: 'large', label: 'Large', priceDelta: 0.5 },
    ],
    removableIngredients: ['Whipped Cream'],
    dietaryTag: 'Vegetarian',
  },
  {
    id: 'drink-apple-juice',
    name: 'Pressed Fresh Apple Juice',
    category: 'Drinks',
    description:
      'Chilled 100% pure pressed apple juice with no added sugar, crisp and refreshing.',
    price: 1.69,
    calories: 105,
    imageUrl: PHOTO_SALAD_JUICE_URL,
    dietaryTag: 'Vegan',
  },

  // DESSERTS
  {
    id: 'dessert-caramel-sundae',
    name: 'Salted Caramel Crunch Sundae',
    category: 'Desserts',
    description:
      'Creamy vanilla soft-serve swirled with glossy salted caramel sauce and crushed chocolate biscuit crumble.',
    price: 2.29,
    calories: 318,
    imageUrl: PHOTO_DESSERT_URL,
    removableIngredients: ['Salted Caramel Sauce', 'Biscuit Crumble', 'Whipped Cream'],
    dietaryTag: 'Vegetarian',
    featured: true,
  },
  {
    id: 'dessert-apple-pie',
    name: 'Warm Cinnamon Apple Pie',
    category: 'Desserts',
    description:
      'Crisp golden pastry pocket filled with spiced diced apples and warm cinnamon glaze.',
    price: 1.69,
    calories: 243,
    imageUrl: PHOTO_PANCAKES_PIE_URL,
    dietaryTag: 'Vegan',
  },
  {
    id: 'dessert-chocolate-swirl',
    name: 'Rich Chocolate Cream Shake & Swirl',
    category: 'Desserts',
    description:
      'Thick chocolate soft-serve treat topped with whipped cream and rich cocoa crumble.',
    price: 2.49,
    calories: 295,
    imageUrl: PHOTO_DESSERT_URL,
    removableIngredients: ['Whipped Cream', 'Cocoa Crumble'],
    dietaryTag: 'Vegetarian',
  },

  // BREAKFAST
  {
    id: 'breakfast-sausage-muffin',
    name: 'Sausage & Egg Muffin',
    category: 'Breakfast',
    description:
      'Seasoned pork sausage patty, freshly folded free-range egg, and melted cheddar inside a toasted English muffin.',
    price: 3.49,
    calories: 430,
    imageUrl: PHOTO_BREAKFAST_URL,
    removableIngredients: ['Cheddar Cheese', 'Folded Egg', 'Butter'],
    availableSauces: STANDARD_SAUCES,
    mealUpgradePrice: 1.6,
    featured: true,
  },
  {
    id: 'breakfast-pancakes-syrup',
    name: 'Fluffy Pancakes & Maple Syrup',
    category: 'Breakfast',
    description:
      'Three warm golden buttermilk pancakes served with whipped butter and sweet maple-flavoured syrup.',
    price: 3.29,
    calories: 477,
    imageUrl: PHOTO_PANCAKES_PIE_URL,
    removableIngredients: ['Whipped Butter', 'Maple Syrup'],
    dietaryTag: 'Vegetarian',
  },
  {
    id: 'breakfast-flat-white',
    name: 'Barista Flat White Coffee',
    category: 'Breakfast',
    description:
      'Double shot of Rainforest Alliance arabica espresso topped with steamed velvety microfoam.',
    price: 2.39,
    calories: 102,
    imageUrl: PHOTO_BREAKFAST_URL,
    sizeOptions: [
      { id: 'regular', label: 'Regular', priceDelta: 0 },
      { id: 'large', label: 'Large', priceDelta: 0.4 },
    ],
    dietaryTag: 'Vegetarian',
  },

  // HAPPY MEALS
  {
    id: 'happy-meal-dippers',
    name: 'Kids 4-Piece Nugget Happy Meal',
    category: 'Happy Meals',
    description:
      'Four crispy chicken breast nuggets, small golden fries, pressed apple juice, and a kids activity pack.',
    price: 3.99,
    calories: 365,
    imageUrl: PHOTO_HAPPY_MEAL_URL,
    availableSauces: STANDARD_SAUCES,
  },
  {
    id: 'happy-meal-cheeseburger',
    name: 'Kids Cheeseburger Happy Meal',
    category: 'Happy Meals',
    description:
      'Classic beef cheeseburger with mild cheddar, small golden fries, chilled apple juice, and a kids box.',
    price: 3.99,
    calories: 412,
    imageUrl: PHOTO_HAPPY_MEAL_URL,
    removableIngredients: ['Pickles', 'Onions', 'Cheddar Cheese', 'Ketchup', 'Mustard'],
    availableSauces: STANDARD_SAUCES,
  },
  {
    id: 'happy-meal-wrap',
    name: 'Kids Crispy Chicken Wrap Meal',
    category: 'Happy Meals',
    description:
      'Mini toasted tortilla with crispy chicken strip and lettuce, paired with small fries and apple juice.',
    price: 3.99,
    calories: 345,
    imageUrl: PHOTO_HAPPY_MEAL_URL,
    removableIngredients: ['Lettuce', 'Mayo'],
    availableSauces: STANDARD_SAUCES,
  },

  // MEAL DEALS
  {
    id: 'deal-double-signature-meal',
    name: 'Double Signature Large Meal',
    category: 'Meal Deals',
    description:
      'Double Signature Stack burger paired with Large Golden Fries and a Large Sparkling Cola — saves £1.99 compared to buying individually.',
    price: 7.99,
    calories: 1067,
    imageUrl: HERO_IMAGE_URL,
    removableIngredients: ['Pickles', 'Red Onion', 'Iceberg Lettuce', 'Cheddar Cheese'],
    availableSauces: STANDARD_SAUCES,
    featured: true,
  },
  {
    id: 'deal-crispy-chicken-feast',
    name: 'Crispy Chicken & Tenders Feast Box',
    category: 'Meal Deals',
    description:
      'Crispy Buttermilk Chicken Fillet burger, 2 extra crispy tenders, Large Golden Fries, 2 dips, and a Large Drink.',
    price: 8.49,
    calories: 1120,
    imageUrl: PHOTO_CHICKEN_URL,
    removableIngredients: ['Iceberg Lettuce', 'Black Pepper Mayo'],
    availableSauces: STANDARD_SAUCES,
  },
  {
    id: 'deal-family-share-bundle',
    name: 'Family Share Bundle (4 Meals)',
    category: 'Meal Deals',
    description:
      '2 Double Signature Stacks, 2 Crispy Chicken Fillets, 4 Medium Golden Fries, 9 Chicken Nuggets to share, and 4 Medium Drinks.',
    price: 21.99,
    calories: 3680,
    imageUrl: HERO_IMAGE_URL,
    availableSauces: STANDARD_SAUCES,
  },
  {
    id: 'deal-breakfast-combo',
    name: 'Morning Muffin, Hash Brown & Coffee',
    category: 'Meal Deals',
    description:
      'Sausage & Egg Muffin, Crispy Hash Brown, and a Barista Flat White Coffee — ready hot from 06:00 to 11:00.',
    price: 4.69,
    calories: 659,
    imageUrl: PHOTO_BREAKFAST_URL,
    removableIngredients: ['Cheddar Cheese', 'Folded Egg'],
    availableSauces: STANDARD_SAUCES,
  },
];
