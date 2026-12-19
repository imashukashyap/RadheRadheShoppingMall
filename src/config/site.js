import heroBackdrop from '../assets/hero-backdrop.jpg';
import officialLogo from '../assets/logo.png';
import mensWearImg from '../assets/collections/mens-wear.jpg';
import womensWearImg from '../assets/collections/womens-wear.jpg';
import kidsWearImg from '../assets/collections/kids-wear.jpg';
import bridalLehengaImg from '../assets/trending/bridal-lehenga.jpg';
import peachSilkSareeImg from '../assets/trending/peach-silk-saree.jpg';
import ivorySherwaniImg from '../assets/trending/ivory-sherwani.jpg';
import emeraldSilkSareeImg from '../assets/trending/emerald-silk-saree.jpg';
import rustChikankariKurtiImg from '../assets/trending/rust-chikankari-kurti.jpg';
import kidsBoyKurtaImg from '../assets/trending/kids-boy-kurta.jpg';
import kidsGirlFestiveImg from '../assets/trending/kids-girl-festive.jpg';
import footerProcession from '../assets/footer-procession.png';

/**
 * Central site configuration — single source of truth for verified brand details.
 */
export const siteConfig = {
  brand: {
    name: 'Radhe Radhe Shopping Mall',
    titleLineOne: 'Radhe Radhe',
    titleLineTwo: 'Shopping Mall',
    monogram: 'RR',
    descriptor: 'Family Apparel & Readymade Garments',
    highlights: [
      'Family Apparel',
      'Readymade Garments',
      'Wholesale & Retail',
    ],
    locationSummary: 'Khushkibagh, Purnea, Bihar',
  },
  logo: {
    src: officialLogo,
    lightSrc: officialLogo,
    alt: 'Radhe Radhe Shopping Mall logo',
  },
  hero: {
    media: {
      src: heroBackdrop,
      alt: '',
    },
  },
  collections: [
    {
      id: 'mens-wear',
      title: "Men's Wear",
      image: mensWearImg,
      alt: "Men's Wear collection at Radhe Radhe Shopping Mall",
    },
    {
      id: 'womens-wear',
      title: "Women's Wear",
      image: womensWearImg,
      alt: "Women's Wear collection at Radhe Radhe Shopping Mall",
    },
    {
      id: 'kids-wear',
      title: "Kids' Wear",
      image: kidsWearImg,
      alt: "Kids' Wear collection at Radhe Radhe Shopping Mall",
    },
  ],
  trendingStyles: [
    {
      id: 'bridal-lehenga',
      title: 'Embroidered Bridal Lehenga',
      category: "Women's Wear",
      image: bridalLehengaImg,
      objectPosition: 'center 56%',
      alt: 'Deep mahogany embroidered bridal lehenga with antique-gold detailing',
    },
    {
      id: 'peach-silk-saree',
      title: 'Peach Banarasi Silk Saree',
      category: "Women's Wear",
      image: peachSilkSareeImg,
      alt: 'Warm peach and gold bordered Banarasi silk saree',
    },
    {
      id: 'ivory-sherwani',
      title: 'Ivory Sherwani & Velvet Shawl',
      category: "Men's Wear",
      image: ivorySherwaniImg,
      alt: 'Textured ivory sherwani paired with a burgundy embroidered shawl',
    },
    {
      id: 'emerald-silk-saree',
      title: 'Emerald & Lilac Silk Saree',
      category: "Women's Wear",
      image: emeraldSilkSareeImg,
      alt: 'Pastel lilac silk saree with vibrant emerald zari border and blouse',
    },
    {
      id: 'rust-chikankari-kurti',
      title: 'Rust Chikankari Embroidered Kurti',
      category: "Women's Wear",
      image: rustChikankariKurtiImg,
      alt: 'Warm rust-brown kurti featuring white chikankari floral embroidery',
    },
    {
      id: 'kids-boy-kurta',
      title: 'Kids Cream Festive Kurta Set',
      category: "Kids' Wear · Boys",
      image: kidsBoyKurtaImg,
      objectPosition: 'center 18%',
      alt: 'Young boy wearing a cream traditional kurta pajama set',
    },
    {
      id: 'kids-girl-festive',
      title: 'Kids Floral Festive Gown',
      category: "Kids' Wear · Girls",
      image: kidsGirlFestiveImg,
      objectPosition: 'center 22%',
      alt: 'Young girl smiling in a pastel floral festive dress with warm lights',
    },
  ],
  footer: {
    processionImage: footerProcession,
  },
  navigation: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'collections', label: 'Collections', href: '#collections' },
    { id: 'location', label: 'Location', href: '#location' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],
  location: {
    name: 'Radhe Radhe Shopping Mall',
    lines: [
      '1st Floor, Om Shiv Shakti Complex,',
      'Khushkibagh, Purnea,',
      'Bihar - 854305.',
    ],
    concise:
      '1st Floor, Om Shiv Shakti Complex, Khushkibagh, Purnea, Bihar - 854305',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Om+Shiv+Shakti+Complex,+Khushkibagh,+Purnea,+Bihar+854305&t=&z=15&ie=UTF8&iwloc=&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Radhe+Radhe+Shopping+Mall,+1st+Floor,+Om+Shiv+Shakti+Complex,+Khushkibagh,+Purnea,+Bihar+854305',
  },
  contact: {
    phone: {
      label: 'Phone',
      display: '+91 94716 55936',
      href: 'tel:+919471655936',
    },
    email: {
      label: 'Email',
      display: 'radheradhefashion@gmail.com',
      href: 'mailto:radheradhefashion@gmail.com',
    },
    instagram: {
      label: 'Instagram',
      display: '@radheradheshopping_mall',
      href: 'https://www.instagram.com/radheradheshopping_mall?gwpx=dDdvN29wbTh1Nnk=',
    },
    whatsapp: {
      label: 'WhatsApp',
      display: '+91 94716 55936',
      href: 'https://wa.me/919471655936',
    },
  },
};
