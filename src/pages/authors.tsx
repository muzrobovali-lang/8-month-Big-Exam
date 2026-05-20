import React, { useState } from "react";
import { popularAuthors, newArrivals } from "../mock/books";
import Icon from "../components/ui/icon";
import { Link } from "react-router-dom";

const Authors: React.FC = () => {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<number | null>(null);

  const filtered = popularAuthors.filter((a) =>
    a.name.toLowerCase().includes(query.toLowerCase()),
  );

  const selectedAuthor = popularAuthors.find((a) => a.id === selected) ?? null;
  const authorBooks = selectedAuthor
    ? newArrivals.filter(
        (b) =>
          b.author
            .toLowerCase()
            .includes(selectedAuthor.name.split(" ")[0].toLowerCase()) ||
          b.author
            .toLowerCase()
            .includes(selectedAuthor.name.split(" ")[1]?.toLowerCase() || ""),
      )
    : [];

  return (
    <div className="min-h-screen bg-[#FBF7F0]/60 py-12">
      <div className="container">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-serif font-semibold text-[#1F2F28]">
            Authors
          </h1>
          <div className="flex items-center gap-3">
            <Link to="/" className="text-sm text-gray-500 hover:underline">
              Home
            </Link>
            <span className="text-sm text-gray-400">/</span>
            <span className="text-sm text-[#1F2F28] font-medium">Authors</span>
          </div>
        </div>

        <div className="bg-white border border-[#EFE7DA] rounded-[28px] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-gray-500">
              Showing {filtered.length} authors
            </p>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="px-3 py-2 border rounded text-sm"
                  placeholder="Search authors"
                />
                <button className="px-3 py-2 border rounded bg-white">
                  <Icon.searchIcon />
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {filtered.map((author) => (
              <button
                key={author.id}
                onClick={() => setSelected(author.id)}
                className="flex flex-col items-center bg-transparent text-left"
              >
                <div
                  className={`w-24 h-24 rounded-full ${author.color} flex items-center justify-center mb-4 shadow-md`}
                >
                  <span className="text-white font-serif text-2xl font-semibold">
                    {author.initials}
                  </span>
                </div>
                <h4 className="text-[#1F2F28] text-sm font-semibold">
                  {author.name}
                </h4>
                <p className="text-[#9AA89F] text-xs mt-1">
                  {author.books} books
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {selectedAuthor && (
        <div
          className="fixed inset-0 bg-black/40 flex items-end md:items-center justify-center z-50"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-t-2xl md:rounded-2xl w-full md:w-3/4 p-6 max-h-[80vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-4 mb-4">
              <div
                className={`w-20 h-20 rounded-xl ${selectedAuthor.color} flex items-center justify-center`}
              >
                <span className="text-white font-serif text-2xl font-semibold">
                  {selectedAuthor.initials}
                </span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#1F2F28]">
                  {selectedAuthor.name}
                </h2>
                <p className="text-sm text-gray-500">
                  {selectedAuthor.books} books
                </p>
              </div>
              <div className="ml-auto">
                <button
                  onClick={() => setSelected(null)}
                  className="px-3 py-2 rounded bg-[#EFE7DA]"
                >
                  Close
                </button>
              </div>
            </div>

            <h3 className="text-lg font-semibold mb-3">
              Books by {selectedAuthor.name.split(" ")[0]}
            </h3>
            {authorBooks.length === 0 ? (
              <p className="text-gray-500">
                No books from this author in the sample list.
              </p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {authorBooks.map((b) => (
                  <div key={b.id} className="flex flex-col">
                    <div
                      className={`aspect-3/4 rounded-2xl p-4 flex items-center justify-center text-center overflow-hidden bg-linear-to-br ${b.gradient}`}
                    >
                      <h4 className="text-white font-serif font-semibold">
                        {b.title}
                      </h4>
                    </div>
                    <div className="mt-2">
                      <div className="text-sm font-semibold text-[#1F2F28]">
                        {b.title}
                      </div>
                      <div className="text-xs text-[#9AA89F]">
                        {b.price ? `$${b.price.toFixed(2)}` : ""}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Authors;
