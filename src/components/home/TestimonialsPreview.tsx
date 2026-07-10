import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import { FaQuoteLeft } from "react-icons/fa";
import SectionHeading from "../shared/SectionHeading";
import RatingStars from "../shared/RatingStars";
import { testimonials } from "../../data/testimonials";

export default function TestimonialsPreview() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];

  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="section-container">
        <SectionHeading
          eyebrow="Avis Clients"
          title="Ce que nos clients pensent de nous"
          description="La satisfaction de nos clients est notre plus belle récompense."
        />
        <div className="mt-14 max-w-3xl mx-auto relative">
          <FaQuoteLeft className="text-5xl text-sage-light/40 mx-auto mb-6" />
          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
              className="text-center"
            >
              <p className="font-display text-xl md:text-2xl text-charcoal leading-relaxed">"{t.quote}"</p>
              <div className="mt-6 flex flex-col items-center gap-2">
                <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full object-cover" />
                <p className="font-semibold text-charcoal">{t.name}</p>
                <p className="text-xs text-charcoal-light">{t.role}</p>
                <RatingStars rating={t.rating} />
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-10">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full border border-charcoal/15 flex items-center justify-center hover:bg-charcoal hover:text-white transition-colors"
              aria-label="Avis précédent"
            >
              <HiChevronLeft />
            </button>
            <button
              onClick={next}
              className="w-11 h-11 rounded-full border border-charcoal/15 flex items-center justify-center hover:bg-charcoal hover:text-white transition-colors"
              aria-label="Avis suivant"
            >
              <HiChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
