import MovieCard from "@/components/movie-card";
import ShowCard from "@/components/show-card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { fetchMovies, fetchShows } from "@/services/api";
import { MovieType, ShowType } from "@/types/types";
import Image from "next/image";

const Home = async () => {
  const movies: MovieType[] = await fetchMovies();
  const shows: ShowType[] = await fetchShows();

  return (
    <main className="max-w-5xl mx-auto">
      <section className="pt-5 space-y-2">
        <h2 className="text-xl font-medium">Movies</h2>
        <Carousel opts={{ dragFree: true }} className="w-full">
          <CarouselContent>
            {movies.map((movie) => (
              <CarouselItem key={movie.id} className="md:basis-1/5">
                <MovieCard movie={movie} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>
      <section className="pt-5 space-y-2">
        <h2 className="text-xl font-medium">TV Shows</h2>
        <Carousel opts={{ dragFree: true }} className="w-full">
          <CarouselContent>
            {shows.map((show) => (
              <CarouselItem key={show.id} className="md:basis-1/5">
                <ShowCard show={show} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>
    </main>
  );
};

export default Home;
