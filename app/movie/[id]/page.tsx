import Casts from "@/components/casts";
import { Badge } from "@/components/ui/badge";
import { fetchMovie } from "@/services/api";
import { MovieType } from "@/types/types";
import { Star, StarHalf } from "lucide-react";
import Image from "next/image";

const MovieDetails = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const movie: MovieType = await fetchMovie(id);

  let rating = Math.round(movie.vote_average) / 2;
  let ratingHalf = false;
  if (rating % 1 !== 0) {
    ratingHalf = true;
    rating -= 0.5;
  }

  return (
    <main className="max-w-5xl mx-auto pt-5 flex gap-4">
      <Image
        src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`}
        alt=""
        width={400}
        height={200}
        className="h-fit"
      />
      <div className="flex flex-col gap-4">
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
      </div>
    </main>
  );
};

export default MovieDetails;
