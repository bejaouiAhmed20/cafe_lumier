import { motion } from "framer-motion";
import type { MenuItem } from "../../types";

const badgeStyles: Record<string, string> = {
  Nouveau: "bg-terracotta text-white",
  Populaire: "bg-gold text-white",
  Végétarien: "bg-sage text-white",
  Vegan: "bg-sage-dark text-white",
  Épicé: "bg-red-500 text-white",
};

export default function MenuItemCard({ item, index = 0 }: { item: MenuItem; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.06 }}
      whileHover={{ y: -6 }}
      className="group bg-white rounded-3xl overflow-hidden shadow-softer hover:shadow-lift transition-shadow duration-400"
    >
      <div className="relative h-52 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        {item.badges && item.badges.length > 0 && (
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {item.badges.map((b) => (
              <span
                key={b}
                className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full ${badgeStyles[b]}`}
              >
                {b}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg text-charcoal leading-snug">{item.name}</h3>
          <span className="font-display text-lg text-terracotta whitespace-nowrap">
            {item.price.toFixed(2)}&nbsp;€
          </span>
        </div>
        <p className="mt-2 text-sm text-charcoal-light leading-relaxed">{item.description}</p>
        <div className="mt-3 pt-3 border-t border-cream-dark text-xs text-charcoal-light/80 space-y-1">
          <p>
            <span className="font-semibold text-charcoal-light">Ingrédients : </span>
            {item.ingredients.join(", ")}
          </p>
          {item.allergens.length > 0 && (
            <p>
              <span className="font-semibold text-charcoal-light">Allergènes : </span>
              {item.allergens.join(", ")}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
