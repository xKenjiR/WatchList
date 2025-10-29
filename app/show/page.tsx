import ShowCarousel from "@/components/show-carousel";
import { fetchTypeShows } from "@/services/api";
import { ShowType } from "@/types/types";

const Show = async () => {
  const popularShows: ShowType[] = await fetchTypeShows("popular");
  const airingMovies: ShowType[] = await fetchTypeShows("airing_today");
  const topMovies: ShowType[] = await fetchTypeShows("top_rated");
  return (
    <main className="max-w-5xl mx-auto py-5">
      <h1 className="text-3xl font-bold">TV Shows</h1>
      <section className="pt-5 space-y-2">
        <h2 className="text-xl font-medium">Popular</h2>
        <ShowCarousel shows={popularShows} />
      </section>
      <section className="pt-5 space-y-2">
        <h2 className="text-xl font-medium">Airing Today</h2>
        <ShowCarousel shows={airingMovies} />
      </section>
      <section className="pt-5 space-y-2">
        <h2 className="text-xl font-medium">Top Rated</h2>
        <ShowCarousel shows={topMovies} />
      </section>
    </main>
  );
};

export default Show;
