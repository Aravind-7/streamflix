import { useQuery } from "@tanstack/react-query";
import { tmdb, IMG } from "../api/tmdb";

export default function Banner({ onPlay }: { onPlay: (id: number) => void }) {
  const { data } = useQuery({ queryKey: ["trending"], queryFn: tmdb.trending });
  const movie = data?.[Math.floor(Math.random() * Math.min(5, data?.length ?? 1))];
  if (!movie) return <div className="h-[56vh] animate-pulse bg-white/5" />;

  return (
    <section
      className="relative flex h-[60vh] flex-col justify-end px-4 pb-16 md:px-12"
      style={{
        backgroundImage: `linear-gradient(to top, #141414 8%, transparent 50%), linear-gradient(to right, rgba(0,0,0,0.8), transparent 60%), url(${IMG(
          movie.backdrop_path,
          "original"
        )})`,
        backgroundSize: "cover",
        backgroundPosition: "center top",
      }}
    >
      <h2 className="max-w-xl text-3xl font-bold drop-shadow-lg md:text-5xl">
        {movie.title || movie.name}
      </h2>
      <p className="mt-3 max-w-lg text-sm text-white/80 line-clamp-3">{movie.overview}</p>
      <div className="mt-5 flex gap-3">
        <button
          onClick={() => onPlay(movie.id)}
          className="rounded bg-white px-6 py-2 font-semibold text-black transition hover:bg-white/80"
        >
          ▶ Play
        </button>
        <button
          onClick={() => onPlay(movie.id)}
          className="rounded bg-white/20 px-6 py-2 font-semibold backdrop-blur transition hover:bg-white/30"
        >
          More Info
        </button>
      </div>
    </section>
  );
}
