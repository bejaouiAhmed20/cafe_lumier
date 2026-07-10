import type { EventItem } from "../types";

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const events: EventItem[] = [
  {
    id: "ev-1",
    title: "Soirée dégustation de vins nature",
    date: "18 juillet 2026",
    description:
      "Une soirée conviviale à la découverte de vins nature accompagnés d'un menu spécial en accord mets-vins préparé par notre chef.",
    image: img("photo-1543007630-9710e4a00a20"),
  },
  {
    id: "ev-2",
    title: "Atelier pâtisserie en famille",
    date: "2 août 2026",
    description:
      "Notre chef pâtissière Camille vous accueille pour un atelier ludique autour de la réalisation de croissants maison.",
    image: img("photo-1517244683847-7456b63c5969"),
  },
  {
    id: "ev-3",
    title: "Brunch jazz du dimanche",
    date: "Tous les dimanches",
    description:
      "Un brunch généreux dans une ambiance musicale live, avec un trio de jazz qui accompagne votre matinée en toute élégance.",
    image: img("photo-1555507036-ab1f4038808a"),
  },
  {
    id: "ev-4",
    title: "Café gourmand & torréfacteur invité",
    date: "12 septembre 2026",
    description:
      "Rencontre exclusive avec un torréfacteur partenaire pour une dégustation commentée de nos cafés d'exception.",
    image: img("photo-1447933601403-0c6688de566e"),
  },
];
