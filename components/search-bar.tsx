"use client";
import {
  InputGroup,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent, useRef } from "react";

const SearchBar = () => {
  const router = useRouter();
  const ref = useRef<HTMLInputElement>(null);
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (ref.current && ref.current.value) {
      router.push(`/search/${ref.current.value}`);
    }
  };

  return (
    <form className="w-full max-w-xs" onSubmit={handleSubmit}>
      <InputGroup className="bg-white/70 border-0">
        <InputGroupInput ref={ref} placeholder="Search..." />
        <InputGroupButton type="submit" className="mr-1 cursor-pointer">
          <Search />
        </InputGroupButton>
      </InputGroup>
    </form>
  );
};

export default SearchBar;
