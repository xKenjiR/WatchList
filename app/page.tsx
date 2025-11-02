import Hero from "@/components/hero";
import MovieCarousel from "@/components/movie-carousel";
import ShowCarousel from "@/components/show-carousel";
import TrendingCarousel from "@/components/trending-carousel";
import { fetchMovies, fetchShows, fetchTrending } from "@/services/api";
import { MovieType, ShowType } from "@/types/types";
import Image from "next/image";
import Link from "next/link";

const Home = async () => {
  const trending: (MovieType | ShowType)[] = await fetchTrending();
  const movies: MovieType[] = await fetchMovies();
  const shows: ShowType[] = await fetchShows();

  return (
    <div>
      <div className="fixed -z-1 top-0 w-full h-full">
        <Image
          src={`https://image.tmdb.org/t/p/w1920${trending[0].backdrop_path}`}
          alt=""
          fill
          className="object-cover object-top"
        />
      </div>
      <main className="max-w-5xl mx-auto py-5 space-y-5">
        <Hero hero={trending[0]} />
        <section className="space-y-2 bg-black/40 backdrop-blur-xs p-2 rounded-lg">
          <h2 className="text-xl text-white font-medium select-none">
            Trending
          </h2>
          <TrendingCarousel trending={trending} />
        </section>
        <section className="space-y-2 bg-black/40 backdrop-blur-xs p-2 rounded-lg">
          <h2 className="text-xl font-medium text-white transition-colors">
            <Link href={"/movies"}>Movies</Link>
          </h2>
          <MovieCarousel movies={movies} />
        </section>
        <section className="space-y-2 bg-black/40 backdrop-blur-xs p-2 rounded-lg">
          <h2 className="text-xl font-medium text-white transition-colors">
            <Link href={"/shows"}>TV Shows</Link>
          </h2>
          <ShowCarousel shows={shows} />
        </section>
      </main>
    </div>
  );
};

export default Home;
