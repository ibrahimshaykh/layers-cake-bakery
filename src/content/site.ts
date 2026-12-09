// Central content config for Layers Cake Bakery.
// All placeholder copy, pricing and contact info lives here so it can be
// swapped for real brand content in one place later.

export const brand = {
  name: "layers",
  fullName: "Layers Bakeshop",
  tagline: "Cake, built the slow way.",
  // Shown under the wordmark on the loading screen.
  loaderLine: "Bakeshop",
  email: "hello@layers.cake",
};

export const nav = [
  { label: "Menu", href: "#menu" },
  { label: "Celebrations", href: "#celebrations" },
  { label: "How it works", href: "#how" },
  { label: "Our story", href: "#story" },
  { label: "Find us", href: "#locations" },
  { label: "FAQ", href: "#faq" },
];

export const hero = {
  eyebrow: "Baked 4am · Downtown & Northside",
  // The two halves of the headline: the first sits left, the second right,
  // with the cake rising between them.
  titleA: "Built",
  titleB: "in layers",
  cue: "Six layers of sponge and cream, stacked by hand every morning.",
  // Mid-scroll line, shown over the cake as the slice lifts out.
  act2: "Every layer",
  act2Accent: "shows",
  // Closing beat, at the bottom of the hero.
  act3: "Belgian chocolate, cultured butter, an overnight rest. Never frozen, never yesterday's cake.",
  ctaLabel: "See the menu",
  ctaHref: "#menu",
};

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  // Prices in PKR, as listed on layers.pk.
  price: string;
  tag?: string;
  // Product photo from layers.pk. Missing where layers.pk has no photo
  // (it serves a logo placeholder); the card then shows a designed tile.
  image?: string;
  // Cakes only: a short line above the name, and the family for the filters.
  kicker?: string;
  family?: "chocolate" | "three-milk" | "classic";
};

export type MenuCategory = {
  id: string;
  label: string;
  // What the price buys, shown beside it.
  unit: string;
  blurb: string;
  items: MenuItem[];
};

export const menu = {
  eyebrow: "The menu",
  title: "Every layer",
  sub: "Cakes, sundaes, desserts, cookies and mini donuts, baked fresh. Order online for delivery, or pick up from your nearest Layers.",
  // Sub-filters inside the Cakes category.
  cakeFilters: [
    { id: "all", label: "All cakes" },
    { id: "chocolate", label: "Chocolate" },
    { id: "three-milk", label: "Three milk" },
    { id: "classic", label: "Classics" },
  ] as const,
  // How many cards show before "Show all".
  initialCount: 9,
};

// The Layers menu, as listed on layers.pk, in the same categories.
export const menuCategories: MenuCategory[] = [
  {
    id: "cakes",
    label: "Cakes",
    unit: "Whole cake · 2.5 lb",
    blurb: "Every cake about 2.5 lb, baked fresh.",
    items: [
      {
        id: "honey",
        name: "Honey",
        kicker: "Seven caramelized layers",
        description: "Seven layers of soft, caramelized honey cake sandwiched between a cloud-like burnt honey and dulce de leche whipped cream.",
        price: "Rs 2,900",
        tag: "Signature",
        family: "classic",
        image: "/cakes/honey.jpg",
      },
      {
        id: "three-milk",
        name: "Three Milk",
        kicker: "Soaked three ways",
        description: "Vanilla sponge soaked in three kinds of milk: whole, evaporated and condensed.",
        price: "Rs 2,500",
        family: "three-milk",
        image: "/cakes/three-milk.jpg",
      },
      {
        id: "salted-caramel",
        name: "Salted Caramel",
        kicker: "Sweet, then salty",
        description: "Salted caramel and cream cheese on a moist vanilla sponge.",
        price: "Rs 2,700",
        family: "classic",
        image: "/cakes/salted-caramel.jpg",
      },
      {
        id: "red-velvet",
        name: "Red Velvet",
        kicker: "The classic",
        description: "Cream cheese frosting on a velvety soft red sponge.",
        price: "Rs 2,500",
        family: "classic",
        image: "/cakes/red-velvet.jpg",
      },
      {
        id: "raffaello",
        name: "Raffaello",
        kicker: "Coconut and white chocolate",
        description: "Super moist vanilla sponge with loads of Raffaello and white chocolate.",
        price: "Rs 3,400",
        family: "classic",
        image: "/cakes/raffaello.jpg",
      },
      {
        id: "nutella",
        name: "Nutella",
        kicker: "All hazelnut",
        description: "Made from 100% Nutella and imported cream.",
        price: "Rs 2,600",
        family: "chocolate",
        image: "/cakes/nutella.jpg",
      },
      {
        id: "milky-malt",
        name: "Milky Malt",
        kicker: "Malt and cocoa",
        description: "Imported malt blended with premium cocoa and fresh cream.",
        price: "Rs 2,000",
        family: "chocolate",
        image: "/cakes/milky-malt.jpg",
      },
      {
        id: "lotus-three-milk",
        name: "Lotus Three Milk",
        kicker: "Biscoff meets tres leches",
        description: "Lotus Biscoff spread and cream cheese on a fluffy, milky vanilla sponge, with Lotus crumbs on the sides.",
        price: "Rs 3,400",
        family: "three-milk",
        image: "/cakes/lotus-three-milk.jpg",
      },
      {
        id: "lotus",
        name: "Lotus",
        kicker: "Caramelized biscuit",
        description: "Lotus Biscoff spread with cream cheese on a fluffy vanilla sponge, topped with crushed Lotus biscuits.",
        price: "Rs 3,200",
        family: "classic",
        image: "/cakes/lotus.jpg",
      },
      {
        id: "all-chocolate-dreamcake",
        name: "All Chocolate Dreamcake",
        kicker: "Chocolate, all the way",
        description: "Light, creamy artisan chocolate icing topped with a chocolate disc and a dusting of imported cocoa.",
        price: "Rs 3,100",
        family: "chocolate",
        image: "/cakes/all-chocolate-dreamcake.jpg",
      },
      {
        id: "chocolate-dreamcake",
        name: "Chocolate Dreamcake",
        kicker: "Mousse-soft",
        description: "A luscious chocolate mousse cake, made with lots of love.",
        price: "Rs 3,100",
        family: "chocolate",
      },
      {
        id: "ferrero-rocher",
        name: "Ferrero Rocher",
        kicker: "Crowned with Rochers",
        description: "Made from 100% Ferrero hazelnut chocolate and roasted nuts, with Ferrero Rochers on top.",
        price: "Rs 3,800",
        tag: "Bestseller",
        family: "chocolate",
        image: "/cakes/ferrero-rocher.jpg",
      },
      {
        id: "ferrero-classic",
        name: "Ferrero Classic",
        kicker: "Hazelnut and roasted nuts",
        description: "Made from 100% Ferrero hazelnut chocolate and roasted nuts.",
        price: "Rs 2,800",
        family: "chocolate",
        image: "/cakes/ferrero-classic.jpg",
      },
      {
        id: "dairy-milk",
        name: "Dairy Milk",
        kicker: "Milk chocolate to the last bite",
        description: "Nothing but light Dairy Milk chocolate, till the last bite.",
        price: "Rs 2,700",
        family: "chocolate",
        image: "/cakes/dairy-milk.jpg",
      },
      {
        id: "coffee",
        name: "Coffee",
        kicker: "A sweet sense of coffee",
        description: "Light cream cheese icing with a sweet sense of coffee.",
        price: "Rs 2,500",
        family: "classic",
        image: "/cakes/coffee.jpg",
      },
      {
        id: "heaven",
        name: "Heaven",
        kicker: "Double chocolate sponge",
        description: "Light chocolate icing on a double layer of soft chocolate sponge.",
        price: "Rs 2,400",
        family: "chocolate",
        image: "/cakes/heaven.jpg",
      },
      {
        id: "pistachio",
        name: "Pistachio",
        kicker: "Fresh-ground pistachio",
        description: "Premium pistachio cream layered on a vanilla sponge, finished with finely ground fresh pistachios.",
        price: "Rs 3,300",
        family: "classic",
        image: "/cakes/pistachio.jpg",
      },
      {
        id: "german-fudge",
        name: "German Fudge",
        kicker: "Melts in your mouth",
        description: "Authentic fudge so light it melts in your mouth.",
        price: "Rs 2,300",
        family: "chocolate",
        image: "/cakes/german-fudge.jpg",
      },
      {
        id: "belgian-malt",
        name: "Belgian Malt",
        kicker: "Pure Belgian chocolate",
        description: "Made from the purest Belgian chocolate.",
        price: "Rs 2,700",
        family: "chocolate",
        image: "/cakes/belgian-malt.jpg",
      },
      {
        id: "parisian-7-layers",
        name: "Parisian 7 Layers",
        kicker: "Three mousses, seven layers",
        description: "Super moist chocolate sponge layered with dark, milk and white chocolate mousses, all under a rich chocolate icing.",
        price: "Rs 3,000",
        tag: "Signature",
        family: "chocolate",
        image: "/cakes/parisian-7-layers.jpg",
      },
      {
        id: "pistachio-three-milk",
        name: "Pistachio Three Milk",
        kicker: "Pistachio tres leches",
        description: "Moist, rich pistachio tres leches under our signature chocolate ganache, with crushed pistachios on the sides.",
        price: "Rs 2,900",
        family: "three-milk",
        image: "/cakes/pistachio-three-milk.jpg",
      },
      {
        id: "hersheys",
        name: "Hershey's Cake",
        kicker: "Creamy fudge icing",
        description: "Chocolate sponge with a creamy fudge icing, layered with a thin, silky imported chocolate.",
        price: "Rs 2,100",
        family: "chocolate",
        image: "/cakes/hersheys.jpg",
      },
      {
        id: "dubai-dreamcake",
        name: "Dubai Dreamcake",
        kicker: "Pistachio kadayif",
        description: "Crisp pistachio kadayif and silky milk chocolate under a thick chocolate disc, on our house moist sponge.",
        price: "Rs 3,500",
        tag: "New",
        family: "chocolate",
        image: "/cakes/dubai-dreamcake.jpg",
      },
    ],
  },
  {
    id: "sundaes",
    label: "Sundaes",
    unit: "Per cup",
    blurb: "Layered dessert cups: brownie, cream cheese, biscuits and sauce.",
    items: [
      {
        id: "red-velvet",
        name: "Red Velvet",
        description: "Tangy cream cheese with biscuits and red velvet brownie.",
        price: "Rs 550",
        image: "/menu/sundaes/red-velvet.jpg",
      },
      {
        id: "lotus",
        name: "Lotus",
        description: "Lotus Biscoff over brownie, cream cheese and shortbread biscuits.",
        price: "Rs 550",
        image: "/menu/sundaes/lotus.jpg",
      },
      {
        id: "pistachio-three-milk",
        name: "Pistachio Three Milk",
        description: "Premium pistachio spread over layers of tres leches, with a hint of Belgian chocolate at the bottom.",
        price: "Rs 650",
        tag: "New",
        image: "/menu/sundaes/pistachio-three-milk.jpg",
      },
      {
        id: "lotus-three-milk",
        name: "Lotus Three Milk",
        description: "100% Belgian speculoos spread over super moist tres leches, with rich chocolate over crushed cookie in the centre.",
        price: "Rs 650",
        image: "/menu/sundaes/lotus-three-milk.jpg",
      },
      {
        id: "three-milk",
        name: "Three Milk",
        description: "Moist sponge soaked in evaporated, condensed and whole milk, with smooth chocolate between the layers.",
        price: "Rs 550",
        image: "/menu/sundaes/three-milk.jpg",
      },
      {
        id: "salted-caramel",
        name: "Salted Caramel",
        description: "Caramel with rock salt over brownie, cream cheese, shortbread biscuits and rich chocolate.",
        price: "Rs 550",
        image: "/menu/sundaes/salted-caramel.jpg",
      },
      {
        id: "nutella",
        name: "Nutella",
        description: "Roasted nuts, super moist brownie, cream cheese and lots of Nutella.",
        price: "Rs 550",
        image: "/menu/sundaes/nutella.jpg",
      },
      {
        id: "galaxy",
        name: "Galaxy",
        description: "Oreo fudge brownie, cream cheese, shortbread biscuits and Galaxy chocolate.",
        price: "Rs 550",
        image: "/menu/sundaes/galaxy.jpg",
      },
    ],
  },
  {
    id: "desserts",
    label: "Desserts & Muffins",
    unit: "Each",
    blurb: "Muffins, cup pies, tarts and crème brûlée.",
    items: [
      {
        id: "apple-crumble-muffin",
        name: "Apple Crumble Cheese Muffin",
        description: "Soft vanilla muffin with a hint of apple and imported cheese inside.",
        price: "Rs 280",
        image: "/menu/desserts/apple-crumble-muffin.jpg",
      },
      {
        id: "banana-walnut-muffin",
        name: "Banana Walnut Muffin",
        description: "Vanilla muffin with chunks of walnut and a hint of banana.",
        price: "Rs 280",
        image: "/menu/desserts/banana-walnut-muffin.jpg",
      },
      {
        id: "chocolate-lava-muffin",
        name: "Chocolate Lava Muffin",
        description: "Filled with imported milk chocolate, with chocolate chunks on top.",
        price: "Rs 280",
        image: "/menu/desserts/chocolate-lava-muffin.jpg",
      },
      {
        id: "walnut-cup-pie",
        name: "Walnut Cup Pie",
        description: "Crunchy cookie crust filled with walnut, cinnamon and maple syrup.",
        price: "Rs 300",
        image: "/menu/desserts/walnut-cup-pie.jpg",
      },
      {
        id: "creme-brulee",
        name: "Crème Brûlée",
        description: "Silky vanilla custard under a crackling caramelized top.",
        price: "Rs 350",
        image: "/menu/desserts/creme-brulee.jpg",
      },
      {
        id: "apple-cup-pie",
        name: "Apple Cup Pie",
        description: "Crunchy cookie crust filled with apple, cinnamon, nutmeg and lemon.",
        price: "Rs 300",
        image: "/menu/desserts/apple-cup-pie.jpg",
      },
      {
        id: "pistachio-kunafa-tart",
        name: "Pistachio Kunafa Tart",
        description: "Rich Belgian chocolate with imported pistachio kunafa, baked with love.",
        price: "Rs 400",
        image: "/menu/desserts/pistachio-kunafa-tart.jpg",
      },
      {
        id: "belgian-chocolate-tart",
        name: "Belgian Chocolate Cup Tart",
        description: "Made from 100% authentic Belgian chocolate.",
        price: "Rs 300",
        image: "/menu/desserts/belgian-chocolate-tart.jpg",
      },
    ],
  },
  {
    id: "cookies",
    label: "Cookies",
    unit: "Each",
    blurb: "Big, gooey, pure-butter cookies.",
    items: [
      {
        id: "chocolate-marble",
        name: "Chocolate Marble",
        description: "A swirl of chocolate and vanilla cookie dough, lightly sprinkled with sea salt.",
        price: "Rs 380",
        tag: "New",
        image: "/menu/cookies/chocolate-marble.jpg",
      },
      {
        id: "red-velvet",
        name: "Red Velvet",
        description: "Red velvet cookie dough with dark chocolate chunks and imported cream cheese.",
        price: "Rs 380",
        image: "/menu/cookies/red-velvet.jpg",
      },
      {
        id: "coffee-toffee",
        name: "Coffee Toffee",
        description: "Rich chocolate dough loaded with chocolate chunks and crisp toffee bits.",
        price: "Rs 380",
        image: "/menu/cookies/coffee-toffee.jpg",
      },
      {
        id: "double-chocolate",
        name: "Double Chocolate",
        description: "Nutty brown butter dough loaded with thick-cut dark chocolate chunks. Warm and gooey.",
        price: "Rs 380",
        image: "/menu/cookies/double-chocolate.jpg",
      },
      {
        id: "triple-chocolate",
        name: "Triple Chocolate",
        description: "Belgian milk, dark and white chocolate chunks in a pure-butter dough.",
        price: "Rs 380",
      },
      {
        id: "lotus-cookie",
        name: "Lotus Cookie",
        description: "Pure-butter dough made with the finest imported cookie spread.",
        price: "Rs 380",
        image: "/menu/cookies/lotus-cookie.jpg",
      },
      {
        id: "lotus",
        name: "Lotus",
        description: "Creamy Lotus spread, crunchy Lotus biscuit pieces and dark chocolate, for a caramelized finish.",
        price: "Rs 380",
        image: "/menu/cookies/lotus.jpg",
      },
      {
        id: "pistachio",
        name: "Pistachio",
        description: "Golden dough with caramelized pistachios and chocolate chunks, finished with flaky sea salt.",
        price: "Rs 380",
        image: "/menu/cookies/pistachio.jpg",
      },
    ],
  },
  {
    id: "donuts",
    label: "Mini Donuts",
    unit: "Each",
    blurb: "Filled and topped mini donuts.",
    items: [
      {
        id: "plain-glaze",
        name: "Plain Glaze",
        description: "An original glazed mini donut.",
        price: "Rs 250",
        image: "/menu/donuts/plain-glaze.jpg",
      },
      {
        id: "pistachio-kunafa",
        name: "Pistachio Kunafa",
        description: "Filled with creamy pistachio kunafa, topped with chocolate and crushed pistachios.",
        price: "Rs 250",
        image: "/menu/donuts/pistachio-kunafa.jpg",
      },
      {
        id: "chocolate-three-milk",
        name: "Chocolate Three Milk",
        description: "Soaked in our signature tres leches, topped with whipped cream and drizzled chocolate.",
        price: "Rs 250",
        image: "/menu/donuts/chocolate-three-milk.jpg",
      },
      {
        id: "red-velvet",
        name: "Red Velvet",
        description: "Signature red velvet icing with an imported cream cheese filling.",
        price: "Rs 250",
        image: "/menu/donuts/red-velvet.jpg",
      },
      {
        id: "peanut-butter",
        name: "Peanut Butter",
        description: "A fluffy mix of peanut butter and chocolate.",
        price: "Rs 250",
        image: "/menu/donuts/peanut-butter.jpg",
      },
      {
        id: "orange-creamsicle",
        name: "Orange Creamsicle",
        description: "Tangy cream cheese filling under orange chocolate.",
        price: "Rs 250",
        image: "/menu/donuts/orange-creamsicle.jpg",
      },
      {
        id: "double-chocolate",
        name: "Double Chocolate",
        description: "Airy dough filled with Belgian chocolate and dusted with cocoa.",
        price: "Rs 250",
        image: "/menu/donuts/double-chocolate.jpg",
      },
      {
        id: "plain-chocolate",
        name: "Plain Chocolate",
        description: "An unglazed ring topped with decadent milk chocolate.",
        price: "Rs 250",
        image: "/menu/donuts/plain-chocolate.jpg",
      },
      {
        id: "oreo",
        name: "Oreo",
        description: "Oreo cream cheese filling, Oreo crumbs, and milk and white chocolate frosting.",
        price: "Rs 250",
        image: "/menu/donuts/oreo.jpg",
      },
      {
        id: "nutella",
        name: "Nutella",
        description: "Airy brioche filled with hazelnut chocolate and dusted with cocoa.",
        price: "Rs 250",
        image: "/menu/donuts/nutella.jpg",
      },
      {
        id: "malt-chocolate",
        name: "Malt Chocolate",
        description: "Original Belgian chocolate filling under chocolate crumbles.",
        price: "Rs 250",
        image: "/menu/donuts/malt-chocolate.jpg",
      },
      {
        id: "lotus",
        name: "Lotus",
        description: "Light Lotus Biscoff spread with Lotus crumbs on top.",
        price: "Rs 250",
        image: "/menu/donuts/lotus.jpg",
      },
      {
        id: "ferrero-rocher",
        name: "Ferrero Rocher",
        description: "Topped with 100% imported chocolate and roasted hazelnuts.",
        price: "Rs 250",
        image: "/menu/donuts/ferrero-rocher.jpg",
      },
      {
        id: "boston-cream",
        name: "Boston Cream",
        description: "Hand-dipped in chocolate icing and filled with vanilla custard.",
        price: "Rs 250",
        image: "/menu/donuts/boston-cream.jpg",
      },
    ],
  },
];

export const marquee = [
  "Six layers, always",
  "Belgian chocolate",
  "Cultured butter",
  "Rested overnight",
  "Sliced to order",
  "Never frozen",
];

export const method = {
  eyebrow: "The method",
  title: "Four steps from oven to box",
  steps: [
    {
      step: "01",
      title: "Mixed at 4am",
      body: "Every batter mixed fresh before sunrise. Nothing pre-mixed, nothing powdered.",
    },
    {
      step: "02",
      title: "Layered by hand",
      body: "Each sponge levelled, filled and stacked one layer at a time.",
    },
    {
      step: "03",
      title: "Rested overnight",
      body: "The layers settle and the flavour deepens before anything is finished.",
    },
    {
      step: "04",
      title: "Finished to order",
      body: "Frosted, decorated and boxed the morning you pick it up.",
    },
  ],
};

export const how = {
  eyebrow: "How it works",
  title: "From order to your table",
  steps: [
    {
      step: "01",
      title: "Order ahead",
      body: "Order online or in store by 6pm and we'll bake it for the next morning.",
    },
    {
      step: "02",
      title: "Baked & layered",
      body: "Mixed at 4am, layered by hand, then rested so every layer sets.",
    },
    {
      step: "03",
      title: "Boxed fresh",
      body: "Finished and boxed the morning of your pickup, never the night before.",
    },
    {
      step: "04",
      title: "Pick up or delivered",
      body: "Collect from either bakery, or get same-day delivery across the city.",
    },
  ],
  features: [
    { title: "Baked fresh", body: "Every cake is baked to order, never sitting in a fridge." },
    { title: "Gift box", body: "Presentation-ready packaging, sealed the moment it's finished." },
    { title: "Six layers", body: "Tall, generous cakes with every layer on show." },
    { title: "Custom message", body: "A handwritten card tucked in, or piped on top." },
  ],
};

export const story = {
  eyebrow: "Our story",
  title: "Built one layer at a time",
  paragraphs: [
    "Layers started on a single kitchen counter, with one stubborn idea: a cake should be as good on the inside as it looks on the outside.",
    "Most “fresh” cake isn't fresh at all. It's frozen, thawed and dressed up. We wanted the opposite: batter mixed before sunrise, sponges stacked by hand, and nothing hiding in the ingredient list.",
    "Word travelled one slice at a time. Today there are two bakeries, but every cake is still built the same slow way it was on day one.",
  ],
  signOff: "Warmly, the Layers family",
};

export const leftOut = {
  eyebrow: "The short list",
  titleStart: "What we left",
  titleAccent: "out",
  titleEnd: "matters as much",
  // Each card strikes through what most bakeries use and names what we use instead.
  items: [
    { out: "Preservatives", in: "Baked this morning" },
    { out: "Palm shortening", in: "Cultured creamery butter" },
    { out: "Compound coating", in: "Belgian dark chocolate" },
    { out: "Artificial flavouring", in: "Madagascar vanilla" },
    { out: "Pre-mixed batters", in: "Mixed from scratch" },
    { out: "Yesterday's stock", in: "Sold out daily" },
  ],
};

export const celebrations = {
  title: "Make it an occasion",
  sub: "Whole cakes from Rs 2,000. Order 48 hours ahead for a tiered cake or a custom message piped on top.",
  offers: [
    {
      title: "Custom cakes",
      body: "Tiered, tall or personalised. Pick your layers and we'll build it for the day.",
      cta: "Design a cake",
    },
    {
      title: "Events & catering",
      body: "Birthdays, weddings, office parties: slices and whole cakes for every table.",
      cta: "Plan an event",
    },
  ],
  cardsEyebrow: "Add a card",
  cardsTitle: "Say it with cake",
  cards: [
    { title: "Custom message", body: "Your words, handwritten on heavy cardstock.", price: "Rs 200" },
    { title: "Happy birthday", body: "Bright, festive and ready for candles.", price: "Rs 200" },
    { title: "Just for you", body: "For thinking-of-you moments and small surprises.", price: "Rs 200" },
    { title: "With love", body: "Anniversaries, Valentine's, long-distance hugs.", price: "Rs 200" },
    { title: "Congrats!", body: "Graduations, promotions and proud-of-you days.", price: "Rs 200" },
  ],
};

export const locations = {
  title: "Find us",
  sub: "Pickup & same-day delivery across the city.",
  places: [
    {
      city: "Downtown",
      name: "Mill Street",
      address: "214 Mill Street, Riverside",
      hours: "Tue–Sun · 8am – 6pm",
    },
    {
      city: "Northside",
      name: "Orchard Ave",
      address: "88 Orchard Ave, Northside",
      hours: "Wed–Sun · 9am – 5pm",
    },
    {
      city: "Citywide",
      name: "Delivery",
      address: "Same-day delivery when you order by noon",
      hours: "Daily · 10am – 6pm",
    },
  ],
};

export const faq = {
  eyebrow: "Good to know",
  title: "Questions",
  items: [
    {
      q: "How far ahead should I order?",
      a: "Order by 6pm for next-morning pickup. Custom and tiered cakes need 48 hours' notice.",
    },
    {
      q: "Can I buy a single slice?",
      a: "Yes. Every flavour is available by the slice in store, while it lasts. We sell out most days by mid-afternoon.",
    },
    {
      q: "How long does a cake stay fresh?",
      a: "Best within two days. Keep it in the fridge and bring it to room temperature for 30 minutes before serving.",
    },
    {
      q: "Can I add a personal message?",
      a: "Yes. Choose a card at checkout and we'll handwrite your note, or ask for it piped on top of a whole cake.",
    },
    {
      q: "Do you cater events?",
      a: "We do: birthdays, weddings and office parties. Get in touch and we'll put together slices and whole cakes for the day.",
    },
    {
      q: "Do you have allergy-friendly options?",
      a: "Our kitchen handles nuts, dairy, eggs and gluten, so we can't guarantee any cake is allergen-free. Ask us and we'll walk you through every ingredient.",
    },
  ],
};

export const newsletter = {
  titleStart: "Flavour drops,",
  titleAccent: "first",
  note: "One email a month about new flavours. Unsubscribe any time.",
};

export const footer = {
  blurb: "Six layers of sponge and cream, stacked by hand every morning in Riverside.",
  columns: [
    {
      title: "Explore",
      links: [
        { label: "The menu", href: "#menu" },
        { label: "Celebrations", href: "#celebrations" },
        { label: "How it works", href: "#how" },
        { label: "Our story", href: "#story" },
      ],
    },
    {
      title: "Visit",
      links: [
        { label: "Downtown — Mill Street", href: "#locations" },
        { label: "Northside — Orchard Ave", href: "#locations" },
        { label: "Citywide delivery", href: "#locations" },
      ],
    },
    {
      title: "Contact",
      links: [
        { label: "hello@layers.cake", href: "mailto:hello@layers.cake" },
        { label: "Instagram", href: "#" },
        { label: "FAQ", href: "#faq" },
      ],
    },
  ],
  bottomLeft: "Open Tue–Sun · Delivery across the city",
  bottomRight: "Downtown · Northside · Citywide",
};
