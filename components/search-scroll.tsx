"use client";
import { MovieType, ShowType } from "@/types/types";
import MovieCard from "@/components/movie-card";
import { Spinner } from "@/components/ui/spinner";
import { useEffect, useState } from "react";
import { fetchSearch } from "@/services/api";
import { useInView } from "react-intersection-observer";
import ShowCard from "@/components/show-card";

const SearchScroll = ({
  first,
  query,
}: {
  first: (MovieType | ShowType)[];
  query: string;
}) => {
  const [search, setSearch] = useState<(MovieType | ShowType)[]>(first);
  const [nextPage, setNextPage] = useState(2);
  const [more, setMore] = useState(true);
  const [ref, inView] = useInView();

  const loadSearch = async () => {
    const mov = await fetchSearch(nextPage, query);
    if (mov.length < 1) setMore(false);
    setNextPage((page) => page + 1);
    setSearch((prev) => [...prev, ...mov]);
  };

  useEffect(() => {
    if (inView) loadSearch();
  }, [inView]);

  return (
    <section className="py-5">
      {first.length > 0 ? (
        <div className="flex flex-col items-center gap-5">
          <ul className="grid grid-cols-5 gap-2">
            {search.map((item, index) =>
              item.media_type === "movie" ? (
                <li key={index}>
                  <MovieCard movie={item} badge />
                </li>
              ) : (
                item.media_type === "tv" && (
                  <li key={index}>
                    <ShowCard show={item} badge />
                  </li>
                )
              )
            )}
          </ul>
          {more && <Spinner ref={ref} className="size-8" />}
        </div>
      ) : (
        <h2 className="font-medium text-zinc-600">No results...</h2>
      )}
    </section>
  );
};

export default SearchScroll;
