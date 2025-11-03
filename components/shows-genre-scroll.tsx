"use client";
import { Spinner } from "@/components/ui/spinner";
import { fetchShowsGenre } from "@/services/api";
import { ShowType } from "@/types/types";
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import ShowCard from "@/components/show-card";

const ShowsGenreScroll = ({
  first,
  genre,
}: {
  first: ShowType[];
  genre: string;
}) => {
  const [shows, setShows] = useState<ShowType[]>(first);
  const [nextPage, setNextPage] = useState(2);
  const [more, setMore] = useState(true);
  const [ref, inView] = useInView();

  const loadShows = async () => {
    const show = await fetchShowsGenre(nextPage, genre);
    if (show.length < 1) setMore(false);
    setNextPage((page) => page + 1);
    setShows((prev) => [...prev, ...show]);
  };

  useEffect(() => {
    if (inView) loadShows();
  }, [inView]);

  return (
    <section className="flex flex-col items-center gap-5 py-5">
      <ul className="grid grid-cols-5 gap-2">
        {shows.map((show, index) => (
          <li key={index}>
            <ShowCard show={show} />
          </li>
        ))}
      </ul>
      {more && <Spinner ref={ref} color="white" className="size-8" />}
    </section>
  );
};

export default ShowsGenreScroll;
