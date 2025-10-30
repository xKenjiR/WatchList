import MovieCard from "@/components/movie-card";
import ShowCard from "@/components/show-card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { MovieType, ShowType } from "@/types/types";

const TrendingCarousel = ({
  trending,
}: {
  trending: (MovieType | ShowType)[];
}) => {
  return (
    <Carousel opts={{ dragFree: true }} className="w-full">
      <CarouselContent>
        {trending.map((trend, index) => (
          <CarouselItem key={index} className="md:basis-1/5">
            {trend.media_type === "movie" ? (
              <MovieCard movie={trend} badge />
            ) : (
              trend.media_type === "tv" && <ShowCard show={trend} badge />
            )}
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};

export default TrendingCarousel;
