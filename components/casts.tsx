"use client";
import { CastType } from "@/types/types";
import Image from "next/image";
import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";

const Casts = ({ casts }: { casts: CastType[] }) => {
  return (
    <ScrollArea className="h-80 p-2 bg-black/40 backdrop-blur-xs rounded-md">
      <ul className="grid grid-cols-2 gap-2 items-center">
        {casts.map((cast) => (
          <li key={cast.name} className="flex gap-5">
            {cast.profile_path ? (
              <Image
                src={`https://image.tmdb.org/t/p/original/${cast.profile_path}`}
                alt=""
                width={50}
                height={50}
                className="w-15 h-20 object-top object-cover rounded-sm shadow-sm"
              />
            ) : (
              <div className="bg-zinc-300 text-zinc-800 text-xl font-medium flex justify-center items-center w-15 h-20 rounded-sm">
                {cast.name[0]}
              </div>
            )}
            <div className="flex-1">
              <h3 className="text-lg font-medium text-white">{cast.name}</h3>
              <p className="text-sm text-zinc-400">{cast.character}</p>
            </div>
          </li>
        ))}
      </ul>
    </ScrollArea>
  );
};

export default Casts;
