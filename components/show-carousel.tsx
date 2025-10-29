import ShowCard from "@/components/show-card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { ShowType } from "@/types/types";

const ShowCarousel = ({ shows }: { shows: ShowType[] }) => {
  return (
    <Carousel opts={{ dragFree: true }} className="w-full">
      <CarouselContent>
        {shows.map((show, index) => (
          <CarouselItem key={index} className="md:basis-1/5">
            <ShowCard show={show} />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};

export default ShowCarousel;
