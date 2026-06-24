import { useQuery } from "@tanstack/react-query";
import { IMG } from "../api/tmdb";
import type { Movie } from "../types";

interface Props {
  title: string;
  queryKey: string;
  fetcher: () => Promise<Movie[]>;
  onSelect: (id: number) => void;
}

export default function Row({ title, queryKey, fetcher, onSelect }: Props) {
  const { data, isLoading, isError } = useQuery({ queryKey: [queryKey], queryFn: fetcher });

  return (
    <div className="px-4 py-4 md:px-12">
      <h3 className="mb-2 text-lg font-semibold">{title}</h3>
      {isError && <p className="text-sm text-red-400">Couldn't load this row.</p>}
      <div className="row-scroll flex gap-2 overflow-x-auto pb-2">
        {isLoading
          ? Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-40 w-28 flex-none animate-pulse rounded bg-white/10" />
            ))
          : data?.map((m) => (
              <button
                key={m.id}
                onClick={() => onSelect(m.id)}
                className="group relative h-40 w-28 flex-none overflow-hidden rounded transition-transform hover:scale-105"
              >
                <img
                  loading="lazy"
                  src={IMG(m.poster_path)}
                  alt={m.title || m.name}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
      </div>
    </div>
  );
}
