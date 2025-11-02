import { Star, StarHalf } from "lucide-react";

const Rating = ({ average, small }: { average: number; small?: boolean }) => {
  let rating = Math.round(average) / 2;
  let ratingHalf = false;
  if (rating % 1 !== 0) {
    ratingHalf = true;
    rating -= 0.5;
  }
  return (
    <div className="flex">
      <div className="flex">
        {Array.from({ length: 5 }, (v, k) => (
          <Star
            key={k}
            size={small ? 15 : undefined}
            fill="#ddd"
            strokeWidth={0}
          />
        ))}
      </div>
      <div className="flex absolute">
        {Array.from({ length: rating }, (v, k) => (
          <Star
            key={k}
            size={small ? 15 : undefined}
            fill="yellow"
            strokeWidth={0}
            className="drop-shadow-xs drop-shadow-zinc-400"
          />
        ))}
        {ratingHalf && (
          <StarHalf
            size={small ? 15 : undefined}
            fill="yellow"
            strokeWidth={0}
            className="drop-shadow-xs drop-shadow-zinc-400"
          />
        )}
      </div>
    </div>
  );
};

export default Rating;
