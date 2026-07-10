import type { TeamMember } from "../types";

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=80`;

export const teamMembers: TeamMember[] = [
  {
    id: "team-1",
    name: "Chef Antoine Rousseau",
    role: "Chef exécutif",
    bio: "Formé aux côtés de grands noms de la gastronomie française, Antoine sublime les produits de saison avec une créativité maîtrisée depuis plus de 15 ans.",
    image: img("photo-1583394293214-28ded15ee548"),
  },
  {
    id: "team-2",
    name: "Camille Fontaine",
    role: "Chef pâtissière",
    bio: "Passionnée depuis l'enfance par la pâtisserie, Camille imagine chaque jour des créations sucrées entre tradition et modernité.",
    image: img("photo-1607631568010-a87245c0daf8"),
  },
  {
    id: "team-3",
    name: "Hugo Lambert",
    role: "Chef barista",
    bio: "Champion régional de latte art, Hugo sélectionne personnellement chaque lot de café auprès de torréfacteurs indépendants.",
    image: img("photo-1595475207225-428b62bda831"),
  },
  {
    id: "team-4",
    name: "Élodie Moreau",
    role: "Directrice de salle",
    bio: "Le sourire et l'attention aux détails d'Élodie garantissent à chaque visiteur un accueil chaleureux et personnalisé.",
    image: img("photo-1580489944761-15a19d654956"),
  },
];
