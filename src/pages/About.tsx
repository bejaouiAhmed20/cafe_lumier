import { motion } from "framer-motion";
import Seo from "../components/shared/Seo";
import PageHero from "../components/shared/PageHero";
import SectionHeading from "../components/shared/SectionHeading";
import { teamMembers } from "../data/team";

const timeline = [
  { year: "2013", title: "Naissance d'une idée", text: "Antoine et Camille imaginent un lieu où café d'exception et cuisine française se rencontrent." },
  { year: "2014", title: "Ouverture du Café Lumière", text: "Premier accueil de nos clients dans le Marais, avec une carte courte et 100% fait maison." },
  { year: "2018", title: "Extension de la salle", text: "Agrandissement de l'établissement pour accueillir davantage de convives et une belle terrasse." },
  { year: "2022", title: "Torréfaction en propre", text: "Lancement de notre propre torréfaction artisanale de cafés d'origine." },
  { year: "2026", title: "Nouvelle carte de saison", text: "Une carte entièrement renouvelée, fruit de plusieurs mois de travail avec nos producteurs partenaires." },
];

export default function About() {
  return (
    <>
      <Seo
        title="À propos"
        description="Découvrez l'histoire, la philosophie et l'équipe du Café Lumière, café-restaurant parisien engagé pour une cuisine fraîche et locale."
      />
      <PageHero
        eyebrow="À propos"
        title="Notre histoire, notre passion"
        description="Depuis plus de dix ans, Café Lumière fait vivre l'art de recevoir à la française."
      />

      <section className="py-20 md:py-28 bg-white">
        <div className="section-container grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow mb-3">Notre philosophie</p>
            <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-5">
              Une adresse pensée comme un cocon lumineux
            </h2>
            <p className="text-charcoal-light leading-relaxed mb-4">
              Café Lumière est né d'une conviction simple : la gastronomie française mérite d'être vécue dans un
              cadre à la fois élégant et chaleureux, loin des codes guindés. Ici, chaque détail — de la vaisselle
              artisanale à la lumière naturelle qui inonde la salle — est pensé pour créer un moment de bien-être.
            </p>
            <p className="text-charcoal-light leading-relaxed">
              Nous travaillons exclusivement avec des producteurs locaux et des artisans passionnés, dans le respect
              des saisons et d'une démarche engagée pour une restauration plus durable.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl overflow-hidden shadow-soft"
          >
            <img
              src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&w=900&q=80"
              alt="Intérieur du Café Lumière"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="section-container">
          <SectionHeading eyebrow="Notre parcours" title="Une aventure en constante évolution" />
          <div className="mt-16 relative max-w-2xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-sage-light/50 md:-translate-x-1/2" />
            <div className="space-y-12">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className={`relative pl-12 md:pl-0 md:w-1/2 ${
                    i % 2 === 0 ? "md:pr-12 md:text-right md:ml-0" : "md:pl-12 md:ml-auto"
                  }`}
                >
                  <div className="absolute left-2.5 md:left-auto md:right-0 md:translate-x-1/2 top-1 w-4 h-4 rounded-full bg-terracotta border-4 border-cream md:[--tw-translate-x:50%]" style={i % 2 !== 0 ? { left: "-8px" } : undefined} />
                  <span className="eyebrow">{item.year}</span>
                  <h3 className="font-display text-xl text-charcoal mt-1 mb-2">{item.title}</h3>
                  <p className="text-charcoal-light text-sm leading-relaxed">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 md:py-28 bg-white">
        <div className="section-container">
          <SectionHeading eyebrow="Notre équipe" title="Les artisans de votre expérience" />
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="rounded-3xl overflow-hidden mb-4 aspect-[4/5]">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-display text-lg text-charcoal">{member.name}</h3>
                <p className="text-terracotta text-sm font-medium mb-2">{member.role}</p>
                <p className="text-charcoal-light text-xs leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
