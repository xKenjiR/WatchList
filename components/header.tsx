import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import Link from "next/link";

const Header = () => {
  return (
    <header className="max-w-6xl mx-auto flex justify-between items-center shadow-sm px-4 py-2 rounded-b-md">
      <Link href={"./"} className="font-bold text-zinc-700 text-2xl">
        MovLogo
      </Link>
      <nav>
        <NavigationMenu>
          <NavigationMenuList className="flex-wrap">
            <NavigationMenuItem>
              <NavigationMenuTrigger>Movies</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[150px] gap-4">
                  <li>
                    <NavigationMenuLink>
                      <Link href={"/"}>Action</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink>
                      <Link href={"/"}>Drama</Link>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>TV Shows</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[150px] gap-4">
                  <li>
                    <NavigationMenuLink>
                      <Link href={"/"}>Action & Adventure</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink>
                      <Link href={"/"}>Animation</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink>
                      <Link href={"/"}>Drama</Link>
                    </NavigationMenuLink>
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
