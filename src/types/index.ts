export type MenuBadge = "Nouveau" | "Populaire" | "Végétarien" | "Vegan" | "Épicé";

export type MenuCategoryId =
  | "petit-dejeuner"
  | "dejeuner"
  | "diner"
  | "desserts"
  | "boissons-chaudes"
  | "boissons-froides"
  | "cafes"
  | "thes"
  | "cocktails-sans-alcool";

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  ingredients: string[];
  allergens: string[];
  price: number;
  image: string;
  badges?: MenuBadge[];
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  avatar: string;
  date: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "Ambiance" | "Plats" | "Desserts" | "Boissons" | "Équipe";
  width: number;
  height: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  description: string;
  image: string;
}

export interface ReservationFormData {
  nom: string;
  telephone: string;
  email: string;
  personnes: number;
  date: string;
  heure: string;
  occasion: string;
  message: string;
}
