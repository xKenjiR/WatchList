import Hero from "@/components/hero";
import ShowCarousel from "@/components/show-carousel";
import { fetchTypeShows } from "@/services/api";
import { ShowType } from "@/types/types";
import Image from "next/image";

const Show = async () => {
  const popularShows: ShowType[] = await fetchTypeShows("popular");
  const airingMovies: ShowType[] = await fetchTypeShows("airing_today");
  const topMovies: ShowType[] = await fetchTypeShows("top_rated");
  return (
    <div>
      <div className="fixed -z-1 top-0 w-full h-full">
        <Image
          src={`https://image.tmdb.org/t/p/w1920${popularShows[0].backdrop_path}`}
          alt=""
          fill
          className="object-cover object-top"
        />
      </div>
      <main className="max-w-5xl mx-auto py-5 space-y-5">
        <Hero hero={{ ...popularShows[0], media_type: "tv" }} />
        <section className="space-y-2 bg-black/40 backdrop-blur-xs p-2 rounded-lg">
          <h2 className="text-xl text-white font-medium">Popular</h2>
          <ShowCarousel shows={popularShows} />
        </section>
        <section className="space-y-2 bg-black/40 backdrop-blur-xs p-2 rounded-lg">
          <h2 className="text-xl text-white font-medium">Airing Today</h2>
          <ShowCarousel shows={airingMovies} />
        </section>
        <section className="space-y-2 bg-black/40 backdrop-blur-xs p-2 rounded-lg">
          <h2 className="text-xl text-white font-medium">Top Rated</h2>
          <ShowCarousel shows={topMovies} />
        </section>
      </main>
    </div>
  );
};

export default Show;
