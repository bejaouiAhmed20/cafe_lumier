import { motion } from "framer-motion";
import AnimatedCounter from "../shared/AnimatedCounter";

const stats = [
  { to: 12, suffix: "", label: "Années d'expérience" },
  { to: 4.9, suffix: "", label: "Note moyenne clients", decimals: 1 },
  { to: 45, suffix: "+", label: "Créations à la carte" },
  { to: 1284, suffix: "+", label: "Avis clients vérifiés" },
];

export default function TodaySpecials() {
  return (
    <section className="relative py-24 md:py-28 bg-charcoal text-white overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1481833761820-0509d3217039?auto=format&fit=crop&w=1600&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="section-container relative">
        <div className="text-center mb-14">
          <p className="eyebrow text-terracotta-light mb-3">La suggestion du jour</p>
          <h2 className="font-display text-3xl md:text-4xl font-medium">
            Filet de bar de ligne, beurre blanc au citron vert
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-white/70">
            Préparé chaque matin par notre chef à partir d'arrivages frais du jour. Disponible en quantité limitée.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-14 border-t border-white/10">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <AnimatedCounter to={s.to} suffix={s.suffix} decimals={s.decimals} className="text-white" />
              <p className="mt-2 text-xs md:text-sm uppercase tracking-widest text-white/60">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
