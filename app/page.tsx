import MovieCard from "@/components/movie-card";
import MovieCarousel from "@/components/movie-carousel";
import ShowCard from "@/components/show-card";
import ShowCarousel from "@/components/show-carousel";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { fetchMovies, fetchShows } from "@/services/api";
import { MovieType, ShowType } from "@/types/types";
import Link from "next/link";

const Home = async () => {
  const movies: MovieType[] = await fetchMovies();
  const shows: ShowType[] = await fetchShows();

  return (
    <main className="max-w-5xl mx-auto py-5">
      <section className="space-y-2">
        <h2 className="text-xl font-medium">
          <Link href={"/movie"}>Movies</Link>
        </h2>
        <MovieCarousel movies={movies} />
      </section>
      <section className="pt-5 space-y-2">
        <h2 className="text-xl font-medium">
          <Link href={"/show"}>TV Shows</Link>
        </h2>
        <ShowCarousel shows={shows} />
      </section>
    </main>
  );
};

export default Home;
