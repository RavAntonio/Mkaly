export type MenuCategory =
  | 'Burgers'
  | 'Hot-dogs'
  | 'Tacos & sandwichs'
  | 'Assiettes & accompagnements'
  | 'Boissons';

export interface ProductSize {
  label: 'PM' | 'GM';
  price: number;
}

export interface MenuProduct {
  category: MenuCategory;
  name: string;
  price?: number;
  sizes?: ProductSize[];
  image?: string;
  imageAlt: string;
  imagePosition?: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

const image = (name: string) => `/images/${name}.webp`;

export const IMAGES = {
  logo: image('logo'),
  hero: image('hero'),
  about: image('BurgerCrispy'),
  visit: image('Crispy')
};

export const CATEGORIES: MenuCategory[] = [
  'Burgers',
  'Hot-dogs',
  'Tacos & sandwichs',
  'Assiettes & accompagnements',
  'Boissons'
];

const drinkSizes: ProductSize[] = [
  { label: 'PM', price: 8000 },
  { label: 'GM', price: 12000 }
];

export const MENU_PRODUCTS: MenuProduct[] = [
  {
    category: 'Burgers',
    name: 'Burger bœuf',
    price: 12000,
    image: image('BeefBurger'),
    imageAlt: 'Burger bœuf M’kaly'
  },
  {
    category: 'Burgers',
    name: 'Burger crispy',
    price: 12000,
    image: image('BurgerCrispy'),
    imageAlt: 'Burger crispy M’kaly'
  },
  {
    category: 'Hot-dogs',
    name: 'Hot-dog poulet',
    price: 16000,
    image: image('HotDogPoulet'),
    imageAlt: 'Hot-dog poulet M’kaly'
  },
  {
    category: 'Hot-dogs',
    name: 'Hot-dog porc',
    price: 16000,
    image: image('HotDogPorc'),
    imageAlt: 'Hot-dog porc M’kaly'
  },
  {
    category: 'Tacos & sandwichs',
    name: 'Tacos jambon-poulet',
    price: 16000,
    image: image('Tacos'),
    imageAlt: 'Tacos jambon-poulet M’kaly'
  },
  {
    category: 'Tacos & sandwichs',
    name: 'Sandwich crispy',
    price: 15000,
    image: image('Sandwich'),
    imageAlt: 'Sandwich crispy M’kaly'
  },
  {
    category: 'Assiettes & accompagnements',
    name: 'Assiette crispy',
    price: 16000,
    image: image('Crispy'),
    imageAlt: 'Assiette crispy M’kaly'
  },
  {
    category: 'Assiettes & accompagnements',
    name: 'Frites',
    price: 5000,
    image: image('Frites'),
    imageAlt: 'Frites et burger crispy M’kaly'
  },
  {
    category: 'Boissons',
    name: 'Slushie aux fruits',
    sizes: drinkSizes,
    image: image('Slushy'),
    imageAlt: 'Slushie aux fruits M’kaly'
  },
  {
    category: 'Boissons',
    name: 'Jelly milk tea — Fruity',
    sizes: drinkSizes,
    image: image('JellyFruity'),
    imageAlt: 'Jelly milk tea Fruity M’kaly'
  },
  {
    category: 'Boissons',
    name: 'Jelly milk tea — Chocolat',
    sizes: drinkSizes,
    image: image('JellyChoco'),
    imageAlt: 'Jelly milk tea Chocolat M’kaly'
  },
  {
    category: 'Boissons',
    name: 'Pina colada',
    sizes: drinkSizes,
    image: image('Pina'),
    imageAlt: 'Pina colada M’kaly'
  },
  {
    category: 'Boissons',
    name: 'Limonade Brésilienne',
    sizes: drinkSizes,
    image: image('Limonade'),
    imageAlt: 'Limonade brésilienne M’kaly'
  },
  {
    category: 'Boissons',
    name: 'Blend yogurt',
    sizes: drinkSizes,
    image: image('Blend'),
    imageAlt: 'Blend yogurt M’kaly'
  }
];

export const GALLERY: GalleryImage[] = [
  { src: image('BurgerCrispy'), alt: 'Burger crispy M’kaly', caption: 'Burger crispy' },
  { src: image('HotDogPoulet'), alt: 'Hot-dog poulet M’kaly', caption: 'Hot-dog poulet' },
  { src: image('Tacos'), alt: 'Tacos jambon-poulet M’kaly', caption: 'Tacos jambon-poulet' },
  { src: image('Sandwich'), alt: 'Sandwich crispy M’kaly', caption: 'Sandwich crispy' },
  { src: image('Jelly'), alt: 'Jelly milk tea M’kaly', caption: 'Jelly milk tea' },
  { src: image('Crispy'), alt: 'Assiette crispy M’kaly', caption: 'Assiette crispy' }
];

const phoneNumber = '261361200141';

export const RESTAURANT = {
  address: '4GJR+XWM, Androhibe',
  openingDays: 'Du lundi au samedi',
  hours: '11 h à 19 h',
  phone: '036 12 001 41',
  phoneLink: `tel:+${phoneNumber}`,
  mapsLink: 'https://maps.app.goo.gl/JcwJArzpeM2Y1xN7A',
  socials: [
    {
      name: 'Instagram',
      short: 'Ig',
      url: 'https://www.instagram.com/m_kaly_?utm_source=ig_web_button_share_sheet&knvt=ZDNlZDc0MzIxNw=='
    },
    {
      name: 'Facebook',
      short: 'Fb',
      url: 'https://www.facebook.com/profile.php?id=61579094084879'
    },
    {
      name: 'TikTok',
      short: 'Tk',
      url: 'https://www.tiktok.com/@m_kaly_?is_from_webapp=1&sender_device=pc'
    }
  ]
};
