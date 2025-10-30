"use client";
import { CastType } from "@/types/types";
import Image from "next/image";
import { useState } from "react";

const Casts = ({ casts }: { casts: CastType[] }) => {
  const [less, setLess] = useState(true);
  const showMore = casts.length > 3;
  if (less) {
    casts = casts.slice(0, 3);
  }

  return (
    <ul className="grid grid-cols-2 gap-2 items-center">
      {casts.map((cast) => (
        <li key={cast.name} className="flex gap-2">
          <Image
            src={`https://image.tmdb.org/t/p/original/${cast.profile_path}`}
            alt=""
            width={80}
            height={80}
            className="aspect-square object-cover object-[0_-5px] rounded-full"
          />
          <div>
            <h3 className="text-lg font-medium text-zinc-600">{cast.name}</h3>
            <p className="text-sm text-zinc-500">{cast.character}</p>
          </div>
        </li>
      ))}
      {showMore && (
        <li
          onClick={() => setLess(!less)}
          className="font-medium text-zinc-500 hover:text-zinc-700 cursor-pointer"
        >
          See {less ? "More" : "Less"}...
        </li>
      )}
    </ul>
  );
};

export default Casts;
