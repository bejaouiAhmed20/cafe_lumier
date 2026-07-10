import Seo from "../components/shared/Seo";
import PageHero from "../components/shared/PageHero";
import { restaurantInfo } from "../data/restaurant";

export default function MentionsLegales() {
  return (
    <>
      <Seo title="Mentions légales" description="Mentions légales du site Café Lumière." />
      <PageHero eyebrow="Informations légales" title="Mentions légales" />
      <section className="py-16 md:py-24 bg-white">
        <div className="section-container max-w-3xl prose-legal">
          <LegalSection title="1. Éditeur du site">
            <p>
              Le présent site est édité par la société Café Lumière SAS, au capital de 20 000 €, immatriculée au
              RCS de Paris sous le numéro 812 345 678, dont le siège social est situé au {restaurantInfo.address}.
            </p>
            <p>
              Numéro de TVA intracommunautaire : FR 12 812345678. Directeur de la publication : Antoine Rousseau.
            </p>
          </LegalSection>
          <LegalSection title="2. Hébergement">
            <p>
              Le site est hébergé par un prestataire d'hébergement cloud situé au sein de l'Union Européenne,
              garantissant la conformité avec les réglementations en vigueur en matière de protection des données.
            </p>
          </LegalSection>
          <LegalSection title="3. Propriété intellectuelle">
            <p>
              L'ensemble des contenus présents sur ce site (textes, images, logos, éléments graphiques) sont la
              propriété exclusive de Café Lumière SAS ou de leurs auteurs respectifs et sont protégés par le droit
              de la propriété intellectuelle. Toute reproduction sans autorisation préalable est interdite.
            </p>
          </LegalSection>
          <LegalSection title="4. Responsabilité">
            <p>
              Café Lumière SAS s'efforce d'assurer l'exactitude des informations diffusées sur ce site, sans
              toutefois pouvoir garantir l'exhaustivité ou l'absence de modification depuis leur mise en ligne.
            </p>
          </LegalSection>
          <LegalSection title="5. Contact">
            <p>
              Pour toute question relative aux présentes mentions légales, vous pouvez nous contacter à l'adresse{" "}
              {restaurantInfo.email} ou par téléphone au {restaurantInfo.phone}.
            </p>
          </LegalSection>
        </div>
      </section>
    </>
  );
}

function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-10">
      <h2 className="font-display text-xl text-charcoal mb-3">{title}</h2>
      <div className="text-charcoal-light text-sm leading-relaxed space-y-3">{children}</div>
    </div>
  );
}
