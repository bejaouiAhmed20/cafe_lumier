import { Link } from "react-router-dom";
import Seo from "../components/shared/Seo";

export default function NotFound() {
  return (
    <>
      <Seo title="Page introuvable" description="La page que vous recherchez n'existe pas." />
      <section className="min-h-[70vh] flex items-center justify-center bg-cream">
        <div className="text-center px-6">
          <p className="eyebrow mb-3">Erreur 404</p>
          <h1 className="font-display text-4xl md:text-5xl text-charcoal mb-5">Page introuvable</h1>
          <p className="text-charcoal-light mb-8 max-w-md mx-auto">
            La page que vous recherchez semble ne plus exister ou avoir été déplacée.
          </p>
          <Link to="/" className="btn-primary inline-flex">
            Retour à l'accueil
          </Link>
        </div>
      </section>
    </>
  );
}
