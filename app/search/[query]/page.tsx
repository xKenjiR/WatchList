import SearchScroll from "@/components/search-scroll";
import { fetchSearch } from "@/services/api";
import { MovieType, ShowType } from "@/types/types";

const SearchPage = async ({
  params,
}: {
  params: Promise<{ query: string }>;
}) => {
  const { query } = await params;
  const search: (MovieType | ShowType)[] = await fetchSearch(1, query);
  return (
    <main className="max-w-5xl mx-auto py-5">
      <h1 className="text-3xl font-bold">
        Search: {decodeURIComponent(query)}
      </h1>
      <SearchScroll first={search} query={query} />
    </main>
  );
};

export default SearchPage;
