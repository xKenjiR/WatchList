"use client";
import { MovieType } from "@/types/types";
import Image from "next/image";
import { useRouter } from "next/navigation";

const MovieCard = ({ movie }: { movie: MovieType }) => {
  const router = useRouter();

  return (
    <div className="bg-zinc-900 ">
      {movie.poster_path ? (
        <Image
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt=""
          width={200}
          height={200}
          className="h-80 opacity-80 hover:opacity-100 object-cover cursor-pointer transition-opacity"
          onClick={() => router.push(`/movie/${movie.id}`)}
        />
      ) : (
        <div
          className="h-80 opacity-80 hover:opacity-100 flex flex-col items-center justify-center cursor-pointer transition-opacity"
          onClick={() => router.push(`/movie/${movie.id}`)}
        >
          <h3 className="w-[75%] text-white font-medium text-center select-none">
            {movie.title}{" "}
            {movie.release_date && `(${movie.release_date.split("-")[0]})`}
          </h3>
          <h2 className="w-[75%] text-white font-medium text-center select-none">
            Movie
          </h2>
        </div>
      )}
    </div>
  );
};

export default MovieCard;
