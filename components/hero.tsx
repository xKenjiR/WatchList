import { fetchDetails, fetchMovie, fetchShow } from "@/services/api";
import { MovieType, ShowType, VideoType } from "@/types/types";
import { Badge } from "@/components/ui/badge";
import Rating from "@/components/rating";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const Hero = async ({ hero }: { hero: MovieType | ShowType }) => {
  let heroDetails: MovieType | ShowType | undefined = undefined;

  if (hero.media_type === "movie") {
    heroDetails = await fetchMovie(hero.id.toString());
  } else if (hero.media_type === "tv") {
    heroDetails = await fetchShow(hero.id.toString());
  }

  if (heroDetails) {
    heroDetails.media_type = hero.media_type;

    const trailers: VideoType[] = await fetchDetails(
      hero.media_type,
      "videos",
      hero.id.toString()
    );

    const trailer: VideoType | undefined = trailers.find(
      (trail) => trail.site === "YouTube" && trail.type === "Trailer"
    );

    return (
      <section className="pt-50 pb-10">
        <div className="space-y-2 bg-black/40 backdrop-blur-xs px-2 py-4 rounded-lg w-[50%]">
          <h1 className="font-medium text-5xl text-white">
            <Link
              href={`/${
                heroDetails.media_type === "movie" ? "movie" : "show"
              }/${heroDetails.id}`}
              className="flex items-end gap-1 hover:gap-2 transition-all"
            >
              {heroDetails.media_type === "movie"
                ? heroDetails.title
                : heroDetails.name}
            </Link>
          </h1>
          <p className="text-white line-clamp-3">{heroDetails.overview}</p>
          <div className="flex gap-1">
            {heroDetails.genres.map((genre) => (
              <Badge key={genre.id} variant={"secondary"} className="text-sm">
                {genre.name}
              </Badge>
            ))}
          </div>
          <Rating average={heroDetails.vote_average} />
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
        </div>
      </section>
    );
  }
  return <></>;
};

export default Hero;
