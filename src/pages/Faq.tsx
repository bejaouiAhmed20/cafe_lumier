import Seo from "../components/shared/Seo";
import PageHero from "../components/shared/PageHero";
import Accordion from "../components/shared/Accordion";
import { faqItems } from "../data/faq";

export default function Faq() {
  return (
    <>
      <Seo
        title="FAQ"
        description="Retrouvez les réponses aux questions fréquemment posées sur le Café Lumière : réservation, accessibilité, options alimentaires et plus."
      />
      <PageHero eyebrow="FAQ" title="Questions fréquentes" description="Toutes les réponses à vos questions les plus courantes." />

      <section className="py-16 md:py-24 bg-cream">
        <div className="section-container max-w-2xl">
          <Accordion items={faqItems} />
        </div>
      </section>
    </>
  );
}
