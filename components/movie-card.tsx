"use client";
import { MovieType } from "@/types/types";
import Image from "next/image";
import { useRouter } from "next/navigation";

const MovieCard = ({ movie }: { movie: MovieType }) => {
  const router = useRouter();

  return (
    <div className="bg-black">
      <Image
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt=""
        width={200}
        height={200}
        className="h-80 opacity-80 hover:opacity-100 object-cover cursor-pointer transition-opacity"
        onClick={() => router.push(`/movie/${movie.id}`)}
      />
    </div>
  );
};

export default MovieCard;
