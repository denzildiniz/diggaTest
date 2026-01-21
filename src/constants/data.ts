import {
  CarouselItem,
  Category,
  FlipCardType,
  FooterColumn,
  OrganizerType,
  SlideData,
  SocialLink,
  TestimonialType,
  TrendingShow,
} from "@/types";

export const categories: Category[] = [
  { id: "concert", label: "Concert" },
  { id: "club", label: "Club" },
  { id: "musical", label: "Musical" },
  { id: "theatre", label: "Theatre" },
  { id: "show", label: "Show" },
  { id: "standup", label: "Standup" },
  { id: "dance", label: "Dance" },
];

export const trendingShows: TrendingShow[] = [
  {
    name: "The Hellacopters",
    date: "Fri 26th Sep",
    time: "at 20:00-00:00",
    location: "Moriska Paviljongen, Norra Parkgatan 2, Malmö",
    image: "/assets/person.jpg",
  },
  {
    name: "The Electric Vibes",
    date: "Sat 30th Sep",
    time: "from 19:00 to 23:00",
    location: "Stadshuset, Huvudgatan 5, Malmö",
    image: "/assets/person.jpg",
  },
  {
    name: "The Midnight Riders",
    date: "Sat 30th Sep",
    time: "from 19:30 to 23:30",
    location: "Kulturbolaget, Stora Nygatan 3, Malmö",
    image: "/assets/person.jpg",
  },
  {
    name: "The Rockin' Rebels",
    date: "Sat 30th Sep",
    time: "from 19:00 to 23:00",
    location: "Stadshuset, Huvudgatan 5, Malmö",
    image: "/assets/person.jpg",
  },
];

export const eventsCardData = [
  {
    id: 1,
    title: "The Hellacopters",
    date: "Fri 26th Sep, at 20:00–00:00",
    location: "Moriska Paviljongen, Malmö",
    tag: "Concert",
    price: "449 – 595 kr",
    description:
      "Join us for an electrifying night with The Hellacopters. Experience a blend of rock and energy that will keep you on your feet.",
    image: "/assets/hellcopters.svg",
  },
  {
    id: 2,
    title: "Tame Impala",
    date: "Sat 27th Sep, at 19:00–23:00",
    location: "Stadion Paviljongen.",
    tag: "Show",
    price: "399 – 549 kr",
    description:
      "Join us for an electrifying night with The Hellacopters. Experience a blend of rock and energy that will keep you on your feet.",
    image: "/assets/tame.svg",
  },
  {
    id: 3,
    title: "The National",
    date: "Sun 28th Sep, at 18:00–22:00",
    location: "Hipp, Malmö",
    tag: "Club",
    price: "299 – 499 kr",
    description:
      "Join us for an electrifying night with The Hellacopters. Experience a blend of rock and energy that will keep you on your feet.",
    image: "/assets/national_thumb.svg",
  },
  {
    id: 4,
    title: "Lana Del Rey",
    date: "Mon 29th Sep, at 21:00–01:00",
    location: "Malmö Arena,",
    tag: "Dance",
    price: "499 – 699 kr",
    description:
      "Join us for an electrifying night with The Hellacopters. Experience a blend of rock and energy that will keep you on your feet.",
    image: "/assets/lana_del.svg",
  },
];

export const CarouselData: CarouselItem[] = [
  { name: "Classical", type: "image", image: "/assets/jazz.svg" },
  {
    name: "Rock",
    type: "video",
    image: "/assets/drum.svg",
    video: "/videos/testVideo.mp4",
  },
  { name: "Jazz", type: "image", image: "/assets/rave.svg" },
  { name: "sign", type: "image", image: "/assets/jazz.svg" },
  {
    name: "Pop",
    type: "video",
    image: "/assets/jazz.svg",
    video: "/videos/testVideo.mp4",
  },
];

export const flipCards: FlipCardType[] = [
  {
    id: 1,
    title: "The Hellacopters",
    titleBreak: true,
    backTitle: "The Hellacopters",
    image: "/assets/hellacopters.svg",
    venue: "Stadion, Värnhemstorget",
    date: "Sat 27th Sep, 19:00–23:00",
  },
  {
    id: 2,
    title: "The Midnight Howlers",
    titleBreak: true,
    backTitle: "The Midnight Howlers",
    image: "/assets/howlers.svg",
    venue: "Arena Hall",
    date: "Fri 18th Sep, 20:00–22:00",
  },
  {
    id: 3,
    title: "Electric Vortex",
    titleBreak: true,
    backTitle: "Electric Vortex",
    image: "/assets/electric.svg",
    venue: "Club Nova",
    date: "Sun 5th Oct, 18:00–21:00",
  },
  {
    id: 4,
    title: "Neon Shadows",
    titleBreak: true,
    backTitle: "Neon Shadows",
    image: "/assets/neon.svg",
    venue: "Main Stage",
    date: "Thu 12th Sep, 19:30–22:00",
  },
  {
    id: 5,
    type: "placeholder",
  },
  {
    id: 6,
    title: "The Midnight Howlers",
    titleBreak: true,
    backTitle: "The Midnight Howlers",
    image: "/assets/midnight.svg",
    venue: "Live Hall",
    date: "Sat 20th Sep, 20:00–23:00",
  },
  {
    id: 7,
    title: "Rogue Waves",
    titleBreak: false,
    backTitle: "Rogue Waves",
    image: "/assets/waves.svg",
    venue: "Open Grounds",
    date: "Sun 28th Sep, 17:00–20:00",
  },
  {
    id: 8,
    title: "The Sonic Rebels",
    titleBreak: true,
    backTitle: "The Sonic Rebels",
    image: "/assets/rebels.svg",
    venue: "Underground",
    date: "Fri 3rd Oct, 21:00–23:30",
  },
  {
    id: 9,
    title: "Crimson Echoes",
    titleBreak: true,
    backTitle: "Crimson Echoes",
    image: "/assets/echoes.svg",
    venue: "Concert Hall",
    date: "Sat 11th Oct, 19:00–22:00",
  },
];

export const organizers: OrganizerType[] = [
  {
    id: 1,
    name: "Näktertili",
    logo: "/assets/nefertiti_logo.svg",
    width: 140,
    height: 52,
  },
  {
    id: 2,
    name: "Kulturhuset Stadsteatern",
    logo: "/assets/kulturhuset_logo.png.svg",
    width: 142,
    height: 38,
  },
  {
    id: 3,
    name: "Svenska Kyrkan",
    logo: "/assets/svenska_kyrkan_logo.png.svg",
    width: 110,
    height: 110,
  },
  {
    id: 4,
    name: "Stora Teatern",
    logo: "/assets/stora_teatern.png.svg",
    width: 142,
    height: 106,
  },
  {
    id: 5,
    name: "Unga Klara",
    logo: "/assets/unga_klara.png.svg",
    width: 122,
    height: 24,
  },
  {
    id: 6,
    name: "Nalen",
    logo: "/assets/nalen_logo.svg",
    width: 110,
    height: 110,
  },
  // Duplicates for seamless infinite scroll
  {
    id: 7,
    name: "Näktertili",
    logo: "/assets/nefertiti_logo.svg",
    width: 140,
    height: 52,
  },
  {
    id: 8,
    name: "Kulturhuset Stadsteatern",
    logo: "/assets/kulturhuset_logo.png.svg",
    width: 142,
    height: 38,
  },
  {
    id: 9,
    name: "Svenska Kyrkan",
    logo: "/assets/svenska_kyrkan_logo.png.svg",
    width: 110,
    height: 110,
  },
  {
    id: 10,
    name: "Stora Teatern",
    logo: "/assets/stora_teatern.png.svg",
    width: 142,
    height: 106,
  },
  {
    id: 11,
    name: "Unga Klara",
    logo: "/assets/unga_klara.png.svg",
    width: 122,
    height: 24,
  },
  {
    id: 12,
    name: "Nalen",
    logo: "/assets/nalen_logo.svg",
    width: 110,
    height: 110,
  },
];

export const testimonials: TestimonialType[] = [
  {
    id: 1,
    text: "Social platforms make it difficult to discover new culture. With Digga, users get the chance to explore culture that would otherwise be inaccessible. This is a positive development for Sweden’s cultural scene.",
    name: "Karin Bernhardsson",
    company: "From Danachda",
    image: "/assets/carin.svg",
    stars: 5,
  },
  {
    id: 2,
    text: "Digga has completely changed how I find events. Instead of scrolling through multiple sites and feeds, I can see everything in one place and grab tickets instantly. It’s made discovering concerts and theatre in my city so much easier.",
    name: "Jan Gradvall",
    company: "DI Weekend",
    image: "/assets/jan.svg",
    stars: 5,
  },
];

export const footerLinks: FooterColumn[] = [
  {
    title: "Organizers",
    links: [
      { label: "Nordholm", href: "#" },
      { label: "Västra Staden", href: "#" },
      { label: "Sundbyholm", href: "#" },
      { label: "Östra Uppsala", href: "#" },
      { label: "Lindby", href: "#" },
      { label: "Pondby", href: "#" },
    ],
  },
  {
    title: "Locations",
    links: [
      { label: "Stockholm", href: "#" },
      { label: "Gothenburg", href: "#" },
      { label: "Malmö", href: "#" },
      { label: "Uppsala", href: "#" },
      { label: "Linköping", href: "#" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "About", href: "#" },
      { label: "Events", href: "#" },
      { label: "Security", href: "#" },
      { label: "Careers", href: "#" },
    ],
  },
  {
    title: "Categories",
    links: [
      { label: "Rock", href: "#" },
      { label: "Jazz", href: "#" },
      { label: "Hip-Hop", href: "#" },
      { label: "Classical", href: "#" },
      { label: "Electronic", href: "#" },
      { label: "Dance", href: "#" },
    ],
  },
];

export const socialLinks: SocialLink[] = [
  { href: "#", src: "/assets/facebook.svg", alt: "Facebook" },
  { href: "#", src: "/assets/twitter.svg", alt: "Twitter" },
  { href: "#", src: "/assets/instagram.svg", alt: "Instagram" },
  { href: "#", src: "/assets/linkedIn.svg", alt: "Linked In" },
  { href: "#", src: "/assets/youTube.svg", alt: "YouTube" },
];

// heroData.ts
export const slidesData: SlideData[] = [
  {
    id: 1,
    image: "/assets/hero_one.svg",
    title: "Björn Gustafsson Live!",
    date: "Sat 13th Sep · 19:30–21:30",
    location: "Moriska Paviljongen, Norra Parkgatan 2, Malmö",
  },
  {
    id: 2,
    image: "/assets/midnight.svg",
    title: "Midnight Echoes",
    date: "Fri 20th Sep · 20:00",
    location: "Annexet, Stockholm",
  },
  {
    id: 3,
    image: "/assets/howlers.svg",
    title: "The Howlers",
    date: "Sat 28th Sep · 21:00",
    location: "Pustervik, Göteborg",
  },
  {
    id: 4,
    image: "/assets/hellacopters.svg",
    title: "The Hellacopters",
    date: "Fri 4th Oct · 19:00",
    location: "Cirkus, Stockholm",
  },
  {
    id: 5,
    image: "/assets/echoes.svg",
    title: "Echoes of Rock",
    date: "Sat 11th Oct · 20:30",
    location: "Kulturbolaget, Malmö",
  },
];
