import React from "react";
import { newArrivals } from "../mock/books";
import Icon from "../components/ui/icon";
import { Link } from "react-router-dom";

const Favorites: React.FC = () => {
  let favIds: number[] = [];
  try {
    const raw = localStorage.getItem("favorites");
    favIds = raw ? JSON.parse(raw) : [];
  } catch {
    favIds = [];
  }

  const favorites = newArrivals.filter((b) => favIds.includes(b.id));

  return (
    <div className="min-h-screen bg-[#FBF7F0]/60 py-12">
      <div className="container">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-serif font-semibold text-[#1F2F28]">
            My Favorites
          </h1>
          <div>
            <Link to="/books" className="text-sm text-gray-500 hover:underline">
              Browse books
            </Link>
          </div>
        </div>

        <div className="bg-white border border-[#EFE7DA] rounded-[28px] p-6 shadow-sm">
          {favorites.length === 0 ? (
            <p className="text-gray-500">You have no favorites yet.</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
              {favorites.map((book) => (
                <div key={book.id} className="flex flex-col">
                  <div
                    className={`relative aspect-3/4 rounded-2xl p-5 flex flex-col items-center justify-center text-center overflow-hidden bg-linear-to-br ${book.gradient}`}
                  >
                    <div className="absolute inset-0 rounded-2xl border border-white/10 pointer-events-none" />
                    <button
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-red-400 flex items-center justify-center text-white"
                      onClick={() => {
                        const raw = localStorage.getItem("favorites");
                        const fav: number[] = raw ? JSON.parse(raw) : [];
                        const next = fav.filter((id) => id !== book.id);
                        localStorage.setItem("favorites", JSON.stringify(next));
                        window.location.reload();
                      }}
                    >
                      <span className="text-sm font-bold">×</span>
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
          )}
        </div>
      </div>
    </div>
  );
};

export default Favorites;
