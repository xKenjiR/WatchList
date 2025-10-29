"use client";
import { ShowType } from "@/types/types";
import Image from "next/image";
import { useRouter } from "next/navigation";

const ShowCard = ({ show }: { show: ShowType }) => {
  const router = useRouter();

  return (
    <div className="bg-black">
      <Image
        src={`https://image.tmdb.org/t/p/w500${show.poster_path}`}
        alt=""
        width={200}
        height={200}
        className="h-80 opacity-80 hover:opacity-100 object-cover cursor-pointer transition-opacity"
        onClick={() => router.push(`/show/${show.id}`)}
      />
    </div>
  );
};

export default ShowCard;
