import Seo from "../components/shared/Seo";
import PageHero from "../components/shared/PageHero";
import { restaurantInfo } from "../data/restaurant";

export default function PolitiqueConfidentialite() {
  return (
    <>
      <Seo
        title="Politique de confidentialité"
        description="Politique de confidentialité et protection des données personnelles du site Café Lumière."
      />
      <PageHero eyebrow="Vos données" title="Politique de confidentialité" />
      <section className="py-16 md:py-24 bg-white">
        <div className="section-container max-w-3xl">
          <LegalSection title="1. Collecte des données personnelles">
            <p>
              Dans le cadre de l'utilisation de nos formulaires de réservation et de contact, nous collectons
              certaines données personnelles : nom, prénom, adresse e-mail, numéro de téléphone, ainsi que les
              informations relatives à votre réservation (date, heure, nombre de convives).
            </p>
          </LegalSection>
          <LegalSection title="2. Finalité du traitement">
            <p>
              Ces données sont utilisées exclusivement pour la gestion de vos réservations, le traitement de vos
              demandes de contact, et, sous réserve de votre consentement explicite, l'envoi de notre newsletter.
            </p>
          </LegalSection>
          <LegalSection title="3. Durée de conservation">
            <p>
              Vos données personnelles sont conservées pendant une durée de 3 ans à compter de notre dernier contact,
              conformément aux recommandations de la CNIL.
            </p>
          </LegalSection>
          <LegalSection title="4. Vos droits">
            <p>
              Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d'un droit
              d'accès, de rectification, de suppression et de portabilité de vos données, ainsi que d'un droit
              d'opposition et de limitation du traitement. Vous pouvez exercer ces droits en nous contactant à
              l'adresse {restaurantInfo.email}.
            </p>
          </LegalSection>
          <LegalSection title="5. Cookies">
            <p>
              Notre site utilise des cookies techniques nécessaires à son bon fonctionnement ainsi que des cookies
              de mesure d'audience. Vous pouvez à tout moment paramétrer votre navigateur pour refuser ces cookies.
            </p>
          </LegalSection>
          <LegalSection title="6. Sécurité">
            <p>
              Nous mettons en œuvre toutes les mesures techniques et organisationnelles appropriées pour garantir
              un niveau de sécurité adapté au risque, notamment pour protéger vos données contre tout accès non
              autorisé, altération ou divulgation.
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
