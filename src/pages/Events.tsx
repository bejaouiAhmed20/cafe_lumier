import { motion } from "framer-motion";
import { HiOutlineCalendar } from "react-icons/hi";
import { Link } from "react-router-dom";
import Seo from "../components/shared/Seo";
import PageHero from "../components/shared/PageHero";
import { events } from "../data/events";

export default function Events() {
  return (
    <>
      <Seo
        title="Événements"
        description="Découvrez les événements à venir au Café Lumière : dégustations, ateliers, brunchs musicaux et rencontres avec nos artisans partenaires."
      />
      <PageHero
        eyebrow="Événements"
        title="Nos rendez-vous à venir"
        description="Dégustations, ateliers et soirées thématiques rythment la vie du Café Lumière tout au long de l'année."
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="section-container grid md:grid-cols-2 gap-8">
          {events.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-cream rounded-3xl overflow-hidden shadow-softer hover:shadow-soft transition-shadow group"
            >
              <div className="h-56 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-7">
                <div className="flex items-center gap-2 text-terracotta text-sm font-semibold mb-3">
                  <HiOutlineCalendar />
                  {event.date}
                </div>
                <h3 className="font-display text-xl text-charcoal mb-2">{event.title}</h3>
                <p className="text-charcoal-light text-sm leading-relaxed">{event.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="section-container text-center mt-16">
          <p className="text-charcoal-light mb-4">Envie de privatiser l'établissement pour votre propre événement ?</p>
          <Link to="/contact" className="btn-primary inline-flex">
            Contactez-nous
          </Link>
        </div>
      </section>
    </>
  );
}
