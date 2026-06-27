import { useState } from "react";
import type { Book } from "../models/book";

interface BookCardProps extends Book {
  isFavourite: boolean;
  onToggleFavourite: (id: number) => void;
}

export default function BookCard({
  id,
  title,
  author,
  pages,
  year,
  cover,
  plot,
  isFavourite,
  onToggleFavourite,
}: BookCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <article className="group relative rounded-3xl bg-stone-900 border border-stone-800 overflow-hidden shadow-xl hover:-translate-y-1 hover:border-amber-500/50 transition-all duration-300">
      <button
        onClick={() => onToggleFavourite(id)}
        className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-stone-950/80 backdrop-blur border border-stone-700 flex items-center justify-center text-xl hover:scale-110 transition"
        aria-label="Toggle favourite"
      >
        <span className={isFavourite ? "text-red-500" : "text-stone-500"}>
          ♥
        </span>
      </button>

      {!isFlipped ? (
        <>
          <div className="relative h-72 overflow-hidden bg-stone-800 flex items-center justify-center p-4">
  <img
    src={cover}
    alt={title}
    onClick={() => setIsFlipped(true)}
    className="max-h-full max-w-full object-contain cursor-pointer rounded-md shadow-lg group-hover:scale-105 transition-transform duration-500"
  />

  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-stone-950 to-transparent pointer-events-none" />
</div>

          <div className="p-5">
            <p className="text-xs uppercase tracking-[0.25em] text-amber-400 mb-2">
              {year}
            </p>

            <h2 className="text-xl font-bold leading-tight mb-2 line-clamp-2">
              {title}
            </h2>

            <p className="text-stone-400 mb-4">{author}</p>

            <div className="flex items-center justify-between text-sm text-stone-500 border-t border-stone-800 pt-4">
              <span>{pages} pages</span>
              <button
                onClick={() => setIsFlipped(true)}
                className="text-amber-400 hover:text-amber-300 transition"
              >
                Read plot
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="min-h-[420px] p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-amber-400 mb-3">
              Plot
            </p>

            <h2 className="text-2xl font-bold mb-4">{title}</h2>

            <p className="text-stone-300 leading-relaxed text-sm">
              {plot}
            </p>
          </div>

          <button
            onClick={() => setIsFlipped(false)}
            className="mt-6 rounded-xl border border-stone-700 px-4 py-3 text-sm text-stone-300 hover:bg-stone-800 hover:text-white transition"
          >
            Back to cover
          </button>
        </div>
      )}
    </article>
  );
}