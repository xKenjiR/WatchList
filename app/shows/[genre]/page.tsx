import ShowsGenreScroll from "@/components/shows-genre-scroll";
import { fetchShowGenres, fetchShowsGenre } from "@/services/api";
import { GenreType, ShowType } from "@/types/types";
import Image from "next/image";

const ShowsGenrePage = async ({
  params,
}: {
  params: Promise<{ genre: string }>;
}) => {
  const { genre } = await params;
  const genres: GenreType[] = await fetchShowGenres();
  const genreDetail = genres.find((gen) => gen.id === Number(genre));
  const shows: ShowType[] = await fetchShowsGenre(1, genre);
  return (
    <div>
      <div className="fixed -z-1 top-0 w-full h-full">
        <Image
          src={`https://image.tmdb.org/t/p/w1920${shows[0].backdrop_path}`}
          alt=""
          fill
          className="object-cover object-top"
        />
      </div>
      <main className="max-w-5xl mx-auto my-5 p-2 rounded-lg bg-black/30 backdrop-blur-xs">
        <h1 className="text-3xl text-white font-bold">{genreDetail?.name}</h1>
        <ShowsGenreScroll first={shows} genre={genre} />
      </main>
    </div>
  );
};

export default ShowsGenrePage;
