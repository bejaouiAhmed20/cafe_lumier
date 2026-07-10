import { motion } from "framer-motion";
import Seo from "../components/shared/Seo";
import PageHero from "../components/shared/PageHero";
import RatingStars from "../components/shared/RatingStars";
import AnimatedCounter from "../components/shared/AnimatedCounter";
import { testimonials, reviewStats } from "../data/testimonials";

export default function Testimonials() {
  return (
    <>
      <Seo
        title="Avis Clients"
        description="Découvrez les avis authentiques de nos clients sur leur expérience au Café Lumière."
      />
      <PageHero eyebrow="Avis Clients" title="La confiance de nos convives" />

      <section className="py-16 md:py-20 bg-white">
        <div className="section-container">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto items-center bg-cream rounded-3xl p-8 md:p-12 mb-20">
            <div className="text-center">
              <AnimatedCounter to={reviewStats.average} decimals={1} />
              <RatingStars rating={reviewStats.average} size={18} />
              <p className="text-sm text-charcoal-light mt-2">{reviewStats.total} avis vérifiés</p>
            </div>
            <div className="md:col-span-2 space-y-2">
              {reviewStats.breakdown.map((b) => (
                <div key={b.stars} className="flex items-center gap-3 text-sm">
                  <span className="w-10 text-charcoal-light">{b.stars} ★</span>
                  <div className="flex-1 h-2 rounded-full bg-cream-dark overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${b.percent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="h-full bg-gold"
                    />
                  </div>
                  <span className="w-10 text-charcoal-light text-right">{b.percent}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="bg-cream rounded-3xl p-7 shadow-softer hover:shadow-soft transition-shadow"
              >
                <RatingStars rating={t.rating} />
                <p className="mt-4 text-charcoal-light text-sm leading-relaxed">"{t.quote}"</p>
                <div className="mt-5 flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-11 h-11 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-sm text-charcoal">{t.name}</p>
                    <p className="text-xs text-charcoal-light">
                      {t.role} · {t.date}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
