import React, { useEffect, useState } from "react";
import Icon from "../components/ui/icon";
import { newArrivals, genres } from "../mock/books";
import { Link } from "react-router-dom";

const Books: React.FC = () => {
  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [selectedGenres, setSelectedGenres] = useState<number[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("favorites");
      setFavorites(raw ? JSON.parse(raw) : []);
    } catch {
      setFavorites([]);
    }
  }, []);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem("favorites", JSON.stringify(next));
      return next;
    });
  };

  const filtered = newArrivals.filter((b) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-[#FBF7F0]/60 py-12">
      <div className="container">
        <div className="flex gap-8">
          <aside className="w-72">
            <div className="bg-white border border-[#EFE7DA] rounded-2xl p-6 shadow-sm sticky top-20">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-[#1F2F28]">
                  Filters
                </h3>
                <button
                  type="button"
                  className="text-sm text-green-700 hover:underline"
                  onClick={() => {
                    setQuery("");
                    setSelectedGenres([]);
                  }}
                >
                  Clear all
                </button>
              </div>

              <div className="mb-6">
                <h4 className="text-xs font-medium text-[#9AA89F] mb-3 uppercase tracking-wide">
                  Genre
                </h4>
                <div className="space-y-2">
                  {genres.map((g) => (
                    <label
                      key={g.id}
                      className="flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={selectedGenres.includes(g.id)}
                          onChange={() => {
                            setSelectedGenres((prev) =>
                              prev.includes(g.id)
                                ? prev.filter((x) => x !== g.id)
                                : [...prev, g.id],
                            );
                          }}
                          className="w-4 h-4 text-green-700 rounded"
                        />
                        <div
                          className={`px-2 py-1 rounded ${g.bg} text-sm font-medium text-[#1F2F28]`}
                        >
                          {g.name}
                        </div>
                      </div>
                      <div className="text-sm text-gray-400">{g.books}</div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-xs font-medium text-[#9AA89F] mb-3 uppercase tracking-wide">
                  Price Range
                </h4>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="$5"
                    className="w-1/2 px-3 py-2 border rounded text-sm"
                  />
                  <input
                    type="text"
                    placeholder="$50"
                    className="w-1/2 px-3 py-2 border rounded text-sm"
                  />
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-xs font-medium text-[#9AA89F] mb-3 uppercase tracking-wide">
                  Rating
                </h4>
                <div className="space-y-2 text-sm text-[#1F2F28]">
                  <label className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="text-amber-400">★★★★★</div>
                      <span className="text-xs text-gray-400">& up</span>
                    </div>
                    <span className="text-xs text-gray-400">(342)</span>
                  </label>
                  <label className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="text-amber-400">★★★★☆</div>
                      <span className="text-xs text-gray-400">& up</span>
                    </div>
                    <span className="text-xs text-gray-400">(1,204)</span>
                  </label>
                  <label className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="text-amber-400">★★★☆☆</div>
                      <span className="text-xs text-gray-400">& up</span>
                    </div>
                    <span className="text-xs text-gray-400">(2,890)</span>
                  </label>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-medium text-[#9AA89F] mb-3 uppercase tracking-wide">
                  Language
                </h4>
                <div className="space-y-2">
                  <label className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm text-[#1F2F28]">English</span>
                    </div>
                    <span className="text-sm text-gray-400">8,234</span>
                  </label>
                  <label className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm text-[#1F2F28]">Spanish</span>
                    </div>
                    <span className="text-sm text-gray-400">1,456</span>
                  </label>
                  <label className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm text-[#1F2F28]">French</span>
                    </div>
                    <span className="text-sm text-gray-400">890</span>
                  </label>
                </div>
              </div>
            </div>
          </aside>
          {/* Content */}
          <main className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-3xl font-serif font-semibold text-[#1F2F28]">
                Books
              </h1>
              <div className="flex items-center gap-3">
                <Link to="/" className="text-sm text-gray-500 hover:underline">
                  Home
                </Link>
                <span className="text-sm text-gray-400">/</span>
                <span className="text-sm text-[#1F2F28] font-medium">
                  Books
                </span>
              </div>
            </div>

            <div className="bg-white border border-[#EFE7DA] rounded-[28px] p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-gray-500">
                  Showing 1–{filtered.length} of {newArrivals.length} books
                </p>
                <div className="flex items-center gap-3">
                  <select className="px-3 py-2 border rounded text-sm">
                    <option>Sort by: Newest</option>
                    <option>Price: Low to high</option>
                    <option>Price: High to low</option>
                  </select>
                  <div className="grid grid-cols-2 gap-2">
                    <button className="px-3 py-2 border rounded">Grid</button>
                    <button className="px-3 py-2 border rounded">List</button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {filtered.map((book) => (
                  <div key={book.id} className="flex flex-col">
                    <div
                      className={`relative aspect-3/4 rounded-2xl p-5 flex flex-col items-center justify-center text-center overflow-hidden bg-linear-to-br ${book.gradient}`}
                    >
                      <div className="absolute inset-0 rounded-2xl border border-white/10 pointer-events-none" />
                      <button
                        onClick={() => toggleFavorite(book.id)}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center"
                        aria-label={
                          favorites.includes(book.id)
                            ? "Remove from favorites"
                            : "Add to favorites"
                        }
                      >
                        {favorites.includes(book.id) ? (
                          <Icon.heartFilled />
                        ) : (
                          <Icon.heartOutlineDark />
                        )}
                      </button>
                      <h3 className="text-white font-serif text-lg font-semibold mb-2">
                        {book.title}
                      </h3>
                      <p className="text-white/70 text-[10px] tracking-[0.2em] uppercase">
                        {book.author}
                      </p>
                    </div>

                    <div className="mt-4 px-1">
                      <h4 className="text-[#1F2F28] text-sm font-semibold truncate">
                        {book.title}
                      </h4>
                      <p className="text-[#6B7570] text-xs mt-0.5">
                        {book.author}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-1">
                          <Icon.star />
                          <span className="text-[#6B7570] text-xs">
                            {book.rating}
                          </span>
                        </div>
                        <span className="text-[#1F2F28] text-sm font-semibold">
                          ${book.price.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Books;
