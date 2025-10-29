import ShowsGenreScroll from "@/components/shows-genre-scroll";
import { fetchShowGenres, fetchShowsGenre } from "@/services/api";
import { GenreType, ShowType } from "@/types/types";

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
    <main className="max-w-5xl mx-auto py-5">
      <h1 className="text-3xl font-bold">{genreDetail?.name}</h1>
      <ShowsGenreScroll first={shows} genre={genre} />
    </main>
  );
};

export default ShowsGenrePage;
