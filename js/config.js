/**
 * Kesar Bakes — Central Business & Menu Configuration
 * ---------------------------------------------------
 * Replace placeholder contact details below before publishing live.
 * Do NOT invent real customer phone numbers, emails, or street addresses.
 */

window.KESAR_CONFIG = {
  businessName: 'Kesar Bakes',
  tagline: 'Homemade Goodness Since 2021',
  location: 'Indore, India',
  openingDays: 'Tuesday to Sunday',
  openingHours: '10:00 AM – 8:00 PM',
  promoCode: 'FIRSTBITE',
  firstOrderDiscount: '10% OFF',
  freeDeliveryMinAmount: 800,
  freeDeliveryRadiusKm: 5,
  customCakeNoticeHours: 24,

  /**
   * CONFIGURATION VALUE — Replace '91XXXXXXXXXX' with the actual business
   * WhatsApp number (country code + digits only, e.g. '919876543210').
   * While this contains 'X', clicking WhatsApp buttons safely opens a
   * message preview modal with a Copy button instead of a broken link.
   */
  whatsappNumber: '91XXXXXXXXXX',

  /**
   * PLACEHOLDER — Replace with the real bakery email address before launch.
   */
  emailPlaceholder: 'hello@yourbakery-placeholder.example',

  /**
   * PLACEHOLDERS — Replace with live social profile URLs before launch.
   */
  socialLinks: {
    instagram: '',
    facebook: '',
  },

  categories: [
    'All',
    'Cakes',
    'Cookies',
    'Brownies and Cupcakes',
    'Healthy Bakes',
  ],

  /**
   * Exact supplied Kesar Bakes menu (8 products — do not add unapproved items).
   */
  products: [
    {
      id: 'kesar-pista-cake',
      name: 'Kesar Pista Cake',
      packSize: '500 g',
      category: 'Cakes',
      priceLabel: '₹650',
      description:
        'Soft saffron-infused eggless sponge layered with lightly sweetened cream and topped with roasted pistachios.',
      image: 'assets/images/kesar-pista-cake.jpg',
      alt: 'Kesar Pista Cake decorated with cream and chopped green pistachios',
      advanceNotice: false,
    },
    {
      id: 'chocolate-truffle-cake',
      name: 'Chocolate Truffle Cake',
      packSize: '500 g',
      category: 'Cakes',
      priceLabel: '₹600',
      description:
        'Rich cocoa sponge layered with silky chocolate cream and glossy truffle glaze for chocolate lovers.',
      image: 'assets/images/chocolate-truffle-cake.jpg',
      alt: 'Layered Chocolate Truffle Cake slice topped with smooth chocolate ganache',
      advanceNotice: false,
    },
    {
      id: 'custom-birthday-cake',
      name: 'Custom Birthday Cake',
      packSize: 'Per kg',
      category: 'Cakes',
      priceLabel: 'From ₹1,200 per kg',
      description:
        'Made-to-order celebration cakes tailored to your theme and flavour preferences. Requires 24 hours’ advance notice.',
      image: 'assets/images/custom-birthday-cake.jpg',
      alt: 'Custom Birthday Cake styled with fresh berries and floral accents on a cake stand',
      advanceNotice: true,
    },
    {
      id: 'atta-jaggery-cookies',
      name: 'Atta Jaggery Cookies',
      packSize: '250 g',
      category: 'Cookies',
      priceLabel: '₹220',
      description:
        'Wholesome whole-wheat cookies gently sweetened with natural jaggery for warm, home-style crunch.',
      image: 'assets/images/atta-jaggery-cookies.jpg',
      alt: 'Batch of golden-brown homemade whole-wheat jaggery cookies',
      advanceNotice: false,
    },
    {
      id: 'millet-crackers',
      name: 'Millet Crackers',
      packSize: '200 g',
      category: 'Cookies',
      priceLabel: '₹180',
      description:
        'Crisp, lightly baked millet crackers packed with rustic flavour — a thoughtful tea-time or evening snack.',
      image: 'assets/images/millet-crackers.jpg',
      alt: 'Stacked baked millet crackers tied with rustic twine on a wooden table',
      advanceNotice: false,
    },
    {
      id: 'eggless-brownies',
      name: 'Eggless Brownies',
      packSize: 'Box of 6',
      category: 'Brownies and Cupcakes',
      priceLabel: '₹360',
      description:
        'Fudgy, dense chocolate brownies baked eggless in small batches for celebrations, gifting, or office treats.',
      image: 'assets/images/eggless-brownies.jpg',
      alt: 'Stack of rich fudgy eggless chocolate brownies with walnuts',
      advanceNotice: false,
    },
    {
      id: 'rose-milk-cupcakes',
      name: 'Rose Milk Cupcakes',
      packSize: 'Box of 4',
      category: 'Brownies and Cupcakes',
      priceLabel: '₹320',
      description:
        'Fluffy eggless cupcakes finished with delicate rose-flavoured frosting inspired by classic Indian flavours.',
      image: 'assets/images/rose-milk-cupcakes.jpg',
      alt: 'Rose Milk Cupcake topped with pink rose-petal buttercream frosting',
      advanceNotice: false,
    },
    {
      id: 'whole-wheat-banana-bread',
      name: 'Whole-Wheat Banana Bread',
      packSize: 'Loaf',
      category: 'Healthy Bakes',
      priceLabel: '₹280',
      description:
        'Moist, naturally fragrant loaf baked with ripe bananas and whole wheat — ideal for breakfast or chai time.',
      image: 'assets/images/banana-bread.jpg',
      alt: 'Freshly baked Whole-Wheat Banana Bread loaf resting on a wooden board',
      advanceNotice: false,
    },
  ],

  /**
   * Supplied sample fictional testimonials (clearly labelled on the page).
   */
  reviews: [
    {
      quote: 'The kesar pista cake was the star of my mother\'s birthday.',
      label: 'Sample Customer Review 1',
      tag: 'Kesar Pista Cake',
    },
    {
      quote: 'Cookies that taste like home, and the delivery was on time.',
      label: 'Sample Customer Review 2',
      tag: 'Cookies',
    },
    {
      quote: 'Ordered brownies for office twice in one week.',
      label: 'Sample Customer Review 3',
      tag: 'Eggless Brownies',
    },
  ],
};
