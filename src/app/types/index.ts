export interface Category {
  id: string;
  label: string;
}

export interface TrendingShow {
  name: string;
  date: string;
  time: string;
  location: string;
  image: string;
}

export interface CarouselItem {
  name: string;
  type: "image" | "video";
  image: string;
  video?: string; 
}

export interface FlipCardType {
  id: number;
  title?: string;
  titleBreak?: boolean;
  backTitle?: string;
  image?: string;
  venue?: string;
  date?: string;
  type?: "placeholder";
}

export interface OrganizerType {
  id: number;
  name: string;
  logo: string;
  width: number;
  height: number;
}


export interface TestimonialType {
  id: number;
  text: string;
  name: string;
  company: string;
  image: string;
  stars: number;
}


export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface SocialLink {
  href: string;
  src: string;
  alt: string;
}

export type BadgeVariant = "concert" | "show" | "club" | "dance";

export interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  className?: string;
}

export interface SlideData {
  id: number;
  image: string;
  title: string;
  date: string;
  location: string;
}

export interface SlideProps {
  slide: SlideData;
  width: number | string;
  height: number;
  isActive: boolean;
}

export interface SlideTransform {
  x?: number;
  y?: number;
  zIndex?: number;
  skewY?: number;
  width?: number | string;
  height?: number;
  hidden?: boolean;
}