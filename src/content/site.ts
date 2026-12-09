// Central content config for Layers Cake Bakery.
// All placeholder copy, pricing and contact info lives here so it can be
// swapped for real brand content in one place later.

export const brand = {
  name: "layers",
  fullName: "Layers Cake Bakery",
  tagline: "Cake, built the slow way.",
  // Shown under the wordmark on the loading screen.
  loaderLine: "Est. Riverside",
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

export type Flavor = {
  id: string;
  name: string;
  kicker: string;
  description: string;
  slice: string;
  whole: string;
  tag?: string;
  family: "chocolate" | "classic";
  // Placeholder product shot, cropped from the hero's own footage. Swap
  // for real photography of each flavour.
  image: string;
};

export const menu = {
  eyebrow: "The menu",
  title: "Every cake",
  sub: "Six layers, always. Every flavour comes by the slice or as a whole cake, finished to order the morning you pick it up.",
  filters: [
    { id: "all", label: "Everything" },
    { id: "chocolate", label: "Chocolate" },
    { id: "classic", label: "Classics" },
  ] as const,
};

export const flavors: Flavor[] = [
  {
    id: "dark-chocolate-truffle",
    name: "Dark Chocolate Truffle",
    kicker: "The one that started it",
    description: "Six layers of dark cocoa sponge, whipped ganache, and chocolate pearls.",
    slice: "$9",
    whole: "$62",
    tag: "Bestseller",
    family: "chocolate",
    image: "/menu/whole.webp",
  },
  {
    id: "salted-caramel",
    name: "Salted Caramel",
    kicker: "Sweet, then salty",
    description: "Brown butter sponge, salted caramel cream, and a slow caramel drip.",
    slice: "$8",
    whole: "$58",
    family: "classic",
    image: "/menu/drip.webp",
  },
  {
    id: "vanilla-bean-rose",
    name: "Vanilla Bean & Rose",
    kicker: "Soft and floral",
    description: "Madagascar vanilla sponge, rose mascarpone cream, candied petals.",
    slice: "$8",
    whole: "$58",
    tag: "New",
    family: "classic",
    image: "/menu/cut.webp",
  },
  {
    id: "pistachio-honey",
    name: "Pistachio Honey",
    kicker: "Toasted, nutty, golden",
    description: "Toasted pistachio sponge, honey mascarpone, crushed pistachio shell.",
    slice: "$9",
    whole: "$64",
    family: "classic",
    image: "/menu/lift.webp",
  },
  {
    id: "red-velvet",
    name: "Classic Red Velvet",
    kicker: "Cocoa-kissed classic",
    description: "Cocoa-kissed red sponge, cream cheese frosting, velvet crumb.",
    slice: "$8",
    whole: "$56",
    family: "chocolate",
    image: "/menu/slice.webp",
  },
  {
    id: "chocolate-crunch",
    name: "Chocolate Crunch",
    kicker: "Monthly drop",
    description: "Milk chocolate sponge, malt cream, and a shower of crackling chocolate pearls.",
    slice: "$9",
    whole: "$64",
    tag: "Monthly drop",
    family: "chocolate",
    image: "/menu/burst.webp",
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
  sub: "Whole cakes from $56. Order 48 hours ahead for a tiered cake or a custom message piped on top.",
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
    { title: "Custom message", body: "Your words, handwritten on heavy cardstock.", price: "$2" },
    { title: "Happy birthday", body: "Bright, festive and ready for candles.", price: "$2" },
    { title: "Just for you", body: "For thinking-of-you moments and small surprises.", price: "$2" },
    { title: "With love", body: "Anniversaries, Valentine's, long-distance hugs.", price: "$2" },
    { title: "Congrats!", body: "Graduations, promotions and proud-of-you days.", price: "$2" },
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
  bottomLeft: "Open Tue–Sun · Free delivery over $80",
  bottomRight: "Downtown · Northside · Citywide",
};
