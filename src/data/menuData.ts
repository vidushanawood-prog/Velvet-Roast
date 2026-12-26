export type MenuCategory = 'All' | 'Espresso Bar' | 'Slow Pour' | 'House Bakery';

export interface SignatureItem {
  id: string;
  name: string;
  price: number;
  origin: string;
  notes: string;
  description: string;
  size: string;
  image: string;
  imageAlt: string;
}

export interface TastingMenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  price: number;
  meta: string;
  description: string;
}

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_velvet_roast_1798284848459.jpg',
  alt: 'Barista pulling espresso beneath warm amber pendant lights at Velvet Roast',
};

export const STORY_MEDIA = {
  roastery: {
    src: '/src/assets/images/story_roastery_craft_1798284850312.jpg',
    alt: 'Freshly roasted dark coffee beans cooling in a brushed brass tray inside Velvet Roast roastery',
  },
  pourOver: {
    src: '/src/assets/images/story_pour_over_1798284849483.jpg',
    alt: 'Brushed brass gooseneck kettle pouring water over blooming single-origin coffee grounds',
  },
};

export const SIGNATURE_MENU: SignatureItem[] = [
  {
    id: 'velvet-cortado',
    name: 'Velvet Cortado',
    price: 6.5,
    origin: 'Huila, Colombia',
    notes: 'Dark cocoa · Toasted hazelnut · Brown sugar',
    description:
      'A double ristretto of our house velvet blend balanced with equal parts silky micro-steamed whole milk, served in fluted crystal.',
    size: '4.5 oz',
    image: '/src/assets/images/menu_velvet_cortado_1798284847878.jpg',
    imageAlt: 'Velvet Cortado with heart latte art in a fluted glass on a dark marble coaster',
  },
  {
    id: 'smoked-maple-cold-brew',
    name: 'Smoked Maple Cold Brew',
    price: 7.75,
    origin: 'Tarrazú, Costa Rica',
    notes: 'Bourbon oak · Maple bark · Seville orange',
    description:
      'Steeped for eighteen hours in filtered cold water, finished with barrel-smoked Vermont maple and poured over hand-cut crystal ice.',
    size: '10 oz',
    image: '/src/assets/images/menu_smoked_maple_1798284849065.jpg',
    imageAlt: 'Smoked Maple Cold Brew over a clear ice sphere in a cut crystal glass',
  },
  {
    id: 'cardamom-honey-latte',
    name: 'Cardamom Honey Latte',
    price: 7.25,
    origin: 'Yirgacheffe, Ethiopia',
    notes: 'Wildflower honey · Green cardamom · Ceylon spice',
    description:
      'House-pulled espresso folded with raw blossom honey and freshly crushed green cardamom pods, finished with warm textured milk.',
    size: '8 oz',
    image: '/src/assets/images/menu_cardamom_latte_1798284849971.jpg',
    imageAlt: 'Cardamom Honey Latte in a handmade matte stoneware cup with cardamom pods on the saucer',
  },
];

export const TASTING_MENU: TastingMenuItem[] = [
  {
    id: 'single-espresso',
    name: 'House Espresso',
    category: 'Espresso Bar',
    price: 4.5,
    meta: 'Double shot · Washed Colombia & Brazil',
    description: 'Dense syrupy body with roasted almond, bittersweet chocolate, and a clean cherry finish.',
  },
  {
    id: 'espresso-tonic',
    name: 'Espresso Citrus Tonic',
    category: 'Espresso Bar',
    price: 6.75,
    meta: 'Chilled · Botanical tonic · Expressed lemon',
    description: 'Bright Ethiopian espresso layered gently over crisp artisanal tonic water and citrus oil.',
  },
  {
    id: 'velvet-mocha',
    name: 'Single-Origin Dark Mocha',
    category: 'Espresso Bar',
    price: 7.0,
    meta: '8 oz · 72% Peruvian cacao ganache',
    description: 'Stone-ground dark chocolate melted straight into hot espresso before crowning with microfoam.',
  },
  {
    id: 'ethiopia-v60',
    name: 'Ethiopia Gedeb Pour-Over',
    category: 'Slow Pour',
    price: 8.0,
    meta: 'Ceramic V60 · 2,100m elevation · Washed',
    description: 'Delicate jasmine aromatics, white peach sweetness, and bright bergamot tea clarity.',
  },
  {
    id: 'kenya-chemex',
    name: 'Kenya Nyeri Carafe',
    category: 'Slow Pour',
    price: 11.5,
    meta: 'Serves two · Glass carafe · Natural process',
    description: 'Lush blackcurrant and blood orange acidity balanced by raw cane sugar depth.',
  },
  {
    id: 'panama-gesha',
    name: 'Boquete Gesha Reserve',
    category: 'Slow Pour',
    price: 14.0,
    meta: 'Limited micro-lot · Hand-poured tableside',
    description: 'Fragrant orange blossom, golden apricot, and silky honeyed tea lingering cleanly on the palate.',
  },
  {
    id: 'brown-butter-croissant',
    name: 'Brown Butter Croissant',
    category: 'House Bakery',
    price: 5.5,
    meta: 'Baked at 6:30 am · Cultured Normandy butter',
    description: 'Three-day laminated dough with nutty browned butter notes and a crisp honeycomb interior.',
  },
  {
    id: 'espresso-tarte',
    name: 'Espresso Hazelnut Tart',
    category: 'House Bakery',
    price: 7.5,
    meta: 'Chilled · Roasted Piedmont hazelnuts',
    description: 'Dark cocoa pastry shell filled with silky espresso ganache and salted praline crunch.',
  },
  {
    id: 'cardamom-morning-bun',
    name: 'Swedish Cardamom Knot',
    category: 'House Bakery',
    price: 5.75,
    meta: 'Warm daily · Freshly ground green cardamom',
    description: 'Soft braided brioche dusted in pearl sugar and glazed lightly with warm orange blossom syrup.',
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Espresso Bar',
  'Slow Pour',
  'House Bakery',
];

export const CRAFT_PILLARS = [
  {
    number: '01.',
    title: 'Direct-Trade Harvests',
    body: 'We buy single-estate lots directly from partner growers in Colombia, Ethiopia, and Panama at transparent harvest prices.',
  },
  {
    number: '02.',
    title: 'Small-Batch Roasting',
    body: 'Every bean is roasted twice weekly in 12-kilogram drum batches and rested precisely to preserve natural sweetness.',
  },
  {
    number: '03.',
    title: 'Unhurried Extraction',
    body: 'Mineral-balanced water, calibrated burrs, and quiet brass-kettle pours turn every cup into a deliberate ritual.',
  },
];

export const TIME_SLOTS = [
  '08:00',
  '09:30',
  '11:00',
  '13:00',
  '15:00',
  '17:00',
  '19:00',
  '20:30',
];

export const SHOP_DETAILS = {
  addressLine1: '418 Mercer Lane, West Village',
  addressLine2: 'New York, NY 10014',
  hoursWeekday: 'Mon – Fri · 7:00 am – 9:00 pm',
  hoursWeekend: 'Sat – Sun · 8:00 am – 10:00 pm',
  phone: '(212) 555-0194',
  email: 'hello@velvetroast.com',
};

export function formatPrice(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function filterTastingMenu(
  items: TastingMenuItem[],
  category: MenuCategory
): TastingMenuItem[] {
  if (category === 'All') {
    return items;
  }
  return items.filter((item) => item.category === category);
}
