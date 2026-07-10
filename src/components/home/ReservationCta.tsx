import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";

export default function ReservationCta() {
  return (
    <section className="py-24 md:py-28 bg-sage-dark relative overflow-hidden">
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:block absolute -top-10 -right-10 w-56 h-56 rounded-full bg-white/10"
      />
      <div className="section-container relative text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl md:text-4xl lg:text-5xl text-white max-w-2xl mx-auto"
        >
          Réservez votre table dès maintenant et vivez l'expérience Café Lumière
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-5 text-white/80 max-w-lg mx-auto"
        >
          Que ce soit pour un déjeuner d'affaires, un dîner romantique ou une célébration entre amis.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8"
        >
          <Link
            to="/reservation"
            className="inline-flex items-center gap-2 bg-white text-sage-dark px-8 py-4 rounded-full font-semibold hover:bg-charcoal hover:text-white transition-all hover:-translate-y-0.5 shadow-lift"
          >
            Réserver une table <HiArrowRight />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
