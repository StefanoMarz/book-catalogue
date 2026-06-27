import BookList from "./components/BookList";
import type { Book } from "./models/book";
import { useEffect, useState } from "react";

function App() {
  const [search, setSearch] = useState("");
  const [searchType, setSearchType] = useState("title");
  const [favourites, setFavourites] = useState<number[]>(() => {
    const saved = localStorage.getItem("favourites");
    return saved ? JSON.parse(saved) : [];
  });
  const [books, setBooks] = useState<Book[]>([]);
  const [showOnlyFavourites, setShowOnlyFavourites] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchBooks() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/books.json");

        if (!response.ok) {
          throw new Error("Failed to fetch books");
        }

        const data = await response.json();
        setBooks(data);
      } catch {
        setError("Something went wrong while loading the books.");
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, []);

  const filteredBooks = books.filter((book) => {
    let matchesSearch = false;

    if (searchType === "title") {
      matchesSearch = book.title.toLowerCase().includes(search.toLowerCase());
    } else if (searchType === "author") {
      matchesSearch = book.author.toLowerCase().includes(search.toLowerCase());
    } else if (searchType === "year") {
      matchesSearch = book.year.toString().includes(search);
    }

    let matchesFavourite = true;

    if (showOnlyFavourites) {
      matchesFavourite = favourites.includes(book.id);
    }

    return matchesSearch && matchesFavourite;
  });

  const toggleFavourite = (id: number) => {
    if (favourites.includes(id)) {
      setFavourites(favourites.filter((favId) => favId !== id));
    } else {
      setFavourites([...favourites, id]);
    }
  };
  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  return (
    <main className="min-h-screen bg-stone-950 text-stone-100 px-6 py-10">
      <section className="max-w-7xl mx-auto">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-amber-400 mb-3">
            Personal Library
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Book Catalogue
          </h1>

          <p className="max-w-2xl mx-auto text-stone-400">
            Explore a curated selection of books, search by title, author or
            year, and save your favourites.
          </p>
        </div>

        <div className="mb-10 bg-stone-900/80 border border-stone-800 rounded-2xl p-5 shadow-lg">
          <div className="grid gap-4 md:grid-cols-[1fr_180px_auto] items-center">
            <input
              type="text"
              placeholder="Search books..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl bg-stone-950 border border-stone-700 px-4 py-3 text-stone-100 placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />

            <select
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
              className="rounded-xl bg-stone-950 border border-stone-700 px-4 py-3 text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="title">Title</option>
              <option value="author">Author</option>
              <option value="year">Year</option>
            </select>

            <label className="flex items-center gap-3 text-sm text-stone-300 cursor-pointer">
              <input
                type="checkbox"
                checked={showOnlyFavourites}
                onChange={() => setShowOnlyFavourites(!showOnlyFavourites)}
                className="accent-amber-500 w-4 h-4"
              />
              Only favourites
            </label>
          </div>

          <p className="mt-4 text-sm text-stone-500">
            Showing {filteredBooks.length} of {books.length} books
          </p>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <p className="text-xl text-stone-300">Caricamento libri...</p>
          </div>
        ) : error ? (
          <div className="text-center py-20 border border-red-900/50 rounded-2xl bg-red-950/20">
            <p className="text-xl font-semibold text-red-300">{error}</p>
            <p className="text-stone-500 mt-2">
              Please check that the books.json file exists.
            </p>
          </div>
        ) : filteredBooks.length > 0 ? (
          <BookList
            books={filteredBooks}
            favourites={favourites}
            onToggleFavourite={toggleFavourite}
          />
        ) : (
          <div className="text-center py-20 border border-dashed border-stone-700 rounded-2xl">
            <p className="text-xl font-semibold text-stone-300">
              Nessun libro trovato
            </p>
            <p className="text-stone-500 mt-2">
              Try changing your search or filters.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
