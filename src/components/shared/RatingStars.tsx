import { FaStar, FaRegStar } from "react-icons/fa";

export default function RatingStars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <div className="flex gap-0.5 text-gold" style={{ fontSize: size }}>
      {Array.from({ length: 5 }).map((_, i) =>
        i < Math.round(rating) ? <FaStar key={i} /> : <FaRegStar key={i} />
      )}
    </div>
  );
}
