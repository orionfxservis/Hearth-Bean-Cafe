/* ==========================================================================
   Hearth & Bean Café — Pure Vanilla JavaScript Application
   No React, no Node.js, no build tools or external dependencies required.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'hearth_bean_cafe_content_v3';

  const LEGACY_IMAGE_MAP = {
    '/src/assets/images/hero_cafe_interior_1798374064335.jpg': 'assets/hero-cafe-interior.jpg',
    '/src/assets/images/coffee_latte_pour_1798374064576.jpg': 'assets/coffee-latte-pour.jpg',
    '/src/assets/images/breakfast_brunch_plate_1798374065373.jpg': 'assets/breakfast-brunch-plate.jpg',
    '/src/assets/images/lunch_artisan_bowl_1798374065801.jpg': 'assets/lunch-artisan-bowl.jpg',
    '/src/assets/images/cold_iced_coffee_1798374066363.jpg': 'assets/cold-iced-coffee.jpg',
    '/src/assets/images/bakery_dessert_slice_1798374066233.jpg': 'assets/bakery-dessert-slice.jpg',
  };

  const IMAGE_PRESETS = [
    { label: 'Café Interior', url: 'assets/hero-cafe-interior.jpg' },
    { label: 'Latte Pour', url: 'assets/coffee-latte-pour.jpg' },
    { label: 'Breakfast Plate', url: 'assets/breakfast-brunch-plate.jpg' },
    { label: 'Lunch Flatbread', url: 'assets/lunch-artisan-bowl.jpg' },
    { label: 'Iced Coffee & Matcha', url: 'assets/cold-iced-coffee.jpg' },
    { label: 'Cheesecake & Pastry', url: 'assets/bakery-dessert-slice.jpg' },
  ];

  const MENU_CATEGORIES = [
    'Breakfast',
    'Lunch',
    'Coffee & Hot Drinks',
    'Cold Beverages',
    'Desserts',
    'Snacks & Light Meals',
  ];

  const NAV_PAGES = ['home', 'about', 'menu', 'contact'];

  const PAGE_SEO = {
    home: {
      hash: '#home',
      file: '',
      label: 'Home',
      title: 'Hearth & Bean Café – Good Coffee & Seasonal Kitchen',
      description:
        'Welcome to Hearth & Bean Café, a neighbourhood café serving freshly brewed coffee, seasonal food, and warm hospitality every day. Visit us today.',
    },
    about: {
      hash: '#about',
      file: 'about.html',
      label: 'About Us',
      title: 'About Us – Our Story & Philosophy | Hearth & Bean Café',
      description:
        'Discover the story, philosophy, values, and brand promise behind Hearth & Bean Café, our neighbourhood gathering place for fresh coffee and food.',
    },
    menu: {
      hash: '#menu',
      file: 'menu.html',
      label: 'Our Menu',
      title: 'Our Menu – Coffee, Food & Desserts | Hearth & Bean Café',
      description:
        'Browse the Hearth & Bean Café menu featuring breakfast, lunch, hot coffee, cold beverages, desserts, and light meals made fresh every day.',
    },
    contact: {
      hash: '#contact',
      file: 'contact.html',
      label: 'Contact',
      title: 'Contact & Visit Us | Hearth & Bean Café',
      description:
        'Get in touch with Hearth & Bean Café for opening hours, location directions, WhatsApp inquiries, and questions about visiting our neighbourhood café.',
    },
    admin: {
      hash: '#admin',
      file: '',
      label: 'Admin',
      title: 'Admin Editor | Hearth & Bean Café',
      description:
        'Manage café business details, menu items, page copy, gallery items, and customer reviews.',
    },
  };

  const ADMIN_TABS = [
    { id: 'business', label: 'Business & Contact' },
    { id: 'home', label: 'Home Page' },
    { id: 'about', label: 'About Us' },
    { id: 'menu', label: 'Menu Manager' },
    { id: 'reviews', label: 'Reviews & Notes' },
    { id: 'backup', label: 'Backup & Security' },
  ];

  const DEFAULT_CONTENT = {
    info: {
      name: 'Hearth & Bean Café',
      tagline: 'Good Coffee. Great Food. Beautiful Moments.',
      shortDescription:
        'A welcoming neighbourhood café serving freshly brewed coffee, seasonal kitchen favourites, and a little warmth in every visit.',
      phone: '[+1 (000) 000-0000]',
      phoneHref: 'tel:+10000000000',
      email: 'hello@yourcafe-domain.com',
      whatsappNumber: '00000000000',
      whatsappDisplay: '[+1 (000) 000-0000]',
      addressLine1: '[Street Number & Street Name]',
      addressLine2: '[Neighbourhood, City, Postal Code]',
      country: '[Country]',
      mapsUrl: 'https://maps.google.com/?q=Your+Cafe+Address',
      mapsEmbedUrl: '',
      domain: 'https://orionfxservis.github.io/Hearth-Bean-Cafe',
      contactFormEndpoint: '',
      hours: [
        { days: 'Monday – Friday', hours: '[Opening Time – Closing Time]' },
        { days: 'Saturday', hours: '[Opening Time – Closing Time]' },
        { days: 'Sunday', hours: '[Opening Time – Closing Time]' },
      ],
      socials: [
        { label: 'Instagram', handle: '@yourcafe', href: 'https://instagram.com/' },
        { label: 'Facebook', handle: 'Your Café Page', href: 'https://facebook.com/' },
        { label: 'TikTok', handle: '@yourcafe', href: 'https://tiktok.com/' },
      ],
    },
    hero: {
      subtitle: 'Neighbourhood Coffee & Kitchen',
      heading: 'Good Coffee. Great Food. Beautiful Moments.',
      description:
        'Welcome to Hearth & Bean Café, a neighbourhood gathering place for good coffee, delicious food, and meaningful moments. From freshly brewed coffee to thoughtfully prepared seasonal dishes, we bring together comforting flavours and a relaxed atmosphere where everyone feels at home.',
      primaryCta: 'Explore Our Menu',
      secondaryCta: 'Visit Us',
      image: 'assets/hero-cafe-interior.jpg',
      imageAlt:
        'Sunlit Hearth & Bean Café interior with wooden tables, indoor plants, and espresso bar',
    },
    intro: {
      kicker: 'Our Philosophy',
      heading: 'More than what’s in your cup or on your plate',
      paragraph1:
        "We believe the best café experiences are about more than what's in your cup or on your plate. They're about feeling welcome, enjoying good food, sharing conversations, and making everyday moments a little more special.",
      paragraph2:
        "Fresh flavours, friendly faces, and a place you'll always enjoy coming back to.",
      linkLabel: 'Read our story',
      image: 'assets/coffee-latte-pour.jpg',
      imageAlt: 'Barista pouring latte art into a handmade ceramic mug',
    },
    popularSection: {
      kicker: 'From the Counter & Kitchen',
      heading: 'Popular Favourites',
      note: 'A selection of our most-loved drinks, breakfast plates, and daily bakes. Prices shown are editable placeholders.',
      itemIds: [
        'signature-flat-white',
        'avocado-sourdough',
        'herb-chicken-flatbread',
        'iced-oat-latte',
        'iced-ceremonial-matcha',
        'fig-burnt-cheesecake',
      ],
    },
    whyChooseUs: {
      kicker: 'Our Brand Promise',
      heading: "Fresh flavours, friendly faces, and a place you'll always enjoy coming back to.",
      items: [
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
            'Every espresso shot, hand-poured filter, and chilled matcha is weighed, timed, and brewed to order for balanced flavour in every cup.',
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
      ],
    },
    gallery: {
      kicker: 'Café Experience',
      heading: 'Inside the Café',
      note: 'Sunlight, warm timber, hand-poured drinks, and fresh plates made to be shared slowly.',
      items: [
        {
          src: 'assets/hero-cafe-interior.jpg',
          alt: 'Sunlit neighbourhood café dining room with oak tables, indoor olive tree, and espresso bar',
          caption: 'Calm, sunlit dining room designed for lingering mornings',
          span: 'span-2',
        },
        {
          src: 'assets/coffee-latte-pour.jpg',
          alt: 'Barista crafting tulip latte art into a ceramic mug at the coffee counter',
          caption: 'Craft espresso & silky microfoam',
          span: 'span-1',
        },
        {
          src: 'assets/breakfast-brunch-plate.jpg',
          alt: 'Breakfast spread of avocado sourdough toast, poached egg, and butter croissant',
          caption: 'Fresh breakfast plates & morning bakes',
          span: 'span-1',
        },
        {
          src: 'assets/lunch-artisan-bowl.jpg',
          alt: 'Artisan herb flatbread paired with garden salad on oak table',
          caption: 'Wholesome midday lunch',
          span: 'span-1',
        },
        {
          src: 'assets/bakery-dessert-slice.jpg',
          alt: 'Burnt cheesecake slice topped with fresh figs beside a cardamom pastry',
          caption: 'Afternoon pastries & desserts',
          span: 'span-1',
        },
      ],
    },
    reviews: {
      kicker: 'Guest Reflections',
      heading: 'Customer Reviews',
      note: 'Demo testimonial placeholders shown below. Replace with genuine customer reviews before going live.',
      items: [
        {
          id: 'demo-1',
          author: 'Sample Guest A',
          context: 'Morning Regular · Demo Review',
          quote:
            'Replace this sample text with a genuine review from a guest highlighting your coffee consistency, favourite morning pastry, and welcoming counter service.',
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
      ],
    },
    locationSection: {
      kicker: 'Location & Hours',
      heading: 'Visit Us',
      hoursNote: 'Placeholder schedule — update with your actual opening hours in Admin → Business & Contact.',
      mapPlaceholderNote:
        'Replace this placeholder with your live Google Maps embed URL in Admin → Business & Contact once your street address is finalized.',
    },
    about: {
      kicker: 'About Us',
      heading: 'Rooted in good coffee, delicious food, and meaningful moments',
      intro:
        'Welcome to Hearth & Bean Café, a neighbourhood gathering place for good coffee, delicious food, and meaningful moments. From freshly brewed coffee to thoughtfully prepared seasonal dishes, we bring together comforting flavours and a relaxed atmosphere where everyone feels at home.',
      heroImage: 'assets/hero-cafe-interior.jpg',
      heroImageAlt: 'Natural sunlit interior of Hearth & Bean Café with oak seating and coffee counter',
      storyHeading: 'Our Philosophy',
      storyNote: 'Sample narrative — customize further in Admin → About Us anytime.',
      storyParagraphs: [
        "We believe the best café experiences are about more than what's in your cup or on your plate. They're about feeling welcome, enjoying good food, sharing conversations, and making everyday moments a little more special.",
        'From freshly brewed morning coffee to thoughtfully prepared seasonal dishes, our goal is simple: comforting flavours and a relaxed atmosphere where everyone feels at home.',
        "Fresh flavours, friendly faces, and a place you'll always enjoy coming back to.",
      ],
      missionHeading: 'Serve every guest thoughtfully, one cup at a time',
      missionText:
        'To offer balanced specialty coffee, wholesome freshly prepared meals, and welcoming hospitality in a space where people can slow down, connect, and feel comfortable every day.',
      visionHeading: 'A lasting gathering place for our community',
      visionText:
        'To grow thoughtfully as a trusted neighbourhood café recognized for reliable craft, honest sourcing, warm service, and a dining room that brings neighbours together season after season.',
      valuesKicker: 'Our Values',
      valuesHeading: 'What guides our kitchen and counter',
      values: [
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
            'A good neighbourhood café belongs to its community—quiet enough for a morning book, warm enough for weekend family tables.',
        },
      ],
      qualityKicker: 'Fresh Ingredients',
      qualityHeading: 'Food quality built on simplicity',
      qualityParagraph1:
        'Good food does not need unnecessary complication. We focus on crisp greens, warm crusty bread, fresh herbs, pasture eggs, and small-batch baking timed so plates reach the table at their best.',
      qualityParagraph2:
        'Our kitchen pairs naturally with our coffee bar—from buttery morning pastries alongside cappuccino to savoury flatbreads and chilled iced drinks for relaxed midday lunches.',
      qualityImage: 'assets/breakfast-brunch-plate.jpg',
      qualityImageAlt: 'Fresh breakfast avocado sourdough and flaky croissant on linen table',
      commitmentKicker: 'Our Brand Promise',
      commitmentHeading: "Fresh flavours, friendly faces, and a place you'll always enjoy coming back to.",
      commitmentText:
        'A welcoming neighbourhood café serving freshly brewed coffee, seasonal kitchen favourites, and a little warmth in every visit. Come for the coffee, enjoy the food, and stay for the moments.',
      commitmentImage: 'assets/bakery-dessert-slice.jpg',
      commitmentImageAlt: 'Artisanal caramelized cheesecake with figs beside a flaky cardamom pastry',
    },
    menuPage: {
      kicker: 'Digital Menu',
      heading: 'Our Menu',
      intro:
        'Browse freshly prepared breakfast plates, lunch flatbreads, espresso drinks, cold beverages, desserts, and light meals. All items and prices below are editable samples.',
      footerHeading: 'Planning a group visit or have dietary questions?',
      footerText:
        'Placeholder pricing ($XX.XX) is shown for layout demonstration. Reach out to ask about ingredients or allergens.',
    },
    contactPage: {
      kicker: 'Contact Us',
      heading: 'Get in touch or stop by for a cup',
      intro:
        'Reach out with questions about our menu, opening hours, group tables, or general inquiries. Placeholder contact details are marked for easy updating.',
      formHeading: 'Send a Message',
      formNote:
        'All fields marked with * are required. Because no live email server is connected yet, submitting will validate your details and prepare a draft message instead of sending automatically.',
    },
    menuItems: [
      {
        id: 'avocado-sourdough',
        name: 'Garden Avocado Sourdough',
        category: 'Breakfast',
        description:
          'Smashed ripe avocado on toasted country sourdough with a softly poached egg, fresh herbs, and cracked black pepper.',
        pricePlaceholder: '$XX.XX',
        note: 'Popular',
        image: 'assets/breakfast-brunch-plate.jpg',
        imageAlt: 'Toasted sourdough topped with smashed avocado and poached egg on a stoneware plate',
      },
      {
        id: 'warm-butter-croissant',
        name: 'Flaky Butter Croissant Plate',
        category: 'Breakfast',
        description:
          'Slow-laminated pastry baked golden each morning, served warm with cultured butter and seasonal fruit preserve.',
        pricePlaceholder: '$XX.XX',
        image: 'assets/breakfast-brunch-plate.jpg',
        imageAlt: 'Golden flaky butter croissant served beside breakfast coffee on linen',
      },
      {
        id: 'honey-oat-bowl',
        name: 'Toasted Oat & Yogurt Bowl',
        category: 'Breakfast',
        description:
          'Thick strained yogurt layered with house-baked oat granola, orchard berries, toasted almonds, and raw wildflower honey.',
        pricePlaceholder: '$XX.XX',
        note: 'House Favourite',
        image: 'assets/bakery-dessert-slice.jpg',
        imageAlt: 'Morning café plate on soft linen table in natural daylight',
      },
      {
        id: 'morning-egg-brioche',
        name: 'Herbed Egg Brioche Roll',
        category: 'Breakfast',
        description:
          'Soft-scrambled pasture eggs, aged cheddar, caramelized shallots, and chive cream on a lightly toasted brioche bun.',
        pricePlaceholder: '$XX.XX',
        image: 'assets/breakfast-brunch-plate.jpg',
        imageAlt: 'Freshly prepared café breakfast served with herbs and ceramic cup',
      },
      {
        id: 'herb-chicken-flatbread',
        name: 'Herb Chicken & Roasted Veg Flatbread',
        category: 'Lunch',
        description:
          'Hand-stretched sourdough flatbread topped with roasted seasonal roots, grilled herb chicken, melted mozzarella, and garden greens.',
        pricePlaceholder: '$XX.XX',
        note: 'Popular',
        image: 'assets/lunch-artisan-bowl.jpg',
        imageAlt: 'Grilled herb chicken and roasted vegetable sourdough flatbread with side salad',
      },
      {
        id: 'market-greens-salad',
        name: 'Lemon Herb Market Salad',
        category: 'Lunch',
        description:
          'Crisp seasonal leaves, shaved cucumber, heirloom radish, cherry tomatoes, and fresh dill dressed in bright lemon olive oil.',
        pricePlaceholder: '$XX.XX',
        image: 'assets/lunch-artisan-bowl.jpg',
        imageAlt: 'Fresh market greens salad served on matte stoneware in a sunlit café',
      },
      {
        id: 'tomato-basil-toastie',
        name: 'Heirloom Tomato & Pesto Melt',
        category: 'Lunch',
        description:
          'Toasted farmhouse loaf layered with basil walnut pesto, roasted tomatoes, fresh basil leaves, and warm provolone.',
        pricePlaceholder: '$XX.XX',
        note: 'House Favourite',
        image: 'assets/lunch-artisan-bowl.jpg',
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
        image: 'assets/lunch-artisan-bowl.jpg',
        imageAlt: 'Wholesome midday café meal on a warm wooden dining table',
      },
      {
        id: 'signature-flat-white',
        name: 'Signature Latte / Flat White',
        category: 'Coffee & Hot Drinks',
        description:
          'Double shot of our smooth house espresso balanced with silky microfoamed whole or oat milk.',
        pricePlaceholder: '$XX.XX',
        note: 'Popular',
        image: 'assets/coffee-latte-pour.jpg',
        imageAlt: 'Barista pouring silky steamed milk into a speckled ceramic mug of espresso',
      },
      {
        id: 'single-origin-pourover',
        name: 'Single-Origin Pour Over',
        category: 'Coffee & Hot Drinks',
        description:
          'Hand-poured filter coffee showcasing clean seasonal tasting notes of toasted hazelnut, cocoa, and soft stone fruit.',
        pricePlaceholder: '$XX.XX',
        note: 'House Favourite',
        image: 'assets/coffee-latte-pour.jpg',
        imageAlt: 'Specialty coffee poured fresh at the wooden espresso bar',
      },
      {
        id: 'cardamom-honey-cappuccino',
        name: 'Spiced Honey Cappuccino',
        category: 'Coffee & Hot Drinks',
        description:
          'Rich espresso sweetened lightly with local blossom honey and a fragrant dusting of freshly ground green cardamom.',
        pricePlaceholder: '$XX.XX',
        image: 'assets/coffee-latte-pour.jpg',
        imageAlt: 'Warm cappuccino with velvety foam and delicate latte art',
      },
      {
        id: 'loose-leaf-chai',
        name: 'House Brewed Masala Chai',
        category: 'Coffee & Hot Drinks',
        description:
          'Assam black tea simmered gently with crushed ginger, cinnamon bark, cardamom pods, and velvety steamed milk.',
        pricePlaceholder: '$XX.XX',
        image: 'assets/coffee-latte-pour.jpg',
        imageAlt: 'Comforting hot beverage prepared in handmade ceramic tableware',
      },
      {
        id: 'iced-oat-latte',
        name: 'Layered Iced Oat Latte',
        category: 'Cold Beverages',
        description:
          'Chilled creamy oat milk poured over clear ice and topped with a velvety double shot of freshly pulled espresso.',
        pricePlaceholder: '$XX.XX',
        note: 'Popular',
        image: 'assets/cold-iced-coffee.jpg',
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
        image: 'assets/cold-iced-coffee.jpg',
        imageAlt: 'Vibrant green iced ceremonial matcha latte in a tall fluted glass',
      },
      {
        id: 'slow-steep-cold-brew',
        name: '16-Hour Cold Brew',
        category: 'Cold Beverages',
        description:
          'Slow-steeped overnight for natural chocolate sweetness, low acidity, and a crisp refreshing finish over ice.',
        pricePlaceholder: '$XX.XX',
        image: 'assets/cold-iced-coffee.jpg',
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
        image: 'assets/cold-iced-coffee.jpg',
        imageAlt: 'Bright chilled café refresher photographed in dappled sunlight',
      },
      {
        id: 'fig-burnt-cheesecake',
        name: 'Caramelized Burnt Cheesecake',
        category: 'Desserts',
        description:
          'Velvety baked cheesecake with a deeply caramelized crust, finished with fresh figs, flaky sea salt, and a sprig of thyme.',
        pricePlaceholder: '$XX.XX',
        note: 'Popular',
        image: 'assets/bakery-dessert-slice.jpg',
        imageAlt: 'Slice of caramelized burnt cheesecake topped with fresh figs on a cream ceramic plate',
      },
      {
        id: 'cardamom-morning-bun',
        name: 'Twisted Cardamom Bun',
        category: 'Desserts',
        description:
          'Crisp laminated pastry swirled with browned butter, brown sugar, and freshly cracked Swedish cardamom.',
        pricePlaceholder: '$XX.XX',
        note: 'House Favourite',
        image: 'assets/bakery-dessert-slice.jpg',
        imageAlt: 'Flaky cardamom pastry swirl served beside dessert plate and brass fork',
      },
      {
        id: 'dark-cocoa-torte',
        name: 'Warm Dark Chocolate Torte',
        category: 'Desserts',
        description:
          'Rich flourless 70% dark chocolate slice paired with lightly whipped unsweetened cream and crushed roasted hazelnuts.',
        pricePlaceholder: '$XX.XX',
        image: 'assets/bakery-dessert-slice.jpg',
        imageAlt: 'Handcrafted café dessert plated on warm stoneware',
      },
      {
        id: 'lemon-thyme-loaf',
        name: 'Lemon Olive Oil Loaf Slice',
        category: 'Desserts',
        description:
          'Tender crumb cake brushed with bright lemon syrup and subtle garden thyme, ideal alongside afternoon filter coffee.',
        pricePlaceholder: '$XX.XX',
        image: 'assets/bakery-dessert-slice.jpg',
        imageAlt: 'Artisan bakery cake served on soft beige linen in morning sun',
      },
      {
        id: 'warm-sourdough-board',
        name: 'Whipped Butter & Sourdough Board',
        category: 'Snacks & Light Meals',
        description:
          'Thick slices of warm hearth-baked sourdough with cultured sea-salt butter, olive oil, and flaky herbs for sharing.',
        pricePlaceholder: '$XX.XX',
        image: 'assets/breakfast-brunch-plate.jpg',
        imageAlt: 'Sliced artisan sourdough bread served on natural ceramic tableware',
      },
      {
        id: 'herbed-olive-plate',
        name: 'Marinated Olives & Almonds',
        category: 'Snacks & Light Meals',
        description:
          'Warm Castelvetrano and Kalamata olives tossed with citrus peel, rosemary, and lightly salted roasted almonds.',
        pricePlaceholder: '$XX.XX',
        image: 'assets/lunch-artisan-bowl.jpg',
        imageAlt: 'Light café sharing plate set on warm oak dining table',
      },
      {
        id: 'savory-rosemary-scone',
        name: 'Cheddar & Rosemary Scone',
        category: 'Snacks & Light Meals',
        description:
          'Tender savoury buttermilk scone baked with sharp cheddar and garden rosemary, served warm with herb cream cheese.',
        pricePlaceholder: '$XX.XX',
        image: 'assets/bakery-dessert-slice.jpg',
        imageAlt: 'Freshly baked café pastry served on cream plate',
      },
      {
        id: 'afternoon-hummus-plate',
        name: 'Roasted Pepper Hummus & Flatbread',
        category: 'Snacks & Light Meals',
        description:
          'Silky chickpea dip topped with roasted red pepper oil, toasted sesame seeds, and crisp warm flatbread strips.',
        pricePlaceholder: '$XX.XX',
        image: 'assets/lunch-artisan-bowl.jpg',
        imageAlt: 'Light afternoon flatbread and fresh greens on a rustic wooden café table',
      },
    ],
  };

  /* ------------------------------------------------------------------------
     Inline SVG Icons (Zero external dependencies)
     ------------------------------------------------------------------------ */
  const ICONS = {
    arrowRight: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>',
    arrowUpRight: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>',
    mapPin: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    phone: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    message: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
    x: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    alert: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>',
    info: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    coffee: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>',
    trash: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    starFilled: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    shield: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>',
    download: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
    upload: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>',
    reset: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>',
  };

  /* ------------------------------------------------------------------------
     Security & Utility Helpers
     ------------------------------------------------------------------------ */
  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(value, fallback = '#') {
    const raw = String(value ?? '').trim();
    if (!raw) return fallback;
    if (/^(assets\/|\.\/assets\/|https?:\/\/|mailto:|tel:)/i.test(raw)) {
      return raw;
    }
    return fallback;
  }

  function slugify(value) {
    return String(value).toLowerCase().replace(/[^a-z0-9]+/g, '-');
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function normalizeImagePath(url) {
    if (!url) return 'assets/hero-cafe-interior.jpg';
    return LEGACY_IMAGE_MAP[url] || url;
  }

  function mergeContent(parsed) {
    const base = deepClone(DEFAULT_CONTENT);
    if (!parsed || typeof parsed !== 'object') return base;

    const merged = {
      info: {
        ...base.info,
        ...(parsed.info || {}),
        hours: Array.isArray(parsed.info?.hours) ? parsed.info.hours : base.info.hours,
        socials: Array.isArray(parsed.info?.socials) ? parsed.info.socials : base.info.socials,
      },
      hero: { ...base.hero, ...(parsed.hero || {}) },
      intro: { ...base.intro, ...(parsed.intro || {}) },
      popularSection: {
        ...base.popularSection,
        ...(parsed.popularSection || {}),
        itemIds: Array.isArray(parsed.popularSection?.itemIds)
          ? parsed.popularSection.itemIds
          : base.popularSection.itemIds,
      },
      whyChooseUs: {
        ...base.whyChooseUs,
        ...(parsed.whyChooseUs || {}),
        items: Array.isArray(parsed.whyChooseUs?.items)
          ? parsed.whyChooseUs.items
          : base.whyChooseUs.items,
      },
      gallery: {
        ...base.gallery,
        ...(parsed.gallery || {}),
        items: Array.isArray(parsed.gallery?.items)
          ? parsed.gallery.items
          : base.gallery.items,
      },
      reviews: {
        ...base.reviews,
        ...(parsed.reviews || {}),
        items: Array.isArray(parsed.reviews?.items)
          ? parsed.reviews.items
          : base.reviews.items,
      },
      locationSection: { ...base.locationSection, ...(parsed.locationSection || {}) },
      about: {
        ...base.about,
        ...(parsed.about || {}),
        storyParagraphs: Array.isArray(parsed.about?.storyParagraphs)
          ? parsed.about.storyParagraphs
          : base.about.storyParagraphs,
        values: Array.isArray(parsed.about?.values)
          ? parsed.about.values
          : base.about.values,
      },
      menuPage: { ...base.menuPage, ...(parsed.menuPage || {}) },
      contactPage: { ...base.contactPage, ...(parsed.contactPage || {}) },
      menuItems: Array.isArray(parsed.menuItems) ? parsed.menuItems : base.menuItems,
    };

    // Remap legacy bundled paths if present from earlier browser sessions
    merged.hero.image = normalizeImagePath(merged.hero.image);
    merged.intro.image = normalizeImagePath(merged.intro.image);
    merged.about.heroImage = normalizeImagePath(merged.about.heroImage);
    merged.about.qualityImage = normalizeImagePath(merged.about.qualityImage);
    merged.about.commitmentImage = normalizeImagePath(merged.about.commitmentImage);
    merged.gallery.items = merged.gallery.items.map((g) => ({
      ...g,
      src: normalizeImagePath(g.src),
      span: g.span === 'md:col-span-2' ? 'span-2' : g.span === 'span-2' ? 'span-2' : 'span-1',
    }));
    merged.menuItems = merged.menuItems.map((m) => ({
      ...m,
      image: normalizeImagePath(m.image),
    }));

    return merged;
  }

  function loadContent() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return deepClone(DEFAULT_CONTENT);
      return mergeContent(JSON.parse(raw));
    } catch {
      return deepClone(DEFAULT_CONTENT);
    }
  }

  /* ------------------------------------------------------------------------
     Global State
     ------------------------------------------------------------------------ */
  const state = {
    content: loadContent(),
    currentPage: getInitialPage(),
    mobileMenuOpen: false,
    isScrolledPastHero: false,
    scrollActivePage: 'home',
    selectedMenuCategory: 'All',
    activeScrollCategory: null,
    adminTab: 'business',
    adminMenuFilter: 'All',
    lastSavedAt: null,
    confirmReset: false,
    importStatus: { kind: 'idle', msg: '' },
    contactValues: { name: '', email: '', phone: '', subject: '', message: '' },
    contactErrors: {},
    contactSubmitState: { kind: 'idle' },
  };

  function persistContent() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.content));
    } catch {
      // Ignore storage quota restrictions
    }
    state.lastSavedAt = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    const savedBadge = document.getElementById('admin-saved-badge');
    if (savedBadge) {
      savedBadge.innerHTML = `${ICONS.check}<span>Saved ${escapeHtml(state.lastSavedAt)}</span>`;
      savedBadge.style.display = 'inline-flex';
    }
  }

  function getInitialPage() {
    const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
    if (['home', 'about', 'menu', 'contact', 'admin'].includes(hash)) return hash;
    const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
    if (path.endsWith('/about') || path.endsWith('/about.html')) return 'about';
    if (path.endsWith('/menu') || path.endsWith('/menu.html')) return 'menu';
    if (path.endsWith('/contact') || path.endsWith('/contact.html')) return 'contact';
    if (path.endsWith('/admin') || path.endsWith('/admin.html')) return 'admin';
    const defaultPage = (document.body.dataset.defaultPage || '').toLowerCase();
    if (['home', 'about', 'menu', 'contact', 'admin'].includes(defaultPage)) return defaultPage;
    return 'home';
  }

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const headerEl = document.getElementById('site-header');
  const mainEl = document.getElementById('main-content');
  const footerMountEl = document.getElementById('site-footer-mount');
  const goToTopBtn = document.getElementById('go-to-top-btn');

  /* ------------------------------------------------------------------------
     SEO Metadata Updater
     ------------------------------------------------------------------------ */
  function updateSeo() {
    const seo = PAGE_SEO[state.currentPage];
    const cafeName = state.content.info.name;
    const title =
      state.currentPage === 'admin'
        ? `Admin Editor | ${cafeName}`
        : seo.title.replace('Hearth & Bean Café', cafeName);
    document.title = title;

    const baseDomain = String(state.content.info.domain || 'https://orionfxservis.github.io/Hearth-Bean-Cafe').replace(/\/+$/, '');
    const pageUrl = `${baseDomain}/${seo.file || ''}`;

    const setMeta = (selector, val, attr = 'content') => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, val);
    };

    setMeta('meta[name="description"]', seo.description);
    setMeta('link[rel="canonical"]', pageUrl, 'href');
    setMeta('meta[property="og:url"]', pageUrl);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', seo.description);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', seo.description);
    setMeta('meta[name="robots"]', state.currentPage === 'admin' ? 'noindex, nofollow' : 'index, follow');
  }

  /* ------------------------------------------------------------------------
     Resilient Image HTML Helper
     ------------------------------------------------------------------------ */
  function renderImage(src, alt, className = 'img-cover', loading = 'lazy') {
    const safeSrc = escapeHtml(safeUrl(src, 'assets/hero-cafe-interior.jpg'));
    const safeAlt = escapeHtml(alt || 'Hearth & Bean Café');
    const perfAttrs =
      loading === 'eager' ? 'fetchpriority="high" decoding="sync"' : 'decoding="async"';
    return `<img src="${safeSrc}" alt="${safeAlt}" loading="${loading}" ${perfAttrs} referrerpolicy="no-referrer" class="${className}" data-fallback-label="${safeAlt}" />`;
  }

  function attachImageFallbacks(container) {
    container.querySelectorAll('img[data-fallback-label]').forEach((img) => {
      img.addEventListener(
        'error',
        function () {
          const fallback = document.createElement('div');
          fallback.className = 'img-fallback';
          fallback.setAttribute('role', 'img');
          fallback.setAttribute('aria-label', img.getAttribute('alt') || 'Café image');
          fallback.innerHTML = `${ICONS.coffee}<span>${escapeHtml(img.getAttribute('data-fallback-label') || '')}</span>`;
          img.replaceWith(fallback);
        },
        { once: true }
      );
    });
  }

  /* ------------------------------------------------------------------------
     Header Renderer + Scroll Transition & Scroll-Spy
     ------------------------------------------------------------------------ */
  function renderHeader() {
    const highlighted =
      state.currentPage === 'home' ? state.scrollActivePage : state.currentPage;

    headerEl.classList.toggle('is-dark', state.isScrolledPastHero);

    const navLinksHtml = NAV_PAGES.map((page) => {
      const isActive = highlighted === page;
      const href = page === 'home' ? './' : PAGE_SEO[page].hash;
      return `<a href="${href}" data-nav="${page}" class="nav-link${isActive ? ' is-active' : ''}"${isActive ? ' aria-current="page"' : ''}>${escapeHtml(PAGE_SEO[page].label)}</a>`;
    }).join('');

    const mobileLinksHtml = NAV_PAGES.map((page) => {
      const isActive = highlighted === page;
      const href = page === 'home' ? './' : PAGE_SEO[page].hash;
      return `<a href="${href}" data-nav="${page}" class="mobile-nav-link${isActive ? ' is-active' : ''}"${isActive ? ' aria-current="page"' : ''}>${escapeHtml(PAGE_SEO[page].label)}</a>`;
    }).join('');

    headerEl.innerHTML = `
      <div class="container header-inner">
        <a href="./" data-nav="home" class="brand-wordmark">${escapeHtml(state.content.info.name)}</a>
        <nav class="desktop-nav" aria-label="Primary navigation">
          ${navLinksHtml}
        </nav>
        <div class="header-actions">
          <button type="button" data-nav="menu" class="btn btn-nav header-cta ${state.isScrolledPastHero ? 'btn-cream' : 'btn-coffee'}">
            Explore Menu
          </button>
          <button type="button" id="mobile-menu-toggle" class="mobile-menu-toggle" aria-label="${state.mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}" aria-expanded="${state.mobileMenuOpen}" aria-controls="mobile-nav-drawer">
            ${state.mobileMenuOpen ? ICONS.x : ICONS.menu}
          </button>
        </div>
      </div>
      ${
        state.mobileMenuOpen
          ? `<div id="mobile-nav-drawer" class="mobile-drawer">
              <nav class="mobile-drawer-nav" aria-label="Mobile navigation">
                ${mobileLinksHtml}
                <button type="button" data-nav="menu" class="btn btn-md ${state.isScrolledPastHero ? 'btn-cream' : 'btn-coffee'}" style="width:100%;margin-top:0.75rem;">
                  Explore Menu
                </button>
              </nav>
            </div>`
          : ''
      }
    `;

    const toggleBtn = document.getElementById('mobile-menu-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        state.mobileMenuOpen = !state.mobileMenuOpen;
        renderHeader();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Footer Renderer (Public 4-Column vs Slim Admin Footer)
     ------------------------------------------------------------------------ */
  function renderFooter() {
    const year = new Date().getFullYear();
    const info = state.content.info;

    if (state.currentPage === 'admin') {
      const activeTabLabel =
        (ADMIN_TABS.find((t) => t.id === state.adminTab) || ADMIN_TABS[0]).label;
      footerMountEl.innerHTML = `
        <footer class="admin-footer">
          <div class="container admin-footer-inner">
            <div class="admin-footer-bar">
              <p class="tabular-nums">© ${year} ${escapeHtml(info.name)}. All rights reserved.</p>
              <p class="admin-footer-mid">${escapeHtml(activeTabLabel)}</p>
              <div class="admin-footer-right">
                <a href="#admin" id="admin-footer-top-link" class="footer-admin-link">Admin Editor</a>
              </div>
            </div>
          </div>
        </footer>
      `;
      const topLink = document.getElementById('admin-footer-top-link');
      if (topLink) {
        topLink.addEventListener('click', (e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
      return;
    }

    const socialsHtml = info.socials
      .map(
        (s) =>
          `<li><a href="${escapeHtml(safeUrl(s.href, 'https://instagram.com/'))}" target="_blank" rel="noreferrer" style="display:inline-flex;align-items:center;gap:4px;">${escapeHtml(s.label)} ${ICONS.arrowUpRight}</a></li>`
      )
      .join('');

    footerMountEl.innerHTML = `
      <footer class="site-footer">
        <div class="container footer-inner">
          <div class="footer-grid">
            <div>
              <a href="#home" data-nav="home" class="footer-brand">${escapeHtml(info.name)}</a>
              <p class="footer-desc">${escapeHtml(info.shortDescription)}</p>
            </div>
            <div>
              <h2 class="footer-heading">Explore</h2>
              <ul class="footer-list">
                ${NAV_PAGES.map((p) => `<li><a href="${PAGE_SEO[p].hash}" data-nav="${p}">${escapeHtml(PAGE_SEO[p].label)}</a></li>`).join('')}
              </ul>
            </div>
            <div>
              <h2 class="footer-heading">Visit &amp; Contact</h2>
              <address class="footer-address">
                <p>${escapeHtml(info.addressLine1)}<br />${escapeHtml(info.addressLine2)}</p>
                <p><a href="${escapeHtml(safeUrl(info.phoneHref, '#'))}" class="tabular-nums">${escapeHtml(info.phone)}</a></p>
                <p><a href="mailto:${escapeHtml(info.email)}">${escapeHtml(info.email)}</a></p>
              </address>
            </div>
            <div>
              <h2 class="footer-heading">Follow</h2>
              <ul class="footer-list">${socialsHtml}</ul>
            </div>
          </div>
          <div class="footer-bottom">
            <p class="tabular-nums">© ${year} ${escapeHtml(info.name)}. All rights reserved.</p>
            <a href="#admin" data-nav="admin" class="footer-admin-link">Admin Editor</a>
          </div>
        </div>
      </footer>
    `;
  }

  /* ------------------------------------------------------------------------
     Shared Location Card & Map Placeholder
     ------------------------------------------------------------------------ */
  function renderLocationCard() {
    const info = state.content.info;
    const loc = state.content.locationSection;
    const embedUrl = String(info.mapsEmbedUrl || '').trim();
    const hasEmbed = embedUrl.startsWith('https://www.google.com/maps/embed');

    const hoursHtml = info.hours
      .map(
        (h) =>
          `<div class="hours-row"><dt>${escapeHtml(h.days)}</dt><dd>${escapeHtml(h.hours)}</dd></div>`
      )
      .join('');

    const mapHtml = hasEmbed
      ? `<iframe title="${escapeHtml(info.name)} location map" src="${escapeHtml(embedUrl)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" class="map-iframe" allowfullscreen></iframe>`
      : `
        <svg aria-hidden="true" viewBox="0 0 800 500" class="map-svg-bg" preserveAspectRatio="xMidYMid slice">
          <rect width="800" height="500" fill="#F5EBDD" />
          <path d="M0 110 H800 M0 250 H800 M0 385 H800" stroke="#E8DCC8" stroke-width="18" />
          <path d="M160 0 V500 M395 0 V500 M625 0 V500" stroke="#E8DCC8" stroke-width="16" />
          <path d="M0 430 L800 185" stroke="#FFFFFF" stroke-width="10" />
          <path d="M220 0 L540 500" stroke="#FFFFFF" stroke-width="8" />
          <rect x="425" y="130" width="170" height="100" rx="14" fill="#DCE5DA" />
          <rect x="55" y="275" width="85" height="90" rx="12" fill="#DCE5DA" />
          <circle cx="395" cy="250" r="46" fill="#355E3B" fill-opacity="0.12" />
          <circle cx="395" cy="250" r="10" fill="#355E3B" />
        </svg>
        <div class="map-overlay-card">
          <div class="map-pin-badge">${ICONS.mapPin}</div>
          <p class="kicker" style="margin-bottom:0.25rem;">Google Maps Embed Placeholder</p>
          <h3 style="font-size:1.125rem;margin-bottom:0.5rem;">${escapeHtml(info.name)}</h3>
          <p class="card-desc" style="margin-bottom:1rem;">${escapeHtml(loc.mapPlaceholderNote)}</p>
          <a href="${escapeHtml(safeUrl(info.mapsUrl, 'https://maps.google.com/'))}" target="_blank" rel="noreferrer" class="text-link">
            Preview directions link ${ICONS.arrowUpRight}
          </a>
        </div>
      `;

    return `
      <div class="location-grid">
        <div class="location-info-card">
          <div>
            <div class="info-row">
              <span class="info-icon">${ICONS.mapPin}</span>
              <div>
                <h3 style="font-size:1.25rem;margin-bottom:0.35rem;">Find Us</h3>
                <p style="font-size:0.875rem;color:var(--muted-brown);line-height:1.65;">
                  ${escapeHtml(info.addressLine1)}<br />
                  ${escapeHtml(info.addressLine2)}<br />
                  ${escapeHtml(info.country)}
                </p>
              </div>
            </div>
            <div class="info-row">
              <span class="info-icon">${ICONS.clock}</span>
              <div style="width:100%;">
                <h3 style="font-size:1.25rem;">Opening Hours</h3>
                <dl class="hours-list">${hoursHtml}</dl>
                <p style="margin-top:0.75rem;font-size:0.75rem;color:var(--muted-brown);">${escapeHtml(loc.hoursNote)}</p>
              </div>
            </div>
          </div>
          <div style="margin-top:2rem;">
            <a href="${escapeHtml(safeUrl(info.mapsUrl, 'https://maps.google.com/'))}" target="_blank" rel="noreferrer" class="btn btn-md btn-forest">
              Get Directions ${ICONS.arrowUpRight}
            </a>
          </div>
        </div>
        <div class="map-panel">${mapHtml}</div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Page Renderers
     ------------------------------------------------------------------------ */
  function renderHomePage() {
    const c = state.content;
    const popularItems = c.popularSection.itemIds
      .map((id) => c.menuItems.find((item) => item.id === id))
      .filter(Boolean);

    mainEl.innerHTML = `
      <!-- Hero Section -->
      <section class="hero" data-hero-banner="true" data-nav-section="home">
        <div class="hero-bg">
          ${renderImage(c.hero.image, c.hero.imageAlt, 'img-cover', 'eager')}
          <div class="hero-scrim" aria-hidden="true"></div>
        </div>
        <div class="container hero-content">
          <div class="hero-copy">
            <p class="hero-subtitle">${escapeHtml(c.info.name)} · ${escapeHtml(c.hero.subtitle)}</p>
            <h1 class="hero-heading">${escapeHtml(c.hero.heading)}</h1>
            <p class="hero-desc">${escapeHtml(c.hero.description)}</p>
            <div class="hero-actions">
              <button type="button" data-nav="menu" class="btn btn-lg btn-cream">
                ${escapeHtml(c.hero.primaryCta)} ${ICONS.arrowRight}
              </button>
              <button type="button" id="hero-visit-btn" class="btn btn-lg btn-outline-light">
                ${ICONS.mapPin} ${escapeHtml(c.hero.secondaryCta)}
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Introduction / Philosophy Section -->
      <section class="container section-pad" data-nav-section="about">
        <div class="split-grid">
          <div class="split-copy">
            <p class="kicker">${escapeHtml(c.intro.kicker)}</p>
            <h2 class="section-heading" style="margin-bottom:1.5rem;">${escapeHtml(c.intro.heading)}</h2>
            <p class="prose-text" style="margin-bottom:1.25rem;max-width:36rem;">${escapeHtml(c.intro.paragraph1)}</p>
            <p class="prose-text" style="margin-bottom:2rem;max-width:36rem;">${escapeHtml(c.intro.paragraph2)}</p>
            <div>
              <button type="button" data-nav="about" class="text-link">
                ${escapeHtml(c.intro.linkLabel)} ${ICONS.arrowRight}
              </button>
            </div>
          </div>
          <div>
            <div class="media-frame fill-h">
              ${renderImage(c.intro.image, c.intro.imageAlt, 'img-cover', 'lazy')}
            </div>
          </div>
        </div>
      </section>

      <!-- Popular Items -->
      <section class="band-white section-pad" data-nav-section="menu">
        <div class="container">
          <div class="section-header-row">
            <div>
              <p class="kicker">${escapeHtml(c.popularSection.kicker)}</p>
              <h2 class="section-heading">${escapeHtml(c.popularSection.heading)}</h2>
            </div>
            <p class="section-side-note">${escapeHtml(c.popularSection.note)}</p>
          </div>
          <div class="cards-3">
            ${popularItems
              .map(
                (item) => `
                <article class="popular-card">
                  <div class="popular-card-img">
                    ${renderImage(item.image, item.imageAlt, 'img-cover', 'lazy')}
                  </div>
                  <div class="popular-card-body">
                    <div class="card-meta">
                      ${escapeHtml(item.category)}${
                        item.note
                          ? ` <span aria-hidden="true">·</span> <span class="card-meta-accent">${escapeHtml(item.note)}</span>`
                          : ''
                      }
                    </div>
                    <h3 class="card-title">${escapeHtml(item.name)}</h3>
                    <p class="card-desc">${escapeHtml(item.description)}</p>
                    <div class="popular-card-foot">
                      <span class="price-tag">${escapeHtml(item.pricePlaceholder)}</span>
                      <button type="button" data-nav="menu" class="text-link" style="font-size:0.75rem;color:var(--espresso);">
                        View in Menu
                      </button>
                    </div>
                  </div>
                </article>`
              )
              .join('')}
          </div>
          <div style="margin-top:3rem;text-align:center;">
            <button type="button" data-nav="menu" class="btn btn-lg btn-coffee">
              Explore Full Menu ${ICONS.arrowRight}
            </button>
          </div>
        </div>
      </section>

      <!-- Why Choose Us / Brand Promise -->
      <section class="container section-pad">
        <div style="max-width:36rem;margin-bottom:3.5rem;">
          <p class="kicker">${escapeHtml(c.whyChooseUs.kicker)}</p>
          <h2 class="section-heading">${escapeHtml(c.whyChooseUs.heading)}</h2>
        </div>
        <div class="pillars-4">
          ${c.whyChooseUs.items
            .map(
              (item) => `
              <div class="pillar-item">
                <p class="pillar-num">${escapeHtml(item.number)}</p>
                <h3 class="pillar-title">${escapeHtml(item.title)}</h3>
                <p class="pillar-desc">${escapeHtml(item.description)}</p>
              </div>`
            )
            .join('')}
        </div>
      </section>

      <!-- Café Experience Gallery -->
      <section class="band-cream section-pad">
        <div class="container">
          <div class="section-header-row">
            <div>
              <p class="kicker">${escapeHtml(c.gallery.kicker)}</p>
              <h2 class="section-heading">${escapeHtml(c.gallery.heading)}</h2>
            </div>
            <p class="section-side-note">${escapeHtml(c.gallery.note)}</p>
          </div>
          <div class="gallery-grid">
            ${c.gallery.items
              .map(
                (photo, idx) => `
                <figure class="gallery-card ${photo.span === 'span-2' ? 'span-2' : ''}">
                  <button type="button" class="gallery-trigger" data-gallery-index="${idx}" aria-label="View larger photo: ${escapeHtml(photo.caption)}">
                    <div class="gallery-img-wrap">
                      ${renderImage(photo.src, photo.alt, 'img-cover', 'lazy')}
                    </div>
                  </button>
                  <figcaption class="gallery-caption-row">
                    <span>${escapeHtml(photo.caption)}</span>
                    <span class="gallery-caption-hint">View</span>
                  </figcaption>
                </figure>`
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- Customer Reviews -->
      <section class="container section-pad">
        <div class="section-header-row">
          <div>
            <p class="kicker">${escapeHtml(c.reviews.kicker)}</p>
            <h2 class="section-heading">${escapeHtml(c.reviews.heading)}</h2>
          </div>
          <p class="section-side-note-xs">${escapeHtml(c.reviews.note)}</p>
        </div>
        <div class="pillars-3">
          ${c.reviews.items
            .map(
              (rev) => `
              <blockquote class="review-card">
                <p class="review-quote">“${escapeHtml(rev.quote)}”</p>
                <footer class="review-footer">
                  <p class="review-author">${escapeHtml(rev.author)}</p>
                  <p class="review-context">${escapeHtml(rev.context)}</p>
                </footer>
              </blockquote>`
            )
            .join('')}
        </div>
      </section>

      <!-- Location & Visit -->
      <section id="visit-us" class="container" data-nav-section="contact" style="padding-bottom:2rem;scroll-margin-top:6rem;">
        <div style="margin-bottom:2.5rem;">
          <p class="kicker">${escapeHtml(c.locationSection.kicker)}</p>
          <h2 class="section-heading">${escapeHtml(c.locationSection.heading)} · ${escapeHtml(c.info.name)}</h2>
        </div>
        ${renderLocationCard()}
      </section>
    `;

    const visitBtn = document.getElementById('hero-visit-btn');
    if (visitBtn) {
      visitBtn.addEventListener('click', () => {
        const el = document.getElementById('visit-us');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    }
    mainEl.querySelectorAll('[data-gallery-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openLightbox(Number(btn.getAttribute('data-gallery-index')), btn);
      });
    });
    attachImageFallbacks(mainEl);
  }

  function renderAboutPage() {
    const a = state.content.about;
    mainEl.innerHTML = `
      <section class="container page-header-pad">
        <div style="max-width:48rem;">
          <p class="kicker">${escapeHtml(a.kicker)}</p>
          <h1 class="page-title">${escapeHtml(a.heading)}</h1>
          <p class="page-intro">${escapeHtml(a.intro)}</p>
        </div>
      </section>

      <section class="container" data-hero-banner="true">
        <div class="about-hero-img">
          ${renderImage(a.heroImage, a.heroImageAlt, 'img-cover', 'eager')}
        </div>
      </section>

      <section class="container" style="padding-bottom:5.5rem;">
        <div class="split-story">
          <div>
            <h2 class="section-heading" style="margin-bottom:1rem;">${escapeHtml(a.storyHeading)}</h2>
            <p style="font-size:0.875rem;color:var(--muted-brown);">${escapeHtml(a.storyNote)}</p>
          </div>
          <div class="prose-stack prose-text">
            ${a.storyParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
          </div>
        </div>
      </section>

      <section class="band-cream section-pad">
        <div class="container">
          <div class="two-col-cards">
            <div class="surface-card">
              <p class="kicker">Our Mission</p>
              <h2 class="section-heading" style="font-size:1.75rem;margin-bottom:1rem;">${escapeHtml(a.missionHeading)}</h2>
              <p class="prose-text">${escapeHtml(a.missionText)}</p>
            </div>
            <div class="surface-card">
              <p class="kicker">Our Vision</p>
              <h2 class="section-heading" style="font-size:1.75rem;margin-bottom:1rem;">${escapeHtml(a.visionHeading)}</h2>
              <p class="prose-text">${escapeHtml(a.visionText)}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="container section-pad">
        <div style="max-width:36rem;margin-bottom:3rem;">
          <p class="kicker">${escapeHtml(a.valuesKicker)}</p>
          <h2 class="section-heading">${escapeHtml(a.valuesHeading)}</h2>
        </div>
        <div class="pillars-3">
          ${a.values
            .map(
              (v) => `
              <div class="pillar-item">
                <p class="pillar-num">${escapeHtml(v.number)}</p>
                <h3 class="pillar-title">${escapeHtml(v.title)}</h3>
                <p class="pillar-desc">${escapeHtml(v.description)}</p>
              </div>`
            )
            .join('')}
        </div>
      </section>

      <section class="band-white section-pad">
        <div class="container about-feature-stack">
          <div class="split-grid">
            <div class="media-frame fill-h">
              ${renderImage(a.qualityImage, a.qualityImageAlt, 'img-cover', 'lazy')}
            </div>
            <div class="split-copy">
              <p class="kicker">${escapeHtml(a.qualityKicker)}</p>
              <h2 class="section-heading" style="margin-bottom:1.25rem;">${escapeHtml(a.qualityHeading)}</h2>
              <p class="prose-text" style="margin-bottom:1rem;">${escapeHtml(a.qualityParagraph1)}</p>
              <p class="prose-text">${escapeHtml(a.qualityParagraph2)}</p>
            </div>
          </div>
          <div class="split-grid">
            <div class="split-copy order-mobile-2">
              <p class="kicker">${escapeHtml(a.commitmentKicker)}</p>
              <h2 class="section-heading" style="margin-bottom:1.25rem;">${escapeHtml(a.commitmentHeading)}</h2>
              <p class="prose-text" style="margin-bottom:2rem;">${escapeHtml(a.commitmentText)}</p>
              <div class="hero-actions">
                <button type="button" data-nav="menu" class="btn btn-md btn-coffee">
                  Browse Our Menu ${ICONS.arrowRight}
                </button>
                <button type="button" data-nav="contact" class="btn btn-md btn-outline-coffee">
                  Get in Touch
                </button>
              </div>
            </div>
            <div class="media-frame fill-h order-mobile-1">
              ${renderImage(a.commitmentImage, a.commitmentImageAlt, 'img-cover', 'lazy')}
            </div>
          </div>
        </div>
      </section>
    `;
    attachImageFallbacks(mainEl);
  }

  function renderMenuPage() {
    const c = state.content;
    const selected = state.selectedMenuCategory;
    const highlighted =
      selected === 'All' ? state.activeScrollCategory || 'All' : selected;

    const getCount = (cat) =>
      cat === 'All'
        ? c.menuItems.length
        : c.menuItems.filter((item) => item.category === cat).length;

    const categoriesToShow = selected === 'All' ? MENU_CATEGORIES : [selected];

    const tabsHtml = ['All', ...MENU_CATEGORIES]
      .map(
        (cat) => `
        <button type="button" role="tab" aria-selected="${highlighted === cat}" data-menu-tab="${escapeHtml(cat)}" class="menu-tab-btn${highlighted === cat ? ' is-active' : ''}">
          ${escapeHtml(cat)} <span class="menu-tab-count">${getCount(cat)}</span>
        </button>`
      )
      .join('');

    const sectionsHtml = categoriesToShow
      .map((cat) => {
        const items = c.menuItems.filter((item) => item.category === cat);
        if (items.length === 0) return '';
        return `
          <div id="cat-${slugify(cat)}" class="menu-category-section" data-menu-section="${escapeHtml(cat)}">
            <div class="menu-category-head">
              <h2 class="section-heading" style="font-size:1.75rem;">${escapeHtml(cat)}</h2>
              <span class="tabular-nums" style="font-size:0.75rem;color:var(--muted-brown);white-space:nowrap;">
                ${items.length} ${items.length === 1 ? 'item' : 'items'}
              </span>
            </div>
            <div class="menu-items-grid">
              ${items
                .map(
                  (item) => `
                  <article class="menu-item-card">
                    <div class="menu-item-img">
                      ${renderImage(item.image, item.imageAlt, 'img-cover', 'lazy')}
                    </div>
                    <div style="flex:1;min-width:0;display:flex;flex-direction:column;">
                      <div class="menu-item-top">
                        <h3 class="menu-item-title">${escapeHtml(item.name)}</h3>
                        <span class="price-tag">${escapeHtml(item.pricePlaceholder)}</span>
                      </div>
                      ${item.note ? `<p class="menu-item-note">${escapeHtml(item.note)}</p>` : ''}
                      <p class="card-desc" style="margin-bottom:0;">${escapeHtml(item.description)}</p>
                    </div>
                  </article>`
                )
                .join('')}
            </div>
          </div>`;
      })
      .join('');

    mainEl.innerHTML = `
      <section class="container page-header-pad" style="padding-bottom:1.75rem;">
        <div style="max-width:42rem;">
          <p class="kicker">${escapeHtml(c.menuPage.kicker)}</p>
          <h1 class="page-title">${escapeHtml(c.menuPage.heading)}</h1>
          <p class="page-intro">${escapeHtml(c.menuPage.intro)}</p>
        </div>
      </section>

      <div class="menu-filter-bar">
        <div class="container">
          <div class="menu-tabs" role="tablist" aria-label="Filter menu by category">
            ${tabsHtml}
          </div>
        </div>
      </div>

      <section class="container" style="padding-bottom:4rem;">
        ${
          sectionsHtml ||
          `<div class="surface-card" style="text-align:center;padding:3rem 1.5rem;">
            <h2 style="font-size:1.35rem;margin-bottom:0.5rem;">No items in this category yet</h2>
            <p style="font-size:0.875rem;color:var(--muted-brown);margin-bottom:1.25rem;">Try another category or add new dishes inside the Admin Editor.</p>
            <button type="button" data-menu-tab="All" class="btn btn-md btn-coffee">Show All Categories</button>
          </div>`
        }
        <div class="menu-banner">
          <div>
            <h2 style="font-size:1.35rem;margin-bottom:0.35rem;">${escapeHtml(c.menuPage.footerHeading)}</h2>
            <p style="font-size:0.875rem;color:var(--muted-brown);">${escapeHtml(c.menuPage.footerText)}</p>
          </div>
          <button type="button" data-nav="contact" class="btn btn-md btn-forest">Contact Us</button>
        </div>
      </section>
    `;

    mainEl.querySelectorAll('[data-menu-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedMenuCategory = btn.getAttribute('data-menu-tab');
        state.activeScrollCategory =
          state.selectedMenuCategory === 'All' ? null : state.selectedMenuCategory;
        renderMenuPage();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    attachImageFallbacks(mainEl);
  }

  function validateContact(vals) {
    const errs = {};
    if (vals.name.trim().length < 2) errs.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(vals.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (vals.phone.trim() && !/^[+\d\s()-]{7,20}$/.test(vals.phone.trim())) {
      errs.phone = 'Please enter a valid phone number or leave it blank.';
    }
    if (vals.subject.trim().length < 3) errs.subject = 'Please add a brief subject for your inquiry.';
    if (vals.message.trim().length < 10) errs.message = 'Please write at least 10 characters in your message.';
    return errs;
  }

  function renderContactPage() {
    const info = state.content.info;
    const cp = state.content.contactPage;
    const v = state.contactValues;
    const e = state.contactErrors;
    const st = state.contactSubmitState;

    const waDigits = String(info.whatsappNumber || '').replace(/\D/g, '');
    const waConfigured = waDigits.length >= 7 && !/^0+$/.test(waDigits);
    const directWaHref = waConfigured
      ? `https://wa.me/${escapeHtml(waDigits)}?text=${encodeURIComponent(
          `Hello ${info.name}, I have a question about visiting.`
        )}`
      : '#contact';

    const errHtml = (field) =>
      e[field]
        ? `<p class="field-error" id="contact-${field}-error">${ICONS.alert}<span>${escapeHtml(e[field])}</span></p>`
        : '';

    let statusHtml = '';
    if (st.kind === 'error') {
      statusHtml = `<div role="alert" class="alert-box is-error"><div class="alert-row">${ICONS.alert}<span>${escapeHtml(st.message)}</span></div></div>`;
    } else if (st.kind === 'needs-endpoint') {
      statusHtml = `
        <div role="status" class="alert-box is-info">
          <div class="alert-row">
            <span style="color:var(--coffee);flex-shrink:0;">${ICONS.info}</span>
            <div>
              <p style="font-weight:600;margin-bottom:0.25rem;">Form validated — not yet connected to a live email service</p>
              <p style="color:var(--muted-brown);">Your message was not submitted automatically because no form endpoint is configured yet. Use one of the options below to send your drafted inquiry directly:</p>
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;padding-top:0.25rem;">
            <a href="${escapeHtml(st.mailtoHref)}" class="btn btn-sm btn-coffee">${ICONS.mail} Open Email Draft</a>
            ${
              waConfigured
                ? `<a href="${escapeHtml(st.whatsappHref)}" target="_blank" rel="noreferrer" class="btn btn-sm btn-forest">${ICONS.message} Send via WhatsApp</a>`
                : `<span style="font-size:0.75rem;color:var(--muted-brown);align-self:center;">Set your real WhatsApp number in Admin to enable WhatsApp drafts.</span>`
            }
          </div>
        </div>
      `;
    } else if (st.kind === 'sent') {
      statusHtml = `<div role="status" class="alert-box is-success"><div class="alert-row">${ICONS.check}<span>Thank you — your message has been received. We will reply as soon as possible.</span></div></div>`;
    }

    mainEl.innerHTML = `
      <section class="container page-header-pad" style="padding-bottom:2.5rem;">
        <div style="max-width:42rem;">
          <p class="kicker">${escapeHtml(cp.kicker)}</p>
          <h1 class="page-title">${escapeHtml(cp.heading)}</h1>
          <p class="page-intro">${escapeHtml(cp.intro)}</p>
        </div>
      </section>

      <section class="container" style="padding-bottom:5rem;">
        <div class="contact-grid">
          <div class="surface-card" style="display:flex;flex-direction:column;gap:1.75rem;">
            <div>
              <h2 style="font-size:1.5rem;margin-bottom:0.25rem;">${escapeHtml(info.name)}</h2>
              <p style="font-size:0.875rem;color:var(--muted-brown);">Editable business contact details</p>
            </div>
            <div style="display:flex;flex-direction:column;gap:1.25rem;font-size:0.875rem;">
              <div class="info-row">
                <span class="info-icon">${ICONS.phone}</span>
                <div>
                  <p style="font-weight:600;margin-bottom:0.15rem;">Phone</p>
                  <a href="${escapeHtml(safeUrl(info.phoneHref, '#'))}" class="tabular-nums" style="color:var(--muted-brown);">${escapeHtml(info.phone)}</a>
                </div>
              </div>
              <div class="info-row" style="border-top:0;padding-top:0;margin-top:0;">
                <span class="info-icon">${ICONS.mail}</span>
                <div>
                  <p style="font-weight:600;margin-bottom:0.15rem;">Email</p>
                  <a href="mailto:${escapeHtml(info.email)}" style="color:var(--muted-brown);word-break:break-all;">${escapeHtml(info.email)}</a>
                </div>
              </div>
              <div class="info-row" style="border-top:0;padding-top:0;margin-top:0;">
                <span class="info-icon">${ICONS.mapPin}</span>
                <div>
                  <p style="font-weight:600;margin-bottom:0.15rem;">Address</p>
                  <p style="color:var(--muted-brown);line-height:1.6;">
                    ${escapeHtml(info.addressLine1)}<br />
                    ${escapeHtml(info.addressLine2)}<br />
                    ${escapeHtml(info.country)}
                  </p>
                </div>
              </div>
              <div class="info-row">
                <span class="info-icon">${ICONS.clock}</span>
                <div style="width:100%;">
                  <p style="font-weight:600;">Opening Hours</p>
                  <dl class="hours-list">
                    ${info.hours.map((h) => `<div class="hours-row"><dt>${escapeHtml(h.days)}</dt><dd>${escapeHtml(h.hours)}</dd></div>`).join('')}
                  </dl>
                </div>
              </div>
            </div>
            <div style="padding-top:1rem;border-top:1px solid var(--beige);display:flex;flex-direction:column;gap:0.75rem;">
              ${
                waConfigured
                  ? `<a href="${directWaHref}" target="_blank" rel="noreferrer" class="btn btn-md btn-forest" style="width:100%;">
                      ${ICONS.message} Message on WhatsApp
                    </a>
                    <p style="font-size:0.75rem;color:var(--muted-brown);text-align:center;">WhatsApp: ${escapeHtml(info.whatsappDisplay)}</p>`
                  : `<button type="button" id="wa-placeholder-btn" class="btn btn-md btn-outline-coffee" style="width:100%;">
                      ${ICONS.message} WhatsApp Placeholder (${escapeHtml(info.whatsappDisplay)})
                    </button>
                    <p id="wa-placeholder-note" style="font-size:0.75rem;color:var(--muted-brown);text-align:center;">Add your real WhatsApp digits in Admin → Business &amp; Contact to activate direct chat.</p>`
              }
            </div>
            <div style="padding-top:1rem;border-top:1px solid var(--beige);">
              <p class="kicker" style="color:var(--muted-brown);margin-bottom:0.75rem;">Social Media</p>
              <div class="social-links-row">
                ${info.socials
                  .map(
                    (s) =>
                      `<a href="${escapeHtml(safeUrl(s.href, 'https://instagram.com/'))}" target="_blank" rel="noreferrer" class="social-inline">${escapeHtml(s.label)} ${ICONS.arrowUpRight}</a>`
                  )
                  .join('')}
              </div>
            </div>
          </div>

          <div class="surface-card">
            <h2 class="section-heading" style="margin-bottom:0.5rem;">${escapeHtml(cp.formHeading)}</h2>
            <p style="font-size:0.875rem;color:var(--muted-brown);margin-bottom:1.75rem;line-height:1.6;">${escapeHtml(cp.formNote)}</p>
            <form id="contact-form" novalidate style="display:flex;flex-direction:column;gap:1.25rem;">
              <div class="form-grid-2">
                <div>
                  <label class="field-label" for="contact-name">Full Name *</label>
                  <input id="contact-name" name="name" type="text" required value="${escapeHtml(v.name)}" placeholder="Your name" aria-invalid="${e.name ? 'true' : 'false'}"${e.name ? ' aria-describedby="contact-name-error"' : ''} class="field-input${e.name ? ' is-error' : ''}" />
                  ${errHtml('name')}
                </div>
                <div>
                  <label class="field-label" for="contact-email">Email Address *</label>
                  <input id="contact-email" name="email" type="email" required value="${escapeHtml(v.email)}" placeholder="you@example.com" aria-invalid="${e.email ? 'true' : 'false'}"${e.email ? ' aria-describedby="contact-email-error"' : ''} class="field-input${e.email ? ' is-error' : ''}" />
                  ${errHtml('email')}
                </div>
              </div>
              <div class="form-grid-2">
                <div>
                  <label class="field-label" for="contact-phone">Phone Number</label>
                  <input id="contact-phone" name="phone" type="tel" value="${escapeHtml(v.phone)}" placeholder="Optional" aria-invalid="${e.phone ? 'true' : 'false'}"${e.phone ? ' aria-describedby="contact-phone-error"' : ''} class="field-input${e.phone ? ' is-error' : ''}" />
                  ${errHtml('phone')}
                </div>
                <div>
                  <label class="field-label" for="contact-subject">Subject *</label>
                  <input id="contact-subject" name="subject" type="text" required value="${escapeHtml(v.subject)}" placeholder="General inquiry, table question, etc." aria-invalid="${e.subject ? 'true' : 'false'}"${e.subject ? ' aria-describedby="contact-subject-error"' : ''} class="field-input${e.subject ? ' is-error' : ''}" />
                  ${errHtml('subject')}
                </div>
              </div>
              <div>
                <label class="field-label" for="contact-message">Message *</label>
                <textarea id="contact-message" name="message" rows="5" required placeholder="Write your question or note here..." aria-invalid="${e.message ? 'true' : 'false'}"${e.message ? ' aria-describedby="contact-message-error"' : ''} class="field-input${e.message ? ' is-error' : ''}">${escapeHtml(v.message)}</textarea>
                ${errHtml('message')}
              </div>
              ${statusHtml}
              <div>
                <button type="submit" class="btn btn-lg btn-coffee"${st.kind === 'submitting' ? ' disabled' : ''}>
                  ${st.kind === 'submitting' ? 'Sending...' : 'Validate & Send Message'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section class="container" style="padding-bottom:2rem;">
        <div style="margin-bottom:2.5rem;">
          <p class="kicker">Directions</p>
          <h2 class="section-heading">Find Us on the Map</h2>
        </div>
        ${renderLocationCard()}
      </section>
    `;

    const waBtn = document.getElementById('wa-placeholder-btn');
    if (waBtn) {
      waBtn.addEventListener('click', () => {
        const note = document.getElementById('wa-placeholder-note');
        if (note) {
          note.innerHTML =
            'WhatsApp chat is not active yet. Enter your real number (with country code, digits only) in <button type="button" id="wa-open-admin" style="text-decoration:underline;font-weight:600;color:var(--coffee);background:none;border:0;padding:0;cursor:pointer;">Admin → Business &amp; Contact</button> to enable it.';
          note.setAttribute('role', 'status');
          note.style.color = 'var(--espresso)';
          const openAdminBtn = document.getElementById('wa-open-admin');
          if (openAdminBtn) {
            openAdminBtn.addEventListener('click', () => {
              state.adminTab = 'business';
              navigate('admin');
            });
          }
        }
      });
    }

    const form = document.getElementById('contact-form');
    if (form) {
      form.querySelectorAll('input, textarea').forEach((input) => {
        input.addEventListener('input', () => {
          state.contactValues[input.name] = input.value;
          if (state.contactErrors[input.name]) {
            delete state.contactErrors[input.name];
            input.classList.remove('is-error');
            input.setAttribute('aria-invalid', 'false');
            input.removeAttribute('aria-describedby');
            const errEl = document.getElementById(`contact-${input.name}-error`);
            if (errEl) errEl.remove();
          }
        });
      });

      form.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const errs = validateContact(state.contactValues);
        state.contactErrors = errs;
        if (Object.keys(errs).length > 0) {
          state.contactSubmitState = {
            kind: 'error',
            message: 'Please review the highlighted fields before continuing.',
          };
          renderContactPage();
          return;
        }

        const vals = state.contactValues;
        const body = [
          `Name: ${vals.name.trim()}`,
          `Email: ${vals.email.trim()}`,
          vals.phone.trim() ? `Phone: ${vals.phone.trim()}` : '',
          '',
          vals.message.trim(),
        ]
          .filter(Boolean)
          .join('\n');

        const endpoint = String(info.contactFormEndpoint || '').trim();
        if (!endpoint) {
          state.contactSubmitState = {
            kind: 'needs-endpoint',
            mailtoHref: `mailto:${info.email}?subject=${encodeURIComponent(vals.subject.trim())}&body=${encodeURIComponent(body)}`,
            whatsappHref: `https://wa.me/${waDigits}?text=${encodeURIComponent(`${vals.subject.trim()}\n\n${body}`)}`,
          };
          renderContactPage();
          return;
        }

        try {
          state.contactSubmitState = { kind: 'submitting' };
          renderContactPage();
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(vals),
          });
          if (!res.ok) throw new Error('Request failed');
          state.contactValues = { name: '', email: '', phone: '', subject: '', message: '' };
          state.contactSubmitState = { kind: 'sent' };
        } catch {
          state.contactSubmitState = {
            kind: 'error',
            message: 'We could not send your message right now. Please try emailing or messaging us directly.',
          };
        }
        renderContactPage();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Admin Studio Renderer (Passwordless Setup Mode)
     ------------------------------------------------------------------------ */
  function renderImagePicker(bindPath, label, value) {
    const chips = IMAGE_PRESETS.map(
      (p) =>
        `<button type="button" data-img-preset="${escapeHtml(p.url)}" data-target-path="${escapeHtml(bindPath)}" class="preset-chip${value === p.url ? ' is-active' : ''}">${escapeHtml(p.label)}</button>`
    ).join('');
    return `
      <div>
        <label class="admin-label">${escapeHtml(label)}</label>
        <div class="img-picker-row">
          <div class="img-picker-thumb">${renderImage(value, label, 'img-cover', 'lazy')}</div>
          <div style="flex:1;width:100%;">
            <input type="text" data-bind="${escapeHtml(bindPath)}" value="${escapeHtml(value)}" placeholder="assets/... or https://..." class="field-input" />
            <div class="preset-chips">${chips}</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderAdminPanelBody() {
    const c = state.content;
    const tab = state.adminTab;

    if (tab === 'business') {
      return `
        <div class="admin-card">
          <h2 style="font-size:1.5rem;">Brand Identity</h2>
          <div class="form-grid-2">
            <div><label class="admin-label">Café Name</label><input type="text" data-bind="info.name" value="${escapeHtml(c.info.name)}" class="field-input" /></div>
            <div><label class="admin-label">Tagline</label><input type="text" data-bind="info.tagline" value="${escapeHtml(c.info.tagline)}" class="field-input" /></div>
          </div>
          <div><label class="admin-label">Short Description (Footer)</label><textarea rows="3" data-bind="info.shortDescription" class="field-input">${escapeHtml(c.info.shortDescription)}</textarea></div>
        </div>

        <div class="admin-card">
          <h2 style="font-size:1.5rem;">Contact &amp; Address</h2>
          <div class="form-grid-2">
            <div><label class="admin-label">Phone Display</label><input type="text" data-bind="info.phone" value="${escapeHtml(c.info.phone)}" class="field-input" /></div>
            <div><label class="admin-label">Phone Link (tel:...)</label><input type="text" data-bind="info.phoneHref" value="${escapeHtml(c.info.phoneHref)}" class="field-input" /></div>
            <div><label class="admin-label">Email Address</label><input type="email" data-bind="info.email" value="${escapeHtml(c.info.email)}" class="field-input" /></div>
            <div><label class="admin-label">WhatsApp Number (digits only)</label><input type="text" data-bind="info.whatsappNumber" value="${escapeHtml(c.info.whatsappNumber)}" class="field-input" /></div>
            <div><label class="admin-label">WhatsApp Display Text</label><input type="text" data-bind="info.whatsappDisplay" value="${escapeHtml(c.info.whatsappDisplay)}" class="field-input" /></div>
            <div><label class="admin-label">Google Maps Directions URL</label><input type="url" data-bind="info.mapsUrl" value="${escapeHtml(c.info.mapsUrl)}" class="field-input" /></div>
            <div><label class="admin-label">Street Address Line 1</label><input type="text" data-bind="info.addressLine1" value="${escapeHtml(c.info.addressLine1)}" class="field-input" /></div>
            <div><label class="admin-label">City &amp; Postal Code Line 2</label><input type="text" data-bind="info.addressLine2" value="${escapeHtml(c.info.addressLine2)}" class="field-input" /></div>
            <div><label class="admin-label">Country</label><input type="text" data-bind="info.country" value="${escapeHtml(c.info.country)}" class="field-input" /></div>
            <div><label class="admin-label">Live Google Maps Embed URL (optional)</label><input type="url" data-bind="info.mapsEmbedUrl" value="${escapeHtml(c.info.mapsEmbedUrl)}" placeholder="https://www.google.com/maps/embed?pb=..." class="field-input" /></div>
          </div>
          <div><label class="admin-label">Contact Form Endpoint URL (optional)</label><input type="url" data-bind="info.contactFormEndpoint" value="${escapeHtml(c.info.contactFormEndpoint)}" placeholder="Leave blank for draft-only validation" class="field-input" /></div>
        </div>

        <div class="admin-card">
          <div class="admin-card-head">
            <h2 style="font-size:1.5rem;">Opening Hours</h2>
            <button type="button" data-action="add-hour" class="btn btn-sm btn-forest">${ICONS.plus} Add Row</button>
          </div>
          ${c.info.hours
            .map(
              (h, idx) => `
              <div class="admin-row-3 admin-row-hours">
                <input type="text" data-bind="info.hours.${idx}.days" value="${escapeHtml(h.days)}" class="field-input" />
                <input type="text" data-bind="info.hours.${idx}.hours" value="${escapeHtml(h.hours)}" class="field-input" />
                <button type="button" data-action="remove-hour" data-index="${idx}" class="icon-danger-btn" aria-label="Remove hours row">${ICONS.trash}</button>
              </div>`
            )
            .join('')}
        </div>

        <div class="admin-card">
          <div class="admin-card-head">
            <h2 style="font-size:1.5rem;">Social Media Links</h2>
            <button type="button" data-action="add-social" class="btn btn-sm btn-forest">${ICONS.plus} Add Link</button>
          </div>
          ${c.info.socials
            .map(
              (s, idx) => `
              <div class="admin-row-3 admin-row-socials">
                <input type="text" data-bind="info.socials.${idx}.label" value="${escapeHtml(s.label)}" placeholder="Label" class="field-input" />
                <input type="text" data-bind="info.socials.${idx}.handle" value="${escapeHtml(s.handle)}" placeholder="@handle" class="field-input" />
                <input type="url" data-bind="info.socials.${idx}.href" value="${escapeHtml(s.href)}" placeholder="https://..." class="field-input" />
                <button type="button" data-action="remove-social" data-index="${idx}" class="icon-danger-btn" aria-label="Remove social link">${ICONS.trash}</button>
              </div>`
            )
            .join('')}
        </div>
      `;
    }

    if (tab === 'home') {
      return `
        <div class="admin-card">
          <h2 style="font-size:1.5rem;">Hero Banner</h2>
          <div class="form-grid-2">
            <div><label class="admin-label">Small Subtitle</label><input type="text" data-bind="hero.subtitle" value="${escapeHtml(c.hero.subtitle)}" class="field-input" /></div>
            <div><label class="admin-label">Main Headline</label><input type="text" data-bind="hero.heading" value="${escapeHtml(c.hero.heading)}" class="field-input" /></div>
          </div>
          <div><label class="admin-label">Hero Description</label><textarea rows="3" data-bind="hero.description" class="field-input">${escapeHtml(c.hero.description)}</textarea></div>
          <div class="form-grid-2">
            <div><label class="admin-label">Primary Button Label</label><input type="text" data-bind="hero.primaryCta" value="${escapeHtml(c.hero.primaryCta)}" class="field-input" /></div>
            <div><label class="admin-label">Secondary Button Label</label><input type="text" data-bind="hero.secondaryCta" value="${escapeHtml(c.hero.secondaryCta)}" class="field-input" /></div>
          </div>
          ${renderImagePicker('hero.image', 'Hero Background Image', c.hero.image)}
        </div>

        <div class="admin-card">
          <h2 style="font-size:1.5rem;">Philosophy / Intro Section</h2>
          <div class="form-grid-2">
            <div><label class="admin-label">Kicker</label><input type="text" data-bind="intro.kicker" value="${escapeHtml(c.intro.kicker)}" class="field-input" /></div>
            <div><label class="admin-label">Story Link Label</label><input type="text" data-bind="intro.linkLabel" value="${escapeHtml(c.intro.linkLabel)}" class="field-input" /></div>
          </div>
          <div><label class="admin-label">Heading</label><input type="text" data-bind="intro.heading" value="${escapeHtml(c.intro.heading)}" class="field-input" /></div>
          <div><label class="admin-label">Paragraph 1</label><textarea rows="3" data-bind="intro.paragraph1" class="field-input">${escapeHtml(c.intro.paragraph1)}</textarea></div>
          <div><label class="admin-label">Paragraph 2</label><textarea rows="2" data-bind="intro.paragraph2" class="field-input">${escapeHtml(c.intro.paragraph2)}</textarea></div>
          ${renderImagePicker('intro.image', 'Introduction Photo', c.intro.image)}
        </div>

        <div class="admin-card">
          <h2 style="font-size:1.5rem;">Why Choose Us / Brand Promise</h2>
          <div class="form-grid-2">
            <div><label class="admin-label">Section Kicker</label><input type="text" data-bind="whyChooseUs.kicker" value="${escapeHtml(c.whyChooseUs.kicker)}" class="field-input" /></div>
            <div><label class="admin-label">Section Heading</label><input type="text" data-bind="whyChooseUs.heading" value="${escapeHtml(c.whyChooseUs.heading)}" class="field-input" /></div>
          </div>
          ${c.whyChooseUs.items
            .map(
              (w, idx) => `
              <div class="admin-subcard">
                <div class="admin-row-3 admin-row-pillar">
                  <input type="text" data-bind="whyChooseUs.items.${idx}.number" value="${escapeHtml(w.number)}" class="field-input" />
                  <input type="text" data-bind="whyChooseUs.items.${idx}.title" value="${escapeHtml(w.title)}" class="field-input" />
                </div>
                <textarea rows="2" data-bind="whyChooseUs.items.${idx}.description" class="field-input">${escapeHtml(w.description)}</textarea>
              </div>`
            )
            .join('')}
        </div>

        <div class="admin-card">
          <div class="admin-card-head">
            <h2 style="font-size:1.5rem;">Café Experience Gallery</h2>
            <button type="button" data-action="add-gallery" class="btn btn-sm btn-forest">${ICONS.plus} Add Photo</button>
          </div>
          ${c.gallery.items
            .map(
              (g, idx) => `
              <div class="admin-subcard">
                <div class="admin-card-head">
                  <span style="font-size:0.75rem;font-weight:600;color:var(--muted-brown);">Gallery Item #${idx + 1}</span>
                  <button type="button" data-action="remove-gallery" data-index="${idx}" class="icon-danger-btn">${ICONS.trash} Remove</button>
                </div>
                <input type="text" data-bind="gallery.items.${idx}.caption" value="${escapeHtml(g.caption)}" placeholder="Caption" class="field-input" />
                ${renderImagePicker(`gallery.items.${idx}.src`, 'Image Source', g.src)}
              </div>`
            )
            .join('')}
        </div>
      `;
    }

    if (tab === 'about') {
      return `
        <div class="admin-card">
          <h2 style="font-size:1.5rem;">About Header &amp; Story</h2>
          <div><label class="admin-label">Page Heading</label><input type="text" data-bind="about.heading" value="${escapeHtml(c.about.heading)}" class="field-input" /></div>
          <div><label class="admin-label">Opening Summary</label><textarea rows="3" data-bind="about.intro" class="field-input">${escapeHtml(c.about.intro)}</textarea></div>
          ${renderImagePicker('about.heroImage', 'About Hero Image', c.about.heroImage)}
          <div style="padding-top:0.75rem;border-top:1px solid var(--cream);display:flex;flex-direction:column;gap:0.75rem;">
            <div class="admin-card-head">
              <label class="admin-label" style="margin:0;">Story Paragraphs</label>
              <button type="button" data-action="add-story-p" class="btn btn-sm btn-forest">${ICONS.plus} Add Paragraph</button>
            </div>
            ${c.about.storyParagraphs
              .map(
                (p, idx) => `
                <div style="display:flex;gap:0.5rem;align-items:flex-start;">
                  <textarea rows="3" data-bind="about.storyParagraphs.${idx}" class="field-input">${escapeHtml(p)}</textarea>
                  <button type="button" data-action="remove-story-p" data-index="${idx}" class="icon-danger-btn" aria-label="Remove paragraph">${ICONS.trash}</button>
                </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="admin-card">
          <h2 style="font-size:1.5rem;">Mission &amp; Vision</h2>
          <div class="form-grid-2">
            <div style="display:flex;flex-direction:column;gap:0.75rem;">
              <label class="admin-label">Mission Heading</label>
              <input type="text" data-bind="about.missionHeading" value="${escapeHtml(c.about.missionHeading)}" class="field-input" />
              <label class="admin-label">Mission Text</label>
              <textarea rows="3" data-bind="about.missionText" class="field-input">${escapeHtml(c.about.missionText)}</textarea>
            </div>
            <div style="display:flex;flex-direction:column;gap:0.75rem;">
              <label class="admin-label">Vision Heading</label>
              <input type="text" data-bind="about.visionHeading" value="${escapeHtml(c.about.visionHeading)}" class="field-input" />
              <label class="admin-label">Vision Text</label>
              <textarea rows="3" data-bind="about.visionText" class="field-input">${escapeHtml(c.about.visionText)}</textarea>
            </div>
          </div>
        </div>

        <div class="admin-card">
          <h2 style="font-size:1.5rem;">Fresh Ingredients &amp; Brand Promise</h2>
          <div><label class="admin-label">Ingredients Heading</label><input type="text" data-bind="about.qualityHeading" value="${escapeHtml(c.about.qualityHeading)}" class="field-input" /></div>
          <textarea rows="2" data-bind="about.qualityParagraph1" class="field-input">${escapeHtml(c.about.qualityParagraph1)}</textarea>
          ${renderImagePicker('about.qualityImage', 'Ingredients Image', c.about.qualityImage)}
          <div style="padding-top:1rem;border-top:1px solid var(--cream);display:flex;flex-direction:column;gap:0.75rem;">
            <label class="admin-label">Commitment Heading</label>
            <input type="text" data-bind="about.commitmentHeading" value="${escapeHtml(c.about.commitmentHeading)}" class="field-input" />
            <textarea rows="3" data-bind="about.commitmentText" class="field-input">${escapeHtml(c.about.commitmentText)}</textarea>
            ${renderImagePicker('about.commitmentImage', 'Commitment Image', c.about.commitmentImage)}
          </div>
        </div>
      `;
    }

    if (tab === 'menu') {
      const filtered =
        state.adminMenuFilter === 'All'
          ? c.menuItems
          : c.menuItems.filter((item) => item.category === state.adminMenuFilter);

      return `
        <div class="admin-card">
          <h2 style="font-size:1.5rem;">Menu Page Header</h2>
          <div class="form-grid-2">
            <div><label class="admin-label">Page Heading</label><input type="text" data-bind="menuPage.heading" value="${escapeHtml(c.menuPage.heading)}" class="field-input" /></div>
            <div><label class="admin-label">Pricing Note (Footer Banner)</label><input type="text" data-bind="menuPage.footerText" value="${escapeHtml(c.menuPage.footerText)}" class="field-input" /></div>
          </div>
          <div><label class="admin-label">Intro Text</label><textarea rows="2" data-bind="menuPage.intro" class="field-input">${escapeHtml(c.menuPage.intro)}</textarea></div>
        </div>

        <div class="admin-card">
          <div class="admin-card-head">
            <div>
              <h2 style="font-size:1.5rem;">Menu Items (${c.menuItems.length})</h2>
              <p style="font-size:0.75rem;color:var(--muted-brown);margin-top:0.2rem;">Toggle the star button to feature an item in Popular Favourites on the Home page.</p>
            </div>
            <button type="button" data-action="add-menu-item" class="btn btn-md btn-forest">${ICONS.plus} Add Menu Item</button>
          </div>
          <div class="menu-tabs" style="padding-block:0;">
            ${['All', ...MENU_CATEGORIES]
              .map(
                (cat) =>
                  `<button type="button" data-admin-menu-filter="${escapeHtml(cat)}" class="menu-tab-btn${state.adminMenuFilter === cat ? ' is-active' : ''}" style="font-size:0.75rem;padding:0.35rem 0.85rem;">${escapeHtml(cat)}</button>`
              )
              .join('')}
          </div>
          ${filtered
            .map((item) => {
              const realIdx = c.menuItems.findIndex((m) => m.id === item.id);
              const isFeatured = c.popularSection.itemIds.includes(item.id);
              return `
                <div class="admin-subcard" style="gap:1rem;">
                  <div class="admin-card-head">
                    <button type="button" data-action="toggle-popular" data-item-id="${escapeHtml(item.id)}" class="btn btn-sm ${isFeatured ? 'btn-forest' : 'btn-outline-coffee'}">
                      ${isFeatured ? ICONS.starFilled : ICONS.star} ${isFeatured ? 'Featured on Home' : 'Feature on Home'}
                    </button>
                    <button type="button" data-action="delete-menu-item" data-item-id="${escapeHtml(item.id)}" class="icon-danger-btn">${ICONS.trash} Delete Item</button>
                  </div>
                  <div class="admin-row-3 admin-row-menu">
                    <div><label class="admin-label">Item Name</label><input type="text" data-bind="menuItems.${realIdx}.name" value="${escapeHtml(item.name)}" class="field-input" /></div>
                    <div><label class="admin-label">Price</label><input type="text" data-bind="menuItems.${realIdx}.pricePlaceholder" value="${escapeHtml(item.pricePlaceholder)}" class="field-input" /></div>
                    <div>
                      <label class="admin-label">Category</label>
                      <select data-bind="menuItems.${realIdx}.category" class="field-input">
                        ${MENU_CATEGORIES.map((cat) => `<option value="${escapeHtml(cat)}"${item.category === cat ? ' selected' : ''}>${escapeHtml(cat)}</option>`).join('')}
                      </select>
                    </div>
                    <div>
                      <label class="admin-label">Label</label>
                      <select data-bind="menuItems.${realIdx}.note" class="field-input">
                        <option value=""${!item.note ? ' selected' : ''}>None</option>
                        <option value="Popular"${item.note === 'Popular' ? ' selected' : ''}>Popular</option>
                        <option value="House Favourite"${item.note === 'House Favourite' ? ' selected' : ''}>House Favourite</option>
                        <option value="Seasonal"${item.note === 'Seasonal' ? ' selected' : ''}>Seasonal</option>
                      </select>
                    </div>
                  </div>
                  <div><label class="admin-label">Description</label><textarea rows="2" data-bind="menuItems.${realIdx}.description" class="field-input">${escapeHtml(item.description)}</textarea></div>
                  ${renderImagePicker(`menuItems.${realIdx}.image`, 'Item Photo', item.image)}
                </div>`;
            })
            .join('')}
        </div>
      `;
    }

    if (tab === 'reviews') {
      return `
        <div class="admin-card">
          <div class="admin-card-head">
            <h2 style="font-size:1.5rem;">Customer Reviews</h2>
            <button type="button" data-action="add-review" class="btn btn-sm btn-forest">${ICONS.plus} Add Review</button>
          </div>
          <div><label class="admin-label">Disclaimer / Helper Note</label><input type="text" data-bind="reviews.note" value="${escapeHtml(c.reviews.note)}" class="field-input" /></div>
          ${c.reviews.items
            .map(
              (r, idx) => `
              <div class="admin-subcard">
                <div class="admin-row-3 admin-row-review">
                  <input type="text" data-bind="reviews.items.${idx}.author" value="${escapeHtml(r.author)}" placeholder="Author" class="field-input" />
                  <input type="text" data-bind="reviews.items.${idx}.context" value="${escapeHtml(r.context)}" placeholder="Context" class="field-input" />
                  <button type="button" data-action="remove-review" data-index="${idx}" class="icon-danger-btn" aria-label="Delete review">${ICONS.trash}</button>
                </div>
                <textarea rows="3" data-bind="reviews.items.${idx}.quote" class="field-input">${escapeHtml(r.quote)}</textarea>
              </div>`
            )
            .join('')}
        </div>
        <div class="admin-card">
          <h2 style="font-size:1.5rem;">Contact Page Copy</h2>
          <div><label class="admin-label">Contact Page Heading</label><input type="text" data-bind="contactPage.heading" value="${escapeHtml(c.contactPage.heading)}" class="field-input" /></div>
          <div><label class="admin-label">Contact Intro Text</label><textarea rows="2" data-bind="contactPage.intro" class="field-input">${escapeHtml(c.contactPage.intro)}</textarea></div>
        </div>
      `;
    }

    // Backup & Security tab
    const importMsg =
      state.importStatus.kind === 'ok'
        ? `<p style="font-size:0.875rem;font-weight:500;color:var(--forest);">${escapeHtml(state.importStatus.msg)}</p>`
        : state.importStatus.kind === 'err'
          ? `<p style="font-size:0.875rem;font-weight:500;color:var(--danger);">${escapeHtml(state.importStatus.msg)}</p>`
          : '';

    return `
      <div class="admin-card">
        <h2 style="font-size:1.5rem;">Export &amp; Import Backup</h2>
        <p class="prose-text" style="font-size:0.875rem;">Download a JSON backup of your edits anytime so you can safely move your café content between browsers or keep a permanent copy.</p>
        <div class="hero-actions">
          <button type="button" data-action="export-json" class="btn btn-md btn-coffee">${ICONS.download} Export JSON Backup</button>
          <button type="button" data-action="trigger-import" class="btn btn-md btn-outline-coffee">${ICONS.upload} Import JSON Backup</button>
          <input type="file" id="admin-import-file" accept="application/json" class="sr-only" />
        </div>
        ${importMsg}
      </div>

      <div class="admin-card">
        <h2 style="font-size:1.5rem;">Adding Password Login After Completion</h2>
        <p class="prose-text" style="font-size:0.875rem;">As requested, <strong>#admin</strong> opens directly without a password so you can finish updating every section smoothly. Because this is a pure static HTML/CSS/JS site, remember to protect the admin section with real server-side authentication or a hosted CMS/database before publishing publicly.</p>
      </div>

      <div class="admin-card">
        <h2 style="font-size:1.5rem;">Reset to Starter Content</h2>
        <p style="font-size:0.875rem;color:var(--muted-brown);">Restore the original Hearth &amp; Bean Café copy, hours, menu items, and placeholders.</p>
        ${
          !state.confirmReset
            ? `<div><button type="button" data-action="ask-reset" class="btn btn-md btn-outline-danger">${ICONS.reset} Reset All Content</button></div>`
            : `<div class="hero-actions">
                <span style="font-size:0.875rem;color:#991b1b;font-weight:500;">Replace all saved edits with defaults?</span>
                <button type="button" data-action="confirm-reset" class="btn btn-sm btn-danger">Yes, Reset Everything</button>
                <button type="button" data-action="cancel-reset" class="btn btn-sm btn-outline-coffee">Cancel</button>
              </div>`
        }
      </div>
    `;
  }

  function setByPath(obj, path, value) {
    const parts = path.split('.');
    let cursor = obj;
    for (let i = 0; i < parts.length - 1; i++) {
      cursor = cursor[parts[i]];
    }
    const last = parts[parts.length - 1];
    cursor[last] = value;
  }

  function renderAdminPage() {
    mainEl.innerHTML = `
      <div class="admin-shell">
        <div class="container admin-content">
          <div class="admin-topbar">
            <div>
              <p class="kicker" style="margin-bottom:0.25rem;">Admin Studio · No Password Required Yet</p>
              <h1 style="font-size:clamp(1.85rem,3vw,2.25rem);color:var(--espresso);">Edit Café Website Content</h1>
            </div>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.75rem;">
              <span id="admin-saved-badge" class="saved-badge" style="display:${state.lastSavedAt ? 'inline-flex' : 'none'};">
                ${state.lastSavedAt ? `${ICONS.check}<span>Saved ${escapeHtml(state.lastSavedAt)}</span>` : ''}
              </span>
              <button type="button" data-nav="home" class="btn btn-md btn-coffee">${ICONS.arrowLeft} View Live Site</button>
            </div>
          </div>

          <div class="admin-notice">
            <span style="color:var(--coffee);flex-shrink:0;">${ICONS.shield}</span>
            <div>
              <strong>Setup mode active (no password login):</strong> All edits update the live website immediately and save in this browser’s local storage. Remember to add password protection before publishing publicly.
            </div>
          </div>

          <div class="admin-layout">
            <nav class="admin-tabs" aria-label="Admin sections">
              ${ADMIN_TABS.map(
                (t) =>
                  `<button type="button" data-admin-tab="${t.id}" class="admin-tab-btn${state.adminTab === t.id ? ' is-active' : ''}">${escapeHtml(t.label)}</button>`
              ).join('')}
            </nav>
            <div class="admin-panels">
              ${renderAdminPanelBody()}
            </div>
          </div>
        </div>
      </div>
    `;

    // Tab switching
    mainEl.querySelectorAll('[data-admin-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.adminTab = btn.getAttribute('data-admin-tab');
        state.confirmReset = false;
        renderAdminPage();
        renderFooter();
      });
    });

    // Live data binding (updates state & localStorage without losing input focus!)
    mainEl.querySelectorAll('[data-bind]').forEach((el) => {
      const handler = () => {
        const path = el.getAttribute('data-bind');
        let val = el.value;
        if (path === 'info.whatsappNumber') val = val.replace(/\D/g, '');
        if (path.endsWith('.note') && val === '') val = undefined;
        setByPath(state.content, path, val);
        persistContent();
        if (path === 'info.name') {
          renderHeader();
          renderFooter();
          updateSeo();
        }
      };
      el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', handler);
    });

    // Image preset chips
    mainEl.querySelectorAll('[data-img-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setByPath(state.content, btn.getAttribute('data-target-path'), btn.getAttribute('data-img-preset'));
        persistContent();
        renderAdminPage();
      });
    });

    // Menu filter inside admin
    mainEl.querySelectorAll('[data-admin-menu-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.adminMenuFilter = btn.getAttribute('data-admin-menu-filter');
        renderAdminPage();
      });
    });

    // Action buttons
    mainEl.querySelectorAll('[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.getAttribute('data-action');
        const idx = Number(btn.getAttribute('data-index'));
        const itemId = btn.getAttribute('data-item-id');

        if (action === 'add-hour') {
          state.content.info.hours.push({ days: 'New Days', hours: '[Opening Time – Closing Time]' });
        } else if (action === 'remove-hour') {
          state.content.info.hours.splice(idx, 1);
        } else if (action === 'add-social') {
          state.content.info.socials.push({ label: 'New Platform', handle: '@yourcafe', href: 'https://' });
        } else if (action === 'remove-social') {
          state.content.info.socials.splice(idx, 1);
        } else if (action === 'add-gallery') {
          state.content.gallery.items.push({
            src: 'assets/hero-cafe-interior.jpg',
            alt: 'Café gallery photo',
            caption: 'New gallery caption',
            span: 'span-1',
          });
        } else if (action === 'remove-gallery') {
          state.content.gallery.items.splice(idx, 1);
        } else if (action === 'add-story-p') {
          state.content.about.storyParagraphs.push('');
        } else if (action === 'remove-story-p') {
          state.content.about.storyParagraphs.splice(idx, 1);
        } else if (action === 'add-menu-item') {
          const cat =
            state.adminMenuFilter === 'All' ? 'Coffee & Hot Drinks' : state.adminMenuFilter;
          state.content.menuItems.unshift({
            id: `item-${Date.now()}`,
            name: 'New Menu Item',
            category: cat,
            description: 'Short description of ingredients and flavour profile.',
            pricePlaceholder: '$0.00',
            image: 'assets/coffee-latte-pour.jpg',
            imageAlt: 'Café food or beverage item',
          });
        } else if (action === 'delete-menu-item') {
          state.content.menuItems = state.content.menuItems.filter((m) => m.id !== itemId);
          state.content.popularSection.itemIds = state.content.popularSection.itemIds.filter(
            (pid) => pid !== itemId
          );
        } else if (action === 'toggle-popular') {
          const ids = state.content.popularSection.itemIds;
          state.content.popularSection.itemIds = ids.includes(itemId)
            ? ids.filter((pid) => pid !== itemId)
            : [...ids, itemId];
        } else if (action === 'add-review') {
          state.content.reviews.items.push({
            id: `rev-${Date.now()}`,
            author: 'Customer Name',
            context: 'Regular Guest',
            quote: 'Write a genuine customer review here.',
          });
        } else if (action === 'remove-review') {
          state.content.reviews.items.splice(idx, 1);
        } else if (action === 'export-json') {
          const blob = new Blob([JSON.stringify(state.content, null, 2)], {
            type: 'application/json',
          });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'cafe-content-backup.json';
          a.click();
          URL.revokeObjectURL(url);
          return;
        } else if (action === 'trigger-import') {
          const fileInput = document.getElementById('admin-import-file');
          if (fileInput) fileInput.click();
          return;
        } else if (action === 'ask-reset') {
          state.confirmReset = true;
          renderAdminPage();
          return;
        } else if (action === 'cancel-reset') {
          state.confirmReset = false;
          renderAdminPage();
          return;
        } else if (action === 'confirm-reset') {
          state.content = deepClone(DEFAULT_CONTENT);
          state.confirmReset = false;
          try {
            window.localStorage.removeItem(STORAGE_KEY);
          } catch {
            // ignore
          }
          state.lastSavedAt = new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          });
          renderHeader();
          renderFooter();
          renderAdminPage();
          updateSeo();
          return;
        }

        persistContent();
        renderAdminPage();
      });
    });

    const fileInput = document.getElementById('admin-import-file');
    if (fileInput) {
      fileInput.addEventListener('change', (ev) => {
        const file = ev.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || ''));
            state.content = mergeContent(parsed);
            persistContent();
            state.importStatus = { kind: 'ok', msg: 'Content backup imported and applied.' };
          } catch {
            state.importStatus = {
              kind: 'err',
              msg: 'Could not parse JSON file. Check the file format.',
            };
          }
          renderHeader();
          renderFooter();
          renderAdminPage();
          updateSeo();
        };
        reader.readAsText(file);
      });
    }

    attachImageFallbacks(mainEl);
  }

  /* ------------------------------------------------------------------------
     Navigation, Scroll Effects & Initialization
     ------------------------------------------------------------------------ */
  function getCleanBasePath() {
    const p = window.location.pathname.replace(/(index|about|menu|contact|admin)\.html$/i, '');
    return p || '/';
  }

  function navigate(page) {
    if (!PAGE_SEO[page]) page = 'home';
    state.currentPage = page;
    state.mobileMenuOpen = false;
    if (page === 'home') state.scrollActivePage = 'home';

    const basePath = getCleanBasePath();
    try {
      if (page === 'home') {
        const cleanUrl = basePath;
        if (window.location.pathname + window.location.hash !== cleanUrl) {
          window.history.pushState({ page: 'home' }, '', cleanUrl);
        }
      } else {
        const targetUrl = `${basePath}${PAGE_SEO[page].hash}`;
        if (window.location.pathname + window.location.hash !== targetUrl) {
          window.history.pushState({ page }, '', targetUrl);
        }
      }
    } catch {
      if (page !== 'home' && window.location.hash !== PAGE_SEO[page].hash) {
        window.location.hash = PAGE_SEO[page].hash;
      }
    }

    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderApp() {
    updateSeo();
    if (state.currentPage === 'home') renderHomePage();
    else if (state.currentPage === 'about') renderAboutPage();
    else if (state.currentPage === 'menu') renderMenuPage();
    else if (state.currentPage === 'contact') renderContactPage();
    else if (state.currentPage === 'admin') renderAdminPage();

    handleScroll();
    renderHeader();
    renderFooter();
  }

  function handleScroll() {
    const headerHeight = window.innerWidth >= 768 ? 80 : 64;
    const hero = document.querySelector('[data-hero-banner="true"]');
    const nextDark = hero
      ? hero.getBoundingClientRect().bottom <= headerHeight
      : window.scrollY > 240;

    const showTop = window.scrollY > 300;
    if (goToTopBtn) {
      goToTopBtn.classList.toggle('is-visible', showTop);
      goToTopBtn.setAttribute('tabindex', showTop ? '0' : '-1');
    }

    let headerNeedsUpdate = nextDark !== state.isScrolledPastHero;
    state.isScrolledPastHero = nextDark;

    // Home page scroll-spy for top navigation bar
    if (state.currentPage === 'home') {
      const sections = Array.from(document.querySelectorAll('[data-nav-section]'));
      if (sections.length > 0) {
        const probeLine = headerHeight + window.innerHeight * 0.25;
        const nearBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 60;

        let active = 'home';
        if (nearBottom) {
          const lastKey = sections[sections.length - 1].getAttribute('data-nav-section');
          if (NAV_PAGES.includes(lastKey)) active = lastKey;
        } else {
          for (const sec of sections) {
            const key = sec.getAttribute('data-nav-section');
            if (sec.getBoundingClientRect().top <= probeLine && NAV_PAGES.includes(key)) {
              active = key;
            }
          }
        }
        if (active !== state.scrollActivePage) {
          state.scrollActivePage = active;
          headerNeedsUpdate = true;
        }
      }
    }

    if (headerNeedsUpdate) {
      renderHeader();
    }

    // Menu page sticky category bar scroll-spy (when viewing All categories)
    if (state.currentPage === 'menu' && state.selectedMenuCategory === 'All') {
      let currentCat = null;
      if (window.scrollY >= 140) {
        const offset = headerHeight + 76 + 80;
        for (const cat of MENU_CATEGORIES) {
          const el = document.getElementById(`cat-${slugify(cat)}`);
          if (el && el.getBoundingClientRect().top <= offset) {
            currentCat = cat;
          }
        }
      }
      if (currentCat !== state.activeScrollCategory) {
        state.activeScrollCategory = currentCat;
        const highlighted = currentCat || 'All';
        mainEl.querySelectorAll('[data-menu-tab]').forEach((btn) => {
          const isAct = btn.getAttribute('data-menu-tab') === highlighted;
          btn.classList.toggle('is-active', isAct);
          btn.setAttribute('aria-selected', String(isAct));
        });
      }
    }
  }

  // Global delegated navigation handler
  document.addEventListener('click', (ev) => {
    const trigger = ev.target.closest('[data-nav]');
    if (!trigger) return;
    const targetPage = trigger.getAttribute('data-nav');
    if (targetPage && PAGE_SEO[targetPage]) {
      ev.preventDefault();
      navigate(targetPage);
    }
  });

  if (goToTopBtn) {
    goToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function handleLocationChange() {
    const next = getInitialPage();
    if (next !== state.currentPage) {
      state.currentPage = next;
      state.mobileMenuOpen = false;
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  window.addEventListener('hashchange', handleLocationChange);
  window.addEventListener('popstate', handleLocationChange);

  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener(
    'resize',
    () => {
      if (window.innerWidth >= 768 && state.mobileMenuOpen) {
        state.mobileMenuOpen = false;
        renderHeader();
      }
      handleScroll();
    },
    { passive: true }
  );

  /* ------------------------------------------------------------------------
     Accessible Gallery Lightbox Controller
     ------------------------------------------------------------------------ */
  const lightboxEl = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  let lightboxIndex = 0;
  let lastTriggerEl = null;

  function updateLightboxFrame() {
    const items = state.content.gallery.items || [];
    if (items.length === 0) return;
    lightboxIndex = (lightboxIndex + items.length) % items.length;
    const photo = items[lightboxIndex];
    if (lightboxImg) {
      lightboxImg.src = safeUrl(photo.src, 'assets/hero-cafe-interior.jpg');
      lightboxImg.alt = photo.alt || photo.caption || 'Café photo';
    }
    if (lightboxCaption) lightboxCaption.textContent = photo.caption || '';
    if (lightboxCounter) lightboxCounter.textContent = `${lightboxIndex + 1} / ${items.length}`;
  }

  function openLightbox(index, trigger) {
    if (!lightboxEl || state.content.gallery.items.length === 0) return;
    lastTriggerEl = trigger || null;
    lightboxIndex = index;
    updateLightboxFrame();
    lightboxEl.hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = lightboxEl.querySelector('.lightbox-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightboxEl || lightboxEl.hidden) return;
    lightboxEl.hidden = true;
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  if (lightboxEl) {
    lightboxEl.querySelectorAll('[data-lightbox-close="true"]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });
    if (lightboxPrev) {
      lightboxPrev.addEventListener('click', () => {
        lightboxIndex -= 1;
        updateLightboxFrame();
      });
    }
    if (lightboxNext) {
      lightboxNext.addEventListener('click', () => {
        lightboxIndex += 1;
        updateLightboxFrame();
      });
    }
  }

  document.addEventListener('keydown', (ev) => {
    if (lightboxEl && !lightboxEl.hidden) {
      if (ev.key === 'Escape') {
        closeLightbox();
      } else if (ev.key === 'ArrowLeft') {
        lightboxIndex -= 1;
        updateLightboxFrame();
      } else if (ev.key === 'ArrowRight') {
        lightboxIndex += 1;
        updateLightboxFrame();
      } else if (ev.key === 'Tab') {
        const focusable = Array.from(
          lightboxEl.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')
        );
        if (focusable.length > 0) {
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (ev.shiftKey && document.activeElement === first) {
            ev.preventDefault();
            last.focus();
          } else if (!ev.shiftKey && document.activeElement === last) {
            ev.preventDefault();
            first.focus();
          }
        }
      }
      return;
    }
    if (ev.key === 'Escape' && state.mobileMenuOpen) {
      state.mobileMenuOpen = false;
      renderHeader();
      const toggleBtn = document.getElementById('mobile-menu-toggle');
      if (toggleBtn) toggleBtn.focus();
    }
  });

  // Initial mount
  renderApp();
})();
