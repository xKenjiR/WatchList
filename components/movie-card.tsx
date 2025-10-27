"use client";
import { MovieType } from "@/types/types";
import Image from "next/image";
import { useRouter } from "next/navigation";

const MovieCard = ({ movie }: { movie: MovieType }) => {
  const router = useRouter();

  return (
    <Image
      src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
      alt=""
      width={200}
      height={200}
      className="h-80 hover:scale-105 object-cover cursor-pointer transition-transform"
      onClick={() => router.push(`/movie/${movie.id}`)}
    />
  );
};

export default MovieCard;
