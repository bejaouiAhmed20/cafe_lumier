import { motion } from "framer-motion";
import { GiCoffeeBeans, GiWheat, GiFruitBowl } from "react-icons/gi";
import SectionHeading from "../shared/SectionHeading";

const pillars = [
  {
    icon: GiWheat,
    title: "Produits locaux",
    text: "Nous travaillons main dans la main avec des producteurs franciliens sélectionnés pour leur exigence de qualité.",
  },
  {
    icon: GiCoffeeBeans,
    title: "Torréfaction artisanale",
    text: "Nos grains de café sont torréfiés en petites quantités pour révéler toute la richesse de leurs arômes.",
  },
  {
    icon: GiFruitBowl,
    title: "Fraîcheur garantie",
    text: "Cartes et pâtisseries évoluent au fil des saisons pour vous offrir ce que la nature a de meilleur à offrir.",
  },
];

export default function Philosophy() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="section-container">
        <SectionHeading
          eyebrow="Notre philosophie"
          title="Une cuisine sincère, pensée avec passion"
          description="Chez Café Lumière, chaque assiette est une invitation au voyage entre tradition française et créativité contemporaine."
        />
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="text-center p-8 rounded-3xl bg-cream hover:bg-cream-dark transition-colors duration-300"
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-sage-dark/10 text-sage-dark flex items-center justify-center text-3xl mb-5">
                <p.icon />
              </div>
              <h3 className="font-display text-xl text-charcoal mb-3">{p.title}</h3>
              <p className="text-charcoal-light text-sm leading-relaxed">{p.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
