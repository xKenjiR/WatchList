import Casts from "@/components/casts";
import { Badge } from "@/components/ui/badge";
import { fetchShow } from "@/services/api";
import { ShowType } from "@/types/types";
import { Star, StarHalf } from "lucide-react";
import Image from "next/image";

const ShowDetails = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const show: ShowType = await fetchShow(id);

  let rating = Math.round(show.vote_average) / 2;
  let ratingHalf = false;
  if (rating % 1 !== 0) {
    ratingHalf = true;
    rating -= 0.5;
  }

  return (
    <main className="max-w-5xl mx-auto pt-5 flex gap-4">
      <Image
        src={`https://image.tmdb.org/t/p/original/${show.poster_path}`}
        alt=""
        width={400}
        height={200}
        className="h-fit"
      />
      <div className="flex flex-col gap-4">
        <section className="flex flex-col gap-2">
          <header>
            <h1 className="font-bold text-3xl">
              {show.name} ({show.first_air_date?.split("-")[0]})
            </h1>
            {show.name !== show.original_name && (
              <h2 className="font-medium text-xl text-zinc-700">
                {show.original_name}
              </h2>
            )}
            <h2 className="font-medium text-lg text-zinc-500">
              {show.number_of_seasons > 1
                ? `${show.number_of_seasons} Seasons (${show.number_of_episodes} Episodes)`
                : `${show.number_of_episodes} Episodes`}
            </h2>
          </header>
          <div className="flex gap-1">
            {show.genres.map((show) => (
              <Badge
                key={show.id}
                variant={"secondary"}
                className="text-zinc-700 text-sm"
              >
                {show.name}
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
          <Badge
            variant={show.status === "Ended" ? "destructive" : "outline"}
            className="text-sm"
          >
            {show.status}
          </Badge>
          <p className="text-zinc-700">{show.overview}</p>
        </section>
        <section className="space-y-1">
          <h3 className="font-bold text-zinc-700 text-xl">Casts</h3>
          {show.cast.length > 0 ? (
            <Casts casts={show.cast} />
          ) : (
            <h2 className="text-sm text-zinc-500">No cast info</h2>
          )}
        </section>
      </div>
    </main>
  );
};

export default ShowDetails;
