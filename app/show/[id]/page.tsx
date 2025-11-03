import Casts from "@/components/casts";
import Rating from "@/components/rating";
import Reviews from "@/components/reviews";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { fetchShow, fetchDetails } from "@/services/api";
import { ReviewType, ShowType, VideoType } from "@/types/types";
import { Play, Star, StarHalf } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const ShowDetails = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const show: ShowType = await fetchShow(id);
  const trailers: VideoType[] = await fetchDetails("tv", "videos", id);
  const reviews: ReviewType[] = await fetchDetails("tv", "reviews", id);

  let rating = Math.round(show.vote_average) / 2;
  let ratingHalf = false;
  if (rating % 1 !== 0) {
    ratingHalf = true;
    rating -= 0.5;
  }

  const trailer: VideoType | undefined = trailers.find(
    (trail) => trail.site === "YouTube" && trail.type === "Trailer"
  );

  return (
    <div>
      <div className="fixed -z-1 top-0 w-full h-full bg-black">
        <Image
          src={`https://image.tmdb.org/t/p/w1920${show.backdrop_path}`}
          alt=""
          fill
          className="object-cover object-top opacity-30"
        />
      </div>
      <main className="max-w-5xl mx-auto pt-5 flex gap-4">
        <Image
          src={`https://image.tmdb.org/t/p/original/${show.poster_path}`}
          alt=""
          width={400}
          height={200}
          className="h-fit"
        />
        <div className="flex-1 flex flex-col gap-4">
          <section className="flex flex-col gap-2 p-2 rounded-lg bg-black/40 backdrop-blur-xs">
            <header>
              <h1 className="font-bold text-white text-3xl">
                {show.name} ({show.first_air_date?.split("-")[0]})
              </h1>
              {show.name !== show.original_name && (
                <h2 className="font-medium text-xl text-zinc-400">
                  {show.original_name}
                </h2>
              )}
              <h2 className="font-medium text-lg text-zinc-300">
                {show.number_of_seasons > 1
                  ? `${show.number_of_seasons} Seasons (${show.number_of_episodes} Episodes)`
                  : `${show.number_of_episodes} Episodes`}
              </h2>
            </header>
            <div className="flex gap-1">
              {show.genres.map((show) => (
                <Badge key={show.id} variant={"secondary"} className="text-sm">
                  {show.name}
                </Badge>
              ))}
            </div>
            <Rating average={show.vote_average} />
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
            <Badge
              variant={show.status === "Ended" ? "destructive" : undefined}
              className="text-sm"
            >
              {show.status}
            </Badge>
            <p className="text-zinc-300">{show.overview}</p>
          </section>
          <section className="space-y-1">
            <h3 className="font-bold text-white text-xl">Casts</h3>
            {show.cast.length > 0 ? (
              <Casts casts={show.cast} />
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

export default ShowDetails;
