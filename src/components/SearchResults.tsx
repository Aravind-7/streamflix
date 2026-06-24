import { useQuery } from "@tanstack/react-query";
import { tmdb, IMG } from "../api/tmdb";

interface Props {
  query: string;
  onSelect: (id: number) => void;
}

export default function SearchResults({ query, onSelect }: Props) {
  const { data, isLoading } = useQuery({
    queryKey: ["search", query],
    queryFn: () => tmdb.search(query),
    enabled: query.length > 1,
  });

  return (
    <div className="px-4 pt-24 md:px-12">
      <h3 className="mb-4 text-lg font-semibold">Results for "{query}"</h3>
      {isLoading && <p className="text-white/60">Searching…</p>}
      {data && data.length === 0 && <p className="text-white/60">No matches found.</p>}
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
        {data?.map((m) => (
          <button
            key={m.id}
            onClick={() => onSelect(m.id)}
            className="overflow-hidden rounded transition-transform hover:scale-105"
          >
            <img
              src={IMG(m.poster_path)}
              alt={m.title || m.name}
              className="aspect-[2/3] w-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
