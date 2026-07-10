import type { GalleryImage } from "../types";

const img = (id: string, w: number, h: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

export const galleryImages: GalleryImage[] = [
  { id: "g1", src: img("photo-1517248135467-4c7edcad34c4", 800, 1000), alt: "Salle du restaurant baignée de lumière", category: "Ambiance", width: 800, height: 1000 },
  { id: "g2", src: img("photo-1414235077428-338989a2e8c0", 800, 600), alt: "Plat signature du chef", category: "Plats", width: 800, height: 600 },
  { id: "g3", src: img("photo-1509042239860-f550ce710b93", 800, 1000), alt: "Cappuccino avec latte art", category: "Boissons", width: 800, height: 1000 },
  { id: "g4", src: img("photo-1517686469429-8bdb88b9f907", 800, 600), alt: "Part de tarte pâtisserie maison", category: "Desserts", width: 800, height: 600 },
  { id: "g5", src: img("photo-1590846406792-0adc7f938f1d", 800, 1100), alt: "Terrasse ensoleillée du café", category: "Ambiance", width: 800, height: 1100 },
  { id: "g6", src: img("photo-1543007630-9710e4a00a20", 800, 600), alt: "Sélection de viennoiseries", category: "Plats", width: 800, height: 600 },
  { id: "g7", src: img("photo-1556910103-1c02745aae4d", 800, 900), alt: "Équipe de salle souriante", category: "Équipe", width: 800, height: 900 },
  { id: "g8", src: img("photo-1551024506-0bccd828d307", 800, 1000), alt: "Fondant au chocolat", category: "Desserts", width: 800, height: 1000 },
  { id: "g9", src: img("photo-1517244683847-7456b63c5969", 800, 600), alt: "Table dressée avec petit-déjeuner", category: "Plats", width: 800, height: 600 },
  { id: "g10", src: img("photo-1461023058943-07fcbe16d735", 800, 1000), alt: "Café glacé servi en terrasse", category: "Boissons", width: 800, height: 1000 },
  { id: "g11", src: img("photo-1600093463592-8e36ae95ef56", 800, 950), alt: "Comptoir en marbre et étagères", category: "Ambiance", width: 800, height: 950 },
  { id: "g12", src: img("photo-1414235077428-338989a2e8c0", 800, 600), alt: "Assiette de dégustation", category: "Plats", width: 800, height: 600 },
  { id: "g13", src: img("photo-1571091718767-18b5b1457add", 800, 1000), alt: "Théière et tasse en porcelaine", category: "Boissons", width: 800, height: 1000 },
  { id: "g14", src: img("photo-1541167760496-1628856ab772", 800, 1000), alt: "Chef en cuisine préparant un plat", category: "Équipe", width: 800, height: 1000 },
  { id: "g15", src: img("photo-1519869325930-281384150729", 800, 700), alt: "Pâtisserie fine sur assiette", category: "Desserts", width: 800, height: 700 },
  { id: "g16", src: img("photo-1481833761820-0509d3217039", 800, 1100), alt: "Vue intérieure chaleureuse du café", category: "Ambiance", width: 800, height: 1100 },
];

export const galleryCategories = ["Tous", "Ambiance", "Plats", "Desserts", "Boissons", "Équipe"] as const;
