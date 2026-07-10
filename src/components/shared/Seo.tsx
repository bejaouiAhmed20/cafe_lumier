import { Helmet } from "react-helmet-async";
import { restaurantInfo } from "../../data/restaurant";

interface SeoProps {
  title: string;
  description: string;
}

export default function Seo({ title, description }: SeoProps) {
  const fullTitle = `${title} | ${restaurantInfo.name}`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="restaurant.restaurant" />
      <meta name="twitter:card" content="summary_large_image" />
    </Helmet>
  );
}
