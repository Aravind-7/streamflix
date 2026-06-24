import { useState } from "react";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Row from "./components/Row";
import MovieModal from "./components/MovieModal";
import SearchResults from "./components/SearchResults";
import { tmdb } from "./api/tmdb";

export default function App() {
  const [selected, setSelected] = useState<number | null>(null);
  const [query, setQuery] = useState("");

  return (
    <div className="min-h-screen pb-12">
      <Navbar onSearch={setQuery} />

      {query.length > 1 ? (
        <SearchResults query={query} onSelect={setSelected} />
      ) : (
        <>
          <Banner onPlay={setSelected} />
          <Row title="Trending Now" queryKey="trending" fetcher={tmdb.trending} onSelect={setSelected} />
          <Row title="Top Rated" queryKey="topRated" fetcher={tmdb.topRated} onSelect={setSelected} />
          <Row title="Popular TV" queryKey="popularTv" fetcher={tmdb.popularTv} onSelect={setSelected} />
          <Row title="Action" queryKey="action" fetcher={tmdb.action} onSelect={setSelected} />
          <Row title="Comedy" queryKey="comedy" fetcher={tmdb.comedy} onSelect={setSelected} />
        </>
      )}

      {selected !== null && <MovieModal id={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
