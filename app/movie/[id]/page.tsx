import Casts from "@/components/casts";
import Rating from "@/components/rating";
import Reviews from "@/components/reviews";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { fetchDetails, fetchMovie } from "@/services/api";
import { MovieType, ReviewType, VideoType } from "@/types/types";
import { Play } from "lucide-react";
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

  const trailer: VideoType | undefined = trailers.find(
    (trail) => trail.site === "YouTube" && trail.type === "Trailer"
  );

  return (
    <div>
      <div className="fixed -z-1 top-0 w-full h-full bg-black">
        <Image
          src={`https://image.tmdb.org/t/p/w1920${movie.backdrop_path}`}
          alt=""
          fill
          className="object-cover object-top opacity-30"
        />
      </div>
      <main className="max-w-5xl mx-auto pt-5 flex gap-4">
        <Image
          src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`}
          alt=""
          width={400}
          height={200}
          className="h-fit"
        />
        <div className="flex-1 flex flex-col gap-4">
          <section className="flex flex-col gap-2 p-2 rounded-lg bg-black/40 backdrop-blur-xs">
            <header>
              <h1 className="font-bold text-white text-3xl">
                {movie.title} ({movie.release_date?.split("-")[0]})
              </h1>
              {movie.title !== movie.original_title && (
                <h2 className="font-medium text-xl text-zinc-400">
                  {movie.original_title}
                </h2>
              )}
            </header>
            <div className="flex gap-1">
              {movie.genres.map((genre) => (
                <Badge key={genre.id} variant={"secondary"} className="text-sm">
                  {genre.name}
                </Badge>
              ))}
            </div>
            <Rating average={movie.vote_average} />
            {trailer && (
              <Link
                target="_blank"
                href={`https://youtube.com/watch?v=${trailer.key}`}
              >
                <Button
                  className="w-fit cursor-pointer"
                  variant={"destructive"}
                >
                  <Play fill="white" />
                  Watch Trailer
                </Button>
              </Link>
            )}
            <div className="flex gap-2">
              {movie.revenue > 0 && (
                <h3 className="font-medium text-sm text-zinc-400">
                  Revenue: $
                  {movie.revenue > 1_000_000
                    ? `${Math.round(movie.revenue / 1_000_000)}M`
                    : `${Math.round(movie.revenue / 1_000)}K`}
                </h3>
              )}
              {movie.budget > 0 && (
                <h3 className="font-medium text-sm text-zinc-400">
                  Budget: $
                  {movie.budget > 1_000_000
                    ? `${Math.round(movie.budget / 1_000_000)}M`
                    : `${Math.round(movie.budget / 1_000)}K`}
                </h3>
              )}
            </div>
            <p className="text-zinc-300">{movie.overview}</p>
          </section>
          <section className="space-y-1">
            <h3 className="font-bold text-white text-xl">Casts</h3>
            {movie.cast.length > 0 ? (
              <Casts casts={movie.cast} />
            ) : (
              <h2 className="text-sm text-zinc-200">No cast info</h2>
            )}
          </section>
          <section>
            <h3 className="font-bold text-white text-xl">Reviews</h3>
            {reviews.length > 0 ? (
              <Reviews reviews={reviews} />
            ) : (
              <h2 className="text-sm text-zinc-200">No reviews</h2>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default MovieDetails;
