import { useEffect, useState } from "react";

interface Props {
  onSearch: (q: string) => void;
}

export default function Navbar({ onSearch }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [value, setValue] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Debounce the search input so we don't fire a request on every keystroke.
  useEffect(() => {
    const id = setTimeout(() => onSearch(value.trim()), 400);
    return () => clearTimeout(id);
  }, [value, onSearch]);

  return (
    <header
      className={`fixed top-0 z-50 flex w-full items-center justify-between px-4 py-3 transition-colors md:px-12 ${
        scrolled ? "bg-[#141414]" : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <h1 className="text-2xl font-extrabold tracking-tight text-brand">STREAMFLIX</h1>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search movies & shows…"
        className="w-40 rounded bg-black/60 px-3 py-1.5 text-sm outline-none ring-1 ring-white/20 transition-all focus:w-56 focus:ring-brand md:w-56 md:focus:w-72"
      />
    </header>
  );
}
