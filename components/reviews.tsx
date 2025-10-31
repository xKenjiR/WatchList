import { ReviewType } from "@/types/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, StarHalf } from "lucide-react";
import ReviewContent from "@/components/review-content";

const Reviews = ({ reviews }: { reviews: ReviewType[] }) => {
  return (
    <ul className="flex flex-col gap-2 py-2">
      {reviews.map((review, index) => {
        let rating = Math.round(review.author_details.rating) / 2;
        let ratingHalf = false;
        if (rating % 1 !== 0) {
          ratingHalf = true;
          rating -= 0.5;
        }
        return (
          <li key={index} className="shadow-sm p-2 rounded-md">
            <div className="border-b py-2 mb-2 space-y-1">
              <div className="flex items-center gap-1">
                <Avatar>
                  <AvatarImage
                    src={`https://image.tmdb.org/t/p/original/${review.author_details.avatar_path}`}
                  />
                  <AvatarFallback>
                    {review.author_details.name.toUpperCase()[0]}
                  </AvatarFallback>
                </Avatar>
                <h3 className="font-medium">{review.author_details.name}</h3>
                <h2 className="font-medium text-xs text-zinc-600">
                  @{review.author_details.username}
                </h2>
              </div>
              <div className="flex">
                <div className="flex">
                  {Array.from({ length: 5 }, (v, k) => (
                    <Star size={15} key={k} fill="#ddd" strokeWidth={0} />
                  ))}
                </div>
                <div className="flex absolute">
                  {Array.from({ length: rating }, (v, k) => (
                    <Star
                      size={15}
                      key={k}
                      fill="yellow"
                      strokeWidth={0}
                      className="drop-shadow-xs drop-shadow-zinc-400"
                    />
                  ))}
                  {ratingHalf && (
                    <StarHalf
                      size={15}
                      fill="yellow"
                      strokeWidth={0}
                      className="drop-shadow-xs drop-shadow-zinc-400"
                    />
                  )}
                </div>
              </div>
            </div>
            <ReviewContent content={review.content} />
          </li>
        );
      })}
    </ul>
  );
};

export default Reviews;
