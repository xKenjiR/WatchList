import MovieCard from "@/components/movie-card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { MovieType } from "@/types/types";

const MovieCarousel = ({ movies }: { movies: MovieType[] }) => {
  return (
    <Carousel opts={{ dragFree: true }} className="w-full">
      <CarouselContent>
        {movies.map((movie, index) => (
          <CarouselItem key={index} className="md:basis-1/5">
            <MovieCard movie={movie} />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};

export default MovieCarousel;
