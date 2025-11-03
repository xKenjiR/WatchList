import ReviewContent from "@/components/review-content";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ReviewType } from "@/types/types";
import Rating from "./rating";

const Reviews = ({ reviews }: { reviews: ReviewType[] }) => {
  return (
    <ul className="flex flex-col gap-2 py-2">
      {reviews.map((review, index) => {
        return (
          <li
            key={index}
            className="shadow-sm bg-white p-2 rounded-md opacity-50 hover:opacity-90 transition-opacity"
          >
            <div className="border-b border-zinc-400 py-2 mb-2 space-y-1">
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
              <Rating average={review.author_details.rating} small />
            </div>
            <ReviewContent content={review.content} />
          </li>
        );
      })}
    </ul>
  );
};

export default Reviews;
