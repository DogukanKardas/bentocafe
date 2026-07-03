// Default site content. Used to seed the CMS and as a fallback
// whenever the content store is unreachable.

export type SeoContent = {
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
};

export type SocialLink = { label: string; href: string };
export type OpeningHours = { days: string; hours: string };

export type SiteContent = {
  name: string;
  nameJP: string;
  tagline: string;
  address: {
    street: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
  };
  phone: string;
  email: string;
  mapsQuery: string;
  reservationPolicy: string;
  socials: SocialLink[];
  hours: OpeningHours[];
};

export type SectionsContent = {
  philosophy: { kanji: string; kanjiMeaning: string; lines: string[] };
  craftsmanship: {
    title: string;
    jp: string;
    items: { title: string; jp: string; text: string }[];
  };
  chef: {
    name: string;
    jp: string;
    role: string;
    story: string[];
    quote: string;
  };
  omakase: {
    title: string;
    jp: string;
    intro: string;
    price: string;
    note: string;
    courses: { number: string; name: string; jp: string; description: string }[];
  };
  ingredients: {
    title: string;
    jp: string;
    intro: string;
    items: { name: string; jp: string; origin: string; season: string }[];
  };
  interior: { title: string; jp: string; text: string[] };
};

export type ImagesContent = {
  hero: string;
  philosophy: string;
  craftsmanship: string;
  chef: string;
  omakase: string;
  ingredients: string;
  interior: string;
  gallery: { src: string; alt: string }[];
};

export type MenuContent = {
  teishoku: {
    title: string;
    jp: string;
    intro: string[];
    stepOneLabel: string;
    mains: { name: string; description: string; price: string }[];
    stepTwoLabel: string;
    bases: { name: string; extra: string }[];
    note: string;
  };
  sushi: {
    title: string;
    jp: string;
    note: string;
    items: { name: string; price: string }[];
  };
};

export type Content = {
  seo: SeoContent;
  site: SiteContent;
  sections: SectionsContent;
  images: ImagesContent;
  menu: MenuContent;
};

const u = (id: string, w = 1600, q = 80) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const defaultContent: Content = {
  seo: {
    title: "Bento Cafe — Omakase & Seasonal Kitchen, Vancouver",
    description:
      "A quiet room in Kitsilano. Twelve seats, one counter, an omakase shaped by the season. Bento Cafe, Vancouver.",
    keywords:
      "japanese restaurant vancouver, omakase vancouver, teishoku, sushi kitsilano, bento cafe",
    ogImage: u("photo-1553621042-f6e147245754", 1200),
  },
  site: {
    name: "Bento Cafe",
    nameJP: "ベントウ・カフェ",
    tagline: "Twelve seats. One counter. A menu written by the season.",
    address: {
      street: "1834 West 4th Avenue",
      city: "Vancouver",
      region: "BC",
      postalCode: "V6J 1M3",
      country: "Canada",
    },
    phone: "+1 (604) 555-0132",
    email: "hello@bentocafe.ca",
    mapsQuery: "1834 West 4th Avenue, Vancouver, BC V6J 1M3",
    reservationPolicy:
      "Reservations are held for 15 minutes. Parties of 6 or more, please call ahead. Cancellations accepted up to 3 hours before your booking.",
    socials: [
      { label: "Instagram", href: "https://instagram.com/bentocafe.van" },
      { label: "Facebook", href: "https://facebook.com/bentocafevan" },
    ],
    hours: [
      { days: "Tuesday – Friday", hours: "17:30 – 23:00" },
      { days: "Saturday – Sunday", hours: "17:00 – 23:30" },
      { days: "Monday", hours: "Closed" },
    ],
  },
  sections: {
    philosophy: {
      kanji: "間",
      kanjiMeaning: "Ma — the space between",
      lines: [
        "We believe a meal is measured by what is left out.",
        "One fish, cut once, served at the moment it is ready — nothing added that the ingredient did not ask for.",
        "The room is quiet so the food can speak.",
      ],
    },
    craftsmanship: {
      title: "Craft, repeated daily",
      jp: "職人技",
      items: [
        {
          title: "The blade",
          jp: "包丁",
          text: "Our knives are forged in Sakai, Osaka — single-bevel steel, sharpened every morning on three stones before the first cut.",
        },
        {
          title: "The rice",
          jp: "米",
          text: "Koshihikari, washed until the water runs clear, seasoned with aged red vinegar and kept at body temperature through service.",
        },
        {
          title: "The ceramic",
          jp: "陶器",
          text: "Every plate was thrown by hand in Mashiko. No two are alike; each course is served on the piece it was composed for.",
        },
      ],
    },
    chef: {
      name: "Kenji Morita",
      jp: "森田 賢二",
      role: "Chef & Owner",
      story: [
        "Kenji spent twelve years in Osaka kitchens — four of them washing rice before he was allowed to touch fish.",
        "He came to Vancouver in 2014 for the water: cold, clean, and generous with the same species he grew up cutting.",
        "At the counter he serves every guest himself. If he is not in the room, the restaurant is closed.",
      ],
      quote: "A good piece of fish needs a sharp knife and nothing else.",
    },
    omakase: {
      title: "The Omakase",
      jp: "おまかせ",
      intro:
        "Fourteen courses, two hours, decided the same morning at the market. No menu is printed — you are in the chef's hands.",
      price: "$180 per guest",
      note: "Counter only. Two seatings nightly, 17:30 and 20:30.",
      courses: [
        {
          number: "01",
          name: "First bite",
          jp: "先付",
          description: "A single seasonal mouthful to set the pace of the meal.",
        },
        {
          number: "02",
          name: "Sashimi",
          jp: "刺身",
          description:
            "Five cuts from the morning's auction, served in order of fat.",
        },
        {
          number: "03",
          name: "Nigiri",
          jp: "握り",
          description:
            "Eight pieces, one at a time, rice still warm from the hangiri.",
        },
        {
          number: "04",
          name: "To finish",
          jp: "甘味",
          description:
            "Matcha, whisked at the counter, with a sweet made that day.",
        },
      ],
    },
    ingredients: {
      title: "What the season sends",
      jp: "旬",
      intro:
        "The menu is not written by us. It is written by the tide tables, the auction in Toyosu, and the boats that come into Steveston harbour before dawn.",
      items: [
        {
          name: "Wild sockeye salmon",
          jp: "紅鮭",
          origin: "Skeena River, BC",
          season: "Summer",
        },
        {
          name: "Kegani hair crab",
          jp: "毛蟹",
          origin: "Hokkaido",
          season: "Winter",
        },
        {
          name: "Spot prawns",
          jp: "牡丹海老",
          origin: "Howe Sound, BC",
          season: "Spring",
        },
        {
          name: "Matsutake",
          jp: "松茸",
          origin: "Whistler forests",
          season: "Autumn",
        },
      ],
    },
    interior: {
      title: "A room built by hand",
      jp: "空間",
      text: [
        "The counter is a single slab of 300-year-old hinoki, sanded but never varnished — it is wiped with water twice a day and nothing else.",
        "Walls are clay plaster from a workshop in Kyoto. The light is low and warm, set once at dusk and never adjusted.",
      ],
    },
  },
  images: {
    hero: u("photo-1553621042-f6e147245754", 2400),
    philosophy: u("photo-1617196034796-73dfa7b1fd56", 1200),
    craftsmanship: u("photo-1579871494447-9811cf80d66c", 1600),
    chef: u("photo-1607301405390-d831c242f59b", 1200),
    omakase: u("photo-1579584425555-c3ce17fd4351", 1600),
    ingredients: u("photo-1534482421-64566f976cfa", 1200),
    interior: u("photo-1414235077428-338989a2e8c0", 2000),
    gallery: [
      {
        src: u("photo-1553621042-f6e147245754", 1200),
        alt: "Sushi on a wooden boat",
      },
      {
        src: u("photo-1617196034796-73dfa7b1fd56", 1200),
        alt: "Nigiri on a dark stone plate",
      },
      {
        src: u("photo-1564890369478-c89ca6d9cde9", 1200),
        alt: "Tea being poured",
      },
      {
        src: u("photo-1579584425555-c3ce17fd4351", 1200),
        alt: "Chopsticks lifting a piece of sushi",
      },
      {
        src: u("photo-1552566626-52f8b828add9", 1200),
        alt: "Warm restaurant interior at night",
      },
      {
        src: u("photo-1579871494447-9811cf80d66c", 1200),
        alt: "Salmon nigiri close up",
      },
    ],
  },
  menu: {
    teishoku: {
      title: "Teishoku Set Menu",
      jp: "定食セットメニュー",
      intro: [
        "Japanese Teishoku (set meals) offer a balanced and wholesome dining experience, typically featuring rice, soup, side dish and a main dish. Yoshoku (Japanese-style Western dishes) adds a comforting twist, blending Western influences with Japanese ingredients and cooking techniques.",
        "At Bento Cafe, we bring together the harmony of traditional Teishoku and the cozy flavors of Yoshoku. Each set is thoughtfully crafted with seasonal ingredients, offering a meal that is both nourishing and satisfying — food that feels good for the body and soul.",
      ],
      stepOneLabel: "Step 1 — Choice of Main Dish",
      mains: [
        {
          name: "Baked Hamburger Steak with Organic Salad Set",
          description: "+ choice of base",
          price: "$25",
        },
        {
          name: "Chicken Namban Set",
          description: "+ choice of base",
          price: "$24",
        },
        {
          name: "Salmon with Breadcrumb Skin & Tomato Cream Sauce Set",
          description: "+ choice of base",
          price: "$29",
        },
      ],
      stepTwoLabel: "Step 2 — Choice of Base",
      bases: [
        { name: "White Rice", extra: "" },
        { name: "Tomato Pasta", extra: "+$2" },
        { name: "Pesto Pasta", extra: "+$2" },
      ],
      note: "All sets include side dishes, soup, pickles and more.",
    },
    sushi: {
      title: "Sushi Bar Menu",
      jp: "寿司バーメニュー",
      note: "All sets include side dishes, soup, pickles and more.",
      items: [
        { name: "Deluxe Chirashi Don Set", price: "$29" },
        { name: "Ocean View Roll Set", price: "$27" },
        { name: "Aburi Salmon Oshi Set", price: "$26" },
      ],
    },
  },
};
