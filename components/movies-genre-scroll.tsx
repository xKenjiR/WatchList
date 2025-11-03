"use client";
import { MovieType } from "@/types/types";
import MovieCard from "@/components/movie-card";
import { Spinner } from "@/components/ui/spinner";
import { useEffect, useState } from "react";
import { fetchMoviesGenre } from "@/services/api";
import { useInView } from "react-intersection-observer";

const MoviesGenreScroll = ({
  first,
  genre,
}: {
  first: MovieType[];
  genre: string;
}) => {
  const [movies, setMovies] = useState<MovieType[]>(first);
  const [nextPage, setNextPage] = useState(2);
  const [more, setMore] = useState(true);
  const [ref, inView] = useInView();

  const loadMovies = async () => {
    const mov = await fetchMoviesGenre(nextPage, genre);
    if (mov.length < 1) setMore(false);
    setNextPage((page) => page + 1);
    setMovies((prev) => [...prev, ...mov]);
  };

  useEffect(() => {
    if (inView) loadMovies();
  }, [inView]);

  return (
    <section className="flex flex-col items-center gap-5 py-5">
      <ul className="grid grid-cols-5 gap-2">
        {movies.map((movie, index) => (
          <li key={index}>
            <MovieCard movie={movie} />
          </li>
        ))}
      </ul>
      {more && <Spinner ref={ref} color="white" className="size-8" />}
    </section>
  );
};

export default MoviesGenreScroll;
