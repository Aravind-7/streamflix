import { useQuery } from "@tanstack/react-query";
import { tmdb, IMG } from "../api/tmdb";

export default function MovieModal({ id, onClose }: { id: number; onClose: () => void }) {
  const { data, isLoading } = useQuery({
    queryKey: ["detail", id],
    queryFn: () => tmdb.detail(id),
  });

  const trailer = data?.videos?.results.find(
    (v) => v.site === "YouTube" && v.type === "Trailer"
  );

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/80 p-4 md:p-10"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl rounded-lg bg-[#181818]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-xl"
          aria-label="Close"
        >
          ✕
        </button>

        {isLoading && <div className="h-96 animate-pulse rounded-lg bg-white/5" />}

        {data && (
          <>
            {trailer ? (
              <iframe
                title="trailer"
                className="aspect-video w-full rounded-t-lg"
                src={`https://www.youtube.com/embed/${trailer.key}`}
                allowFullScreen
              />
            ) : (
              <img
                src={IMG(data.backdrop_path, "original")}
                alt={data.title}
                className="aspect-video w-full rounded-t-lg object-cover"
              />
            )}

            <div className="p-6">
              <h2 className="text-2xl font-bold">{data.title || data.name}</h2>
              <div className="mt-1 flex items-center gap-3 text-sm text-white/70">
                <span className="text-green-400">
                  {Math.round(data.vote_average * 10)}% match
                </span>
                <span>{(data.release_date || data.first_air_date || "").slice(0, 4)}</span>
                {data.runtime ? <span>{data.runtime} min</span> : null}
              </div>
              <p className="mt-3 text-sm text-white/80">{data.overview}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {data.genres.map((g) => (
                  <span key={g.id} className="rounded-full bg-white/10 px-3 py-1 text-xs">
                    {g.name}
                  </span>
                ))}
              </div>

              {data.credits?.cast?.length ? (
                <>
                  <h4 className="mt-6 mb-2 text-sm font-semibold text-white/70">Cast</h4>
                  <div className="row-scroll flex gap-3 overflow-x-auto pb-2">
                    {data.credits.cast.slice(0, 12).map((c) => (
                      <div key={c.id} className="w-20 flex-none text-center">
                        <img
                          src={
                            c.profile_path
                              ? IMG(c.profile_path)
                              : "https://via.placeholder.com/80x120?text=?"
                          }
                          alt={c.name}
                          className="h-24 w-20 rounded object-cover"
                        />
                        <p className="mt-1 truncate text-xs">{c.name}</p>
                        <p className="truncate text-[10px] text-white/50">{c.character}</p>
                      </div>
                    ))}
                  </div>
                </>
              ) : null}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
