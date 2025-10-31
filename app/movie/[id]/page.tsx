import Casts from "@/components/casts";
import Reviews from "@/components/reviews";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { fetchMovie, fetchDetails } from "@/services/api";
import { MovieType, ReviewType, VideoType } from "@/types/types";
import { Play, Star, StarHalf } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const MovieDetails = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const movie: MovieType = await fetchMovie(id);
  const trailers: VideoType[] = await fetchDetails("movie", "videos", id);
  const reviews: ReviewType[] = await fetchDetails("movie", "reviews", id);

  let rating = Math.round(movie.vote_average) / 2;
  let ratingHalf = false;
  if (rating % 1 !== 0) {
    ratingHalf = true;
    rating -= 0.5;
  }

  const trailer: VideoType | undefined = trailers.find(
    (trail) => trail.site === "YouTube" && trail.type === "Trailer"
  );

  return (
    <main className="max-w-5xl mx-auto pt-5 flex gap-4">
      <Image
        src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`}
        alt=""
        width={400}
        height={200}
        className="fixed h-fit"
      />
      <div className="w-100"></div>
      <div className="flex-1 flex flex-col gap-4">
        <section className="flex flex-col gap-2">
          <header>
            <h1 className="font-bold text-3xl">
              {movie.title} ({movie.release_date?.split("-")[0]})
            </h1>
            {movie.title !== movie.original_title && (
              <h2 className="font-medium text-xl text-zinc-700">
                {movie.original_title}
              </h2>
            )}
          </header>
          <div className="flex gap-1">
            {movie.genres.map((genre) => (
              <Badge
                key={genre.id}
                variant={"secondary"}
                className="text-zinc-700 text-sm"
              >
                {genre.name}
              </Badge>
            ))}
          </div>
          <div className="flex">
            <div className="flex">
              {Array.from({ length: 5 }, (v, k) => (
                <Star key={k} fill="#ddd" strokeWidth={0} />
              ))}
            </div>
            <div className="flex absolute">
              {Array.from({ length: rating }, (v, k) => (
                <Star
                  key={k}
                  fill="yellow"
                  strokeWidth={0}
                  className="drop-shadow-xs drop-shadow-zinc-400"
                />
              ))}
              {ratingHalf && (
                <StarHalf
                  fill="yellow"
                  strokeWidth={0}
                  className="drop-shadow-xs drop-shadow-zinc-400"
                />
              )}
            </div>
          </div>
          {trailer && (
            <Link
              target="_blank"
              href={`https://youtube.com/watch?v=${trailer.key}`}
            >
              <Button className="w-fit cursor-pointer" variant={"destructive"}>
                <Play fill="white" />
                Watch Trailer
              </Button>
            </Link>
          )}
          <div className="flex gap-2">
            {movie.revenue > 0 && (
              <h3 className="font-medium text-sm text-zinc-800">
                Revenue: $
                {movie.revenue > 1_000_000
                  ? `${Math.round(movie.revenue / 1_000_000)}M`
                  : `${Math.round(movie.revenue / 1_000)}K`}
              </h3>
            )}
            {movie.budget > 0 && (
              <h3 className="font-medium text-sm text-zinc-800">
                Budget: $
                {movie.budget > 1_000_000
                  ? `${Math.round(movie.budget / 1_000_000)}M`
                  : `${Math.round(movie.budget / 1_000)}K`}
              </h3>
            )}
          </div>
          <p className="text-zinc-700">{movie.overview}</p>
        </section>
        <section className="space-y-1">
          <h3 className="font-bold text-zinc-700 text-xl">Casts</h3>
          {movie.cast.length > 0 ? (
            <Casts casts={movie.cast} />
          ) : (
            <h2 className="text-sm text-zinc-500">No cast info</h2>
          )}
        </section>
        <section>
          <h3 className="font-bold text-zinc-700 text-xl">Reviews</h3>
          {reviews.length > 0 ? (
            <Reviews reviews={reviews} />
          ) : (
            <h2 className="text-sm text-zinc-500">No reviews</h2>
          )}
        </section>
      </div>
    </main>
  );
};

export default MovieDetails;
