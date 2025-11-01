import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { fetchMovieGenres, fetchShowGenres } from "@/services/api";
import { GenreType } from "@/types/types";
import Link from "next/link";
import SearchBar from "@/components/search-bar";

const Header = async () => {
  const movieGenres: GenreType[] = await fetchMovieGenres();
  const showsGenres: GenreType[] = await fetchShowGenres();

  return (
    <header className="z-20 fixed w-full max-w-6xl top-2 left-[50%] -translate-x-[50%] flex justify-between items-center px-6 py-4 rounded-lg bg-black/50 backdrop-blur-sm">
      <Link href={"/"} className="font-bold text-white text-2xl">
        WatchList
      </Link>
      <SearchBar />
      <nav>
        <NavigationMenu>
          <NavigationMenuList className="flex-wrap">
            <NavigationMenuItem>
              <NavigationMenuTrigger>
                <Link href={"/movies"}>Movies</Link>
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="w-40 gap-4">
                  {movieGenres.map((genre) => (
                    <NavigationMenuLink
                      key={genre.id}
                      href={`/movies/${genre.id}`}
                    >
                      {genre.name}
                    </NavigationMenuLink>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>
                <Link href={"/shows"}>TV Shows</Link>
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-40 gap-4">
                  <li>
                    {showsGenres.map((genre) => (
                      <NavigationMenuLink
                        key={genre.id}
                        href={`/shows/${genre.id}`}
                      >
                        {genre.name}
                      </NavigationMenuLink>
                    ))}
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </nav>
    </header>
  );
};

export default Header;
