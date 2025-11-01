"use client";
import { MovieType } from "@/types/types";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";

const MovieCard = ({ movie, badge }: { movie: MovieType; badge?: Boolean }) => {
  const router = useRouter();

  return (
    <div className="relative bg-zinc-900 rounded-md transition-all">
      {movie.poster_path ? (
        <Image
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt=""
          width={200}
          height={200}
          className="h-80 rounded-md opacity-80 hover:opacity-100 object-cover cursor-pointer transition-opacity"
          onClick={() => router.push(`/movie/${movie.id}`)}
        />
      ) : (
        <div
          className="h-80 rounded-md opacity-80 hover:opacity-100 bg-zinc-800 flex flex-col items-center justify-center cursor-pointer transition-opacity"
          onClick={() => router.push(`/movie/${movie.id}`)}
        >
          <h3 className="w-[75%] text-white font-medium text-center select-none">
            {movie.title}{" "}
            {movie.release_date && `(${movie.release_date.split("-")[0]})`}
          </h3>
        </div>
      )}
      {badge && (
        <Badge className="absolute bottom-1 right-1 opacity-70 select-none">
          Movie
        </Badge>
      )}
    </div>
  );
};

export default MovieCard;
