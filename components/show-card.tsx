import { ShowType } from "@/types/types";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const ShowCard = ({ show, badge }: { show: ShowType; badge?: Boolean }) => {
  return (
    <div className="relative bg-zinc-900 rounded-md transition-all">
      <Link href={`/show/${show.id}`}>
        {show.poster_path ? (
          <Image
            src={`https://image.tmdb.org/t/p/w500${show.poster_path}`}
            alt=""
            width={200}
            height={200}
            className="h-80 rounded-md opacity-80 hover:opacity-100 object-cover cursor-pointer transition-opacity"
          />
        ) : (
          <div className="h-80 rounded-md opacity-80 hover:opacity-100 flex flex-col items-center justify-center cursor-pointer transition-opacity">
            <h3 className="w-[75%] text-white font-medium text-center select-none">
              {show.name}{" "}
              {show.first_air_date && `(${show.first_air_date.split("-")[0]})`}
            </h3>
          </div>
        )}
        {badge && (
          <Badge
            className="absolute bottom-1 right-1 opacity-70 select-none"
            variant={"secondary"}
          >
            TV Show
          </Badge>
        )}
      </Link>
    </div>
  );
};

export default ShowCard;
