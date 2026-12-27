export type PageId = 'home' | 'about' | 'menu' | 'contact' | 'admin';

export type MenuCategory =
  | 'Breakfast'
  | 'Lunch'
  | 'Coffee & Hot Drinks'
  | 'Cold Beverages'
  | 'Desserts'
  | 'Snacks & Light Meals';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  pricePlaceholder: string;
  note?: 'Popular' | 'House Favorite' | 'Seasonal';
  image: string;
  imageAlt: string;
}

export interface CafeHour {
  days: string;
  hours: string;
}

export interface Testimonial {
  id: string;
  author: string;
  context: string;
  quote: string;
}

export const CAFE_IMAGES = {
  heroInterior: '/src/assets/images/hero_cafe_interior_1798374064335.jpg',
  coffeeLatte: '/src/assets/images/coffee_latte_pour_1798374064576.jpg',
  breakfastPlate: '/src/assets/images/breakfast_brunch_plate_1798374065373.jpg',
  lunchFlatbread: '/src/assets/images/lunch_artisan_bowl_1798374065801.jpg',
  coldIced: '/src/assets/images/cold_iced_coffee_1798374066363.jpg',
  dessertCheesecake: '/src/assets/images/bakery_dessert_slice_1798374066233.jpg',
} as const;

export const IMAGE_PRESETS = [
  { label: 'Café Interior', url: CAFE_IMAGES.heroInterior },
  { label: 'Latte Pour', url: CAFE_IMAGES.coffeeLatte },
  { label: 'Breakfast Plate', url: CAFE_IMAGES.breakfastPlate },
  { label: 'Lunch Flatbread', url: CAFE_IMAGES.lunchFlatbread },
  { label: 'Iced Coffee & Matcha', url: CAFE_IMAGES.coldIced },
  { label: 'Cheesecake & Pastry', url: CAFE_IMAGES.dessertCheesecake },
];

/**
 * Editable Café Configuration
 * Replace every bracketed placeholder with your real café details before publishing.
 */
export const CAFE_INFO = {
  name: 'Hearth & Bean Café',
  tagline: 'Good Coffee. Great Food. Beautiful Moments.',
  shortDescription:
    'A welcoming neighbourhood café serving freshly brewed coffee, seasonal kitchen favourites, and a little warmth in every visit. Come for the coffee, enjoy the food, and stay for the moments.',
  phone: '[+1 (000) 000-0000]',
  phoneHref: 'tel:+10000000000',
  email: 'hello@yourcafe-domain.com',
  whatsappNumber: '00000000000', // Replace with country code + number (digits only)
  whatsappDisplay: '[+1 (000) 000-0000]',
  addressLine1: '[Street Number & Street Name]',
  addressLine2: '[Neighborhood, City, Postal Code]',
  country: '[Country]',
  mapsUrl: 'https://maps.google.com/?q=Your+Cafe+Address',
  mapsEmbedUrl: '',
  domain: 'https://yourcafe-domain.com',
  // Set this to your live form backend (e.g. Formspree or /api/contact) when ready.
  // While empty, the Contact form validates inputs and prepares an email draft instead of faking a submission.
  contactFormEndpoint: '',
  hours: [
    { days: 'Monday – Friday', hours: '07:30 AM – 07:00 PM' },
    { days: 'Saturday', hours: '08:30 AM – 08:00 PM' },
    { days: 'Sunday', hours: '08:30 AM – 06:00 PM' },
  ] as CafeHour[],
  socials: [
    { label: 'Instagram', handle: '@yourcafe', href: 'https://instagram.com/' },
    { label: 'Facebook', handle: 'Your Café Page', href: 'https://facebook.com/' },
    { label: 'TikTok', handle: '@yourcafe', href: 'https://tiktok.com/' },
  ],
};

export const PAGE_SEO: Record<
  PageId,
  { path: string; label: string; title: string; description: string }
> = {
  home: {
    path: '/',
    label: 'Home',
    title: 'Hearth & Bean Café – Good Coffee, Fresh Food & Warm Moments',
    description:
      'Visit Hearth & Bean Café for specialty coffee, freshly baked pastries, wholesome breakfast and lunch, and a calm neighborhood atmosphere.',
  },
  about: {
    path: '/about',
    label: 'About Us',
    title: 'About Us – Our Story & Craft | Hearth & Bean Café',
    description:
      'Discover how Hearth & Bean Café started, our mission and values, how we source fresh local ingredients, and our commitment to every guest.',
  },
  menu: {
    path: '/menu',
    label: 'Our Menu',
    title: 'Our Menu – Breakfast, Lunch, Coffee & Desserts | Hearth & Bean Café',
    description:
      'Explore our digital café menu featuring breakfast plates, lunch flatbreads, espresso and hot drinks, cold beverages, desserts, and light meals.',
  },
  contact: {
    path: '/contact',
    label: 'Contact',
    title: 'Contact & Visit Us – Hours, Location & Inquiries | Hearth & Bean Café',
    description:
      'Find opening hours, directions, WhatsApp contact options, and our inquiry form to get in touch with Hearth & Bean Café.',
  },
  admin: {
    path: '/admin',
    label: 'Admin',
    title: 'Admin Editor | Hearth & Bean Café',
    description:
      'Manage café business details, menu items, page copy, gallery items, and customer reviews.',
  },
};

export const MENU_CATEGORIES: MenuCategory[] = [
  'Breakfast',
  'Lunch',
  'Coffee & Hot Drinks',
  'Cold Beverages',
  'Desserts',
  'Snacks & Light Meals',
];

export const MENU_ITEMS: MenuItem[] = [
  // Breakfast
  {
    id: 'avocado-sourdough',
    name: 'Garden Avocado Sourdough',
    category: 'Breakfast',
    description:
      'Smashed ripe avocado on toasted country sourdough with a softly poached egg, fresh herbs, and cracked black pepper.',
    pricePlaceholder: '$XX.XX',
    note: 'Popular',
    image: CAFE_IMAGES.breakfastPlate,
    imageAlt: 'Toasted sourdough topped with smashed avocado and poached egg on a stoneware plate',
  },
  {
    id: 'warm-butter-croissant',
    name: 'Flaky Butter Croissant Plate',
    category: 'Breakfast',
    description:
      'Slow-laminated pastry baked golden each morning, served warm with cultured butter and seasonal fruit preserve.',
    pricePlaceholder: '$XX.XX',
    image: CAFE_IMAGES.breakfastPlate,
    imageAlt: 'Golden flaky butter croissant served beside breakfast coffee on linen',
  },
  {
    id: 'honey-oat-bowl',
    name: 'Toasted Oat & Yogurt Bowl',
    category: 'Breakfast',
    description:
      'Thick strained yogurt layered with house-baked oat granola, orchard berries, toasted almonds, and raw wildflower honey.',
    pricePlaceholder: '$XX.XX',
    note: 'House Favorite',
    image: CAFE_IMAGES.dessertCheesecake,
    imageAlt: 'Morning café plate on soft linen table in natural daylight',
  },
  {
    id: 'morning-egg-brioche',
    name: 'Herbed Egg Brioche Roll',
    category: 'Breakfast',
    description:
      'Soft-scrambled pasture eggs, aged cheddar, caramelized shallots, and chive cream on a lightly toasted brioche bun.',
    pricePlaceholder: '$XX.XX',
    image: CAFE_IMAGES.breakfastPlate,
    imageAlt: 'Freshly prepared café breakfast served with herbs and ceramic cup',
  },

  // Lunch
  {
    id: 'herb-chicken-flatbread',
    name: 'Herb Chicken & Roasted Veg Flatbread',
    category: 'Lunch',
    description:
      'Hand-stretched sourdough flatbread topped with roasted seasonal roots, grilled herb chicken, melted mozzarella, and garden greens.',
    pricePlaceholder: '$XX.XX',
    note: 'Popular',
    image: CAFE_IMAGES.lunchFlatbread,
    imageAlt: 'Grilled herb chicken and roasted vegetable sourdough flatbread with side salad',
  },
  {
    id: 'market-greens-salad',
    name: 'Lemon Herb Market Salad',
    category: 'Lunch',
    description:
      'Crisp seasonal leaves, shaved cucumber, heirloom radish, cherry tomatoes, and fresh dill dressed in bright lemon olive oil.',
    pricePlaceholder: '$XX.XX',
    image: CAFE_IMAGES.lunchFlatbread,
    imageAlt: 'Fresh market greens salad served on matte stoneware in a sunlit café',
  },
  {
    id: 'tomato-basil-toastie',
    name: 'Heirloom Tomato & Pesto Melt',
    category: 'Lunch',
    description:
      'Toasted farmhouse loaf layered with basil walnut pesto, roasted tomatoes, fresh basil leaves, and warm provolone.',
    pricePlaceholder: '$XX.XX',
    note: 'House Favorite',
    image: CAFE_IMAGES.lunchFlatbread,
    imageAlt: 'Warm café lunch plate with sourdough bread and seasonal vegetables',
  },
  {
    id: 'roasted-harvest-soup',
    name: 'Daily Seasonal Soup & Sourdough',
    category: 'Lunch',
    description:
      'Slow-simmered small-batch soup rotating with the market harvest, served with thick toasted sourdough and herb butter.',
    pricePlaceholder: '$XX.XX',
    note: 'Seasonal',
    image: CAFE_IMAGES.lunchFlatbread,
    imageAlt: 'Wholesome midday café meal on a warm wooden dining table',
  },

  // Coffee & Hot Drinks
  {
    id: 'signature-flat-white',
    name: 'Signature Latte / Flat White',
    category: 'Coffee & Hot Drinks',
    description:
      'Double shot of our smooth house espresso balanced with silky microfoamed whole or oat milk.',
    pricePlaceholder: '$XX.XX',
    note: 'Popular',
    image: CAFE_IMAGES.coffeeLatte,
    imageAlt: 'Barista pouring silky steamed milk into a speckled ceramic mug of espresso',
  },
  {
    id: 'single-origin-pourover',
    name: 'Single-Origin Pour Over',
    category: 'Coffee & Hot Drinks',
    description:
      'Hand-poured filter coffee showcasing clean seasonal tasting notes of toasted hazelnut, cocoa, and soft stone fruit.',
    pricePlaceholder: '$XX.XX',
    note: 'House Favorite',
    image: CAFE_IMAGES.coffeeLatte,
    imageAlt: 'Specialty coffee poured fresh at the wooden espresso bar',
  },
  {
    id: 'cardamom-honey-cappuccino',
    name: 'Spiced Honey Cappuccino',
    category: 'Coffee & Hot Drinks',
    description:
      'Rich espresso sweetened lightly with local blossom honey and a fragrant dusting of freshly ground green cardamom.',
    pricePlaceholder: '$XX.XX',
    image: CAFE_IMAGES.coffeeLatte,
    imageAlt: 'Warm cappuccino with velvety foam and delicate latte art',
  },
  {
    id: 'loose-leaf-chai',
    name: 'House Brewed Masala Chai',
    category: 'Coffee & Hot Drinks',
    description:
      'Assam black tea simmered gently with crushed ginger, cinnamon bark, cardamom pods, and velvety steamed milk.',
    pricePlaceholder: '$XX.XX',
    image: CAFE_IMAGES.coffeeLatte,
    imageAlt: 'Comforting hot beverage prepared in handmade ceramic tableware',
  },

  // Cold Beverages
  {
    id: 'iced-oat-latte',
    name: 'Layered Iced Oat Latte',
    category: 'Cold Beverages',
    description:
      'Chilled creamy oat milk poured over clear ice and topped with a velvety double shot of freshly pulled espresso.',
    pricePlaceholder: '$XX.XX',
    note: 'Popular',
    image: CAFE_IMAGES.coldIced,
    imageAlt: 'Layered iced oat latte in a fluted glass beside iced matcha',
  },
  {
    id: 'iced-ceremonial-matcha',
    name: 'Iced Ceremonial Matcha',
    category: 'Cold Beverages',
    description:
      'Shade-grown Japanese green tea whisked to order until silky, poured cold over milk and ice for a gentle clean lift.',
    pricePlaceholder: '$XX.XX',
    note: 'Popular',
    image: CAFE_IMAGES.coldIced,
    imageAlt: 'Vibrant green iced ceremonial matcha latte in a tall fluted glass',
  },
  {
    id: 'slow-steep-cold-brew',
    name: '16-Hour Cold Brew',
    category: 'Cold Beverages',
    description:
      'Slow-steeped overnight for natural chocolate sweetness, low acidity, and a crisp refreshing finish over ice.',
    pricePlaceholder: '$XX.XX',
    image: CAFE_IMAGES.coldIced,
    imageAlt: 'Refreshing cold coffee served over ice on a travertine table',
  },
  {
    id: 'citrus-mint-spritz',
    name: 'Sparkling Citrus & Mint Tonic',
    category: 'Cold Beverages',
    description:
      'Bright squeezed orange and lemon balanced with sparkling mineral water, garden mint leaves, and a hint of rosemary.',
    pricePlaceholder: '$XX.XX',
    note: 'Seasonal',
    image: CAFE_IMAGES.coldIced,
    imageAlt: 'Bright chilled café refresher photographed in dappled sunlight',
  },

  // Desserts
  {
    id: 'fig-burnt-cheesecake',
    name: 'Caramelized Burnt Cheesecake',
    category: 'Desserts',
    description:
      'Velvety baked cheesecake with a deeply caramelized crust, finished with fresh figs, flaky sea salt, and a sprig of thyme.',
    pricePlaceholder: '$XX.XX',
    note: 'Popular',
    image: CAFE_IMAGES.dessertCheesecake,
    imageAlt: 'Slice of caramelized burnt cheesecake topped with fresh figs on a cream ceramic plate',
  },
  {
    id: 'cardamom-morning-bun',
    name: 'Twisted Cardamom Bun',
    category: 'Desserts',
    description:
      'Crisp laminated pastry swirled with browned butter, brown sugar, and freshly cracked Swedish cardamom.',
    pricePlaceholder: '$XX.XX',
    note: 'House Favorite',
    image: CAFE_IMAGES.dessertCheesecake,
    imageAlt: 'Flaky cardamom pastry swirl served beside dessert plate and brass fork',
  },
  {
    id: 'dark-cocoa-torte',
    name: 'Warm Dark Chocolate Torte',
    category: 'Desserts',
    description:
      'Rich flourless 70% dark chocolate slice paired with lightly whipped unsweetened cream and crushed roasted hazelnuts.',
    pricePlaceholder: '$XX.XX',
    image: CAFE_IMAGES.dessertCheesecake,
    imageAlt: 'Handcrafted café dessert plated on warm stoneware',
  },
  {
    id: 'lemon-thyme-loaf',
    name: 'Lemon Olive Oil Loaf Slice',
    category: 'Desserts',
    description:
      'Tender crumb cake brushed with bright lemon syrup and subtle garden thyme, ideal alongside afternoon filter coffee.',
    pricePlaceholder: '$XX.XX',
    image: CAFE_IMAGES.dessertCheesecake,
    imageAlt: 'Artisan bakery cake served on soft beige linen in morning sun',
  },

  // Snacks & Light Meals
  {
    id: 'warm-sourdough-board',
    name: 'Whipped Butter & Sourdough Board',
    category: 'Snacks & Light Meals',
    description:
      'Thick slices of warm hearth-baked sourdough with cultured sea-salt butter, olive oil, and flaky herbs for sharing.',
    pricePlaceholder: '$XX.XX',
    image: CAFE_IMAGES.breakfastPlate,
    imageAlt: 'Sliced artisan sourdough bread served on natural ceramic tableware',
  },
  {
    id: 'herbed-olive-plate',
    name: 'Marinated Olives & Almonds',
    category: 'Snacks & Light Meals',
    description:
      'Warm Castelvetrano and Kalamata olives tossed with citrus peel, rosemary, and lightly salted roasted almonds.',
    pricePlaceholder: '$XX.XX',
    image: CAFE_IMAGES.lunchFlatbread,
    imageAlt: 'Light café sharing plate set on warm oak dining table',
  },
  {
    id: 'savory-rosemary-scone',
    name: 'Cheddar & Rosemary Scone',
    category: 'Snacks & Light Meals',
    description:
      'Tender savory buttermilk scone baked with sharp cheddar and garden rosemary, served warm with herb cream cheese.',
    pricePlaceholder: '$XX.XX',
    image: CAFE_IMAGES.dessertCheesecake,
    imageAlt: 'Freshly baked café pastry served on cream plate',
  },
  {
    id: 'afternoon-hummus-plate',
    name: 'Roasted Pepper Hummus & Flatbread',
    category: 'Snacks & Light Meals',
    description:
      'Silky chickpea dip topped with roasted red pepper oil, toasted sesame seeds, and crisp warm flatbread strips.',
    pricePlaceholder: '$XX.XX',
    image: CAFE_IMAGES.lunchFlatbread,
    imageAlt: 'Light afternoon flatbread and fresh greens on a rustic wooden café table',
  },
];

export const POPULAR_ITEM_IDS = [
  'signature-flat-white',
  'avocado-sourdough',
  'herb-chicken-flatbread',
  'iced-oat-latte',
  'iced-ceremonial-matcha',
  'fig-burnt-cheesecake',
];

export const WHY_CHOOSE_US = [
  {
    number: '01.',
    title: 'Freshly Prepared Food',
    description:
      'Breakfast plates, flatbreads, and pastries are prepared in small daily batches using crisp seasonal produce and honest pantry ingredients.',
  },
  {
    number: '02.',
    title: 'Quality Coffee & Beverages',
    description:
      'Every espresso shot, hand-poured filter, and chilled matcha is weighed, timed, and brewed to order for balanced flavor in every cup.',
  },
  {
    number: '03.',
    title: 'Comfortable Environment',
    description:
      'Sunlit oak tables, limewash walls, soft acoustics, and indoor greenery create an easy place to read, catch up, or pause midday.',
  },
  {
    number: '04.',
    title: 'Friendly Customer Service',
    description:
      'Whether you need a quick morning coffee or guidance choosing something new, our team welcomes every guest with unhurried care.',
  },
];

export const EXPERIENCE_GALLERY = [
  {
    src: CAFE_IMAGES.heroInterior,
    alt: 'Sunlit neighborhood café dining room with oak tables, indoor olive tree, and espresso bar',
    caption: 'Calm, sunlit dining room designed for lingering mornings',
    span: 'md:col-span-2',
  },
  {
    src: CAFE_IMAGES.coffeeLatte,
    alt: 'Barista crafting tulip latte art into a ceramic mug at the coffee counter',
    caption: 'Craft espresso & silky microfoam',
    span: 'md:col-span-1',
  },
  {
    src: CAFE_IMAGES.breakfastPlate,
    alt: 'Breakfast spread of avocado sourdough toast, poached egg, and butter croissant',
    caption: 'Fresh breakfast plates & morning bakes',
    span: 'md:col-span-1',
  },
  {
    src: CAFE_IMAGES.lunchFlatbread,
    alt: 'Artisan herb flatbread paired with garden salad on oak table',
    caption: 'Wholesome midday lunch',
    span: 'md:col-span-1',
  },
  {
    src: CAFE_IMAGES.dessertCheesecake,
    alt: 'Burnt cheesecake slice topped with fresh figs beside a cardamom pastry',
    caption: 'Afternoon pastries & desserts',
    span: 'md:col-span-1',
  },
];

/**
 * Sample demo testimonials — replace with genuine verified customer reviews before launch.
 */
export const SAMPLE_TESTIMONIALS: Testimonial[] = [
  {
    id: 'demo-1',
    author: 'Sample Guest A',
    context: 'Morning Regular · Demo Review',
    quote:
      'Replace this sample text with a genuine review from a guest highlighting your coffee consistency, favorite morning pastry, and welcoming counter service.',
  },
  {
    id: 'demo-2',
    author: 'Sample Guest B',
    context: 'Weekend Brunch · Demo Review',
    quote:
      'Replace this sample text with authentic customer feedback about your breakfast plates, lunch options, natural daylight, and comfortable seating.',
  },
  {
    id: 'demo-3',
    author: 'Sample Guest C',
    context: 'Afternoon Visit · Demo Review',
    quote:
      'Replace this sample text with a real quote describing how visitors feel when meeting friends, relaxing with iced matcha, or enjoying dessert at your café.',
  },
];

export const ABOUT_VALUES = [
  {
    number: '01.',
    title: 'Honest Ingredients',
    description:
      'We favor simple, recognizable ingredients—fresh herbs, stone-milled flour, seasonal produce, and thoughtfully roasted coffee beans.',
  },
  {
    number: '02.',
    title: 'Care in Every Cup',
    description:
      'From dialing in espresso every morning to steeping loose-leaf tea at the right temperature, consistency shows respect for our craft.',
  },
  {
    number: '03.',
    title: 'A Place for Everyone',
    description:
      'A good neighborhood café belongs to its community—quiet enough for a morning book, warm enough for weekend family tables.',
  },
];
