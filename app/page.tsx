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
                <Image
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt=""
                  width={200}
                  height={200}
                  className="h-80 object-cover"
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>
      <section className="pt-5 space-y-2">
        <h2 className="text-xl font-medium">TV Shows</h2>
        <Carousel opts={{ align: "start" }} className="w-full">
          <CarouselContent>
            {shows.map((show) => (
              <CarouselItem key={show.id} className="md:basis-1/5">
                <Image
                  src={`https://image.tmdb.org/t/p/w500${show.poster_path}`}
                  alt=""
                  width={200}
                  height={200}
                  className="h-80 object-cover"
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>
    </main>
  );
};

export default Home;
