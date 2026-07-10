import type { Testimonial } from "../types";

const avatar = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=200&q=80`;

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Camille Dubois",
    role: "Cliente régulière",
    rating: 5,
    quote:
      "Un cadre magnifique, un service impeccable et des plats d'une finesse rare. Le croque-monsieur truffé est devenu mon péché mignon.",
    avatar: avatar("photo-1544005313-94ddf0286df2"),
    date: "Mars 2026",
  },
  {
    id: "t2",
    name: "Thomas Lefèvre",
    role: "Food blogger",
    rating: 5,
    quote:
      "Café Lumière réinvente la pause déjeuner parisienne. Chaque assiette raconte une histoire, chaque café est préparé avec passion.",
    avatar: avatar("photo-1500648767791-00dcc994a43e"),
    date: "Février 2026",
  },
  {
    id: "t3",
    name: "Sophie Martin",
    role: "Organisatrice d'événements",
    rating: 5,
    quote:
      "Nous avons organisé notre événement d'entreprise ici. L'équipe a été aux petits soins du début à la fin, une adresse à retenir.",
    avatar: avatar("photo-1487412720507-e7ab37603c6f"),
    date: "Janvier 2026",
  },
  {
    id: "t4",
    name: "Julien Rousseau",
    role: "Client régulier",
    rating: 4,
    quote:
      "Le petit-déjeuner du dimanche est un vrai moment de bonheur. Viennoiseries fraîches et ambiance chaleureuse garanties.",
    avatar: avatar("photo-1500917293891-ef795e70e1f6"),
    date: "Décembre 2025",
  },
  {
    id: "t5",
    name: "Léa Girard",
    role: "Cliente",
    rating: 5,
    quote:
      "Une carte des desserts à tomber, en particulier le Paris-Brest revisité. Le personnel est adorable et attentif.",
    avatar: avatar("photo-1489424731084-a5d8b219a5bb"),
    date: "Novembre 2025",
  },
  {
    id: "t6",
    name: "Antoine Bernard",
    role: "Amateur de café",
    rating: 5,
    quote:
      "Enfin un café qui torréfie ses grains avec autant de soin. L'espresso Éthiopie est simplement exceptionnel.",
    avatar: avatar("photo-1492562080023-ab3db95bfbce"),
    date: "Octobre 2025",
  },
];

export const reviewStats = {
  average: 4.9,
  total: 1284,
  breakdown: [
    { stars: 5, percent: 88 },
    { stars: 4, percent: 9 },
    { stars: 3, percent: 2 },
    { stars: 2, percent: 1 },
    { stars: 1, percent: 0 },
  ],
};
