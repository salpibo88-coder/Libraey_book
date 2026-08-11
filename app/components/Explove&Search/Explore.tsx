'use client';

import { useState, useEffect, useMemo } from 'react';
import { Search, Star, Bookmark, BookmarkCheck, X, ArrowUpDown, BookOpen } from 'lucide-react';

interface Book {
  id: number;
  title: string;
  author: string;
  category: string;
  rating: number;
  coverUrl: string;
  description?: string;
  pages?: number;
  year?: number;
}

const SAMPLE_BOOKS: Book[] = [
  {
    id: 1,
    title: 'The Silent Echo',
    author: 'Elena Vance',
    category: 'Mystery',
    rating: 4.8,
    coverUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400',
    description: 'A detective uncovers a decades-old secret buried in a quiet coastal town.',
    pages: 342,
    year: 2021,
  },
  {
    id: 2,
    title: 'Beyond the Stars',
    author: 'Marcus Cole',
    category: 'Sci-Fi',
    rating: 4.6,
    coverUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=400',
    description: 'Humanity’s first interstellar voyage takes an unexpected turn.',
    pages: 418,
    year: 2023,
  },
  {
    id: 3,
    title: 'The Art of Quiet',
    author: 'Sophea Meas',
    category: 'Non-Fiction',
    rating: 4.9,
    coverUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400',
    description: 'A meditative guide to finding stillness in a noisy world.',
    pages: 256,
    year: 2022,
  },
  {
    id: 4,
    title: 'Ember Falls',
    author: 'Lucas Hart',
    category: 'Fantasy',
    rating: 4.5,
    coverUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=400',
    description: 'A young mage must master forbidden fire magic to save her realm.',
    pages: 512,
    year: 2020,
  },
  {
    id: 5,
    title: 'Love in Transit',
    author: 'Nina Bloom',
    category: 'Romance',
    rating: 4.3,
    coverUrl: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&q=80&w=400',
    description: 'Two strangers keep meeting on the same delayed train.',
    pages: 298,
    year: 2024,
  },
  {
    id: 6,
    title: 'City of Shadows',
    author: 'Ray Wolff',
    category: 'Fiction',
    rating: 4.7,
    coverUrl: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=400',
    description: 'Noir-inspired tale of power, loyalty, and betrayal in a rain-soaked metropolis.',
    pages: 376,
    year: 2019,
  },
  {
    id: 7,
    title: 'Quantum Garden',
    author: 'Aria Chen',
    category: 'Sci-Fi',
    rating: 4.4,
    coverUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=400',
    description: 'Parallel realities collide inside a single greenhouse.',
    pages: 390,
    year: 2023,
  },
  {
    id: 8,
    title: 'Whispers of the Lake',
    author: 'Elena Vance',
    category: 'Mystery',
    rating: 4.2,
    coverUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    description: 'A missing person case leads to a forgotten lakeside community.',
    pages: 310,
    year: 2022,
  },
];

type SortOption = 'rating' | 'title' | 'author';

export default function Explore() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [sortBy, setSortBy] = useState<SortOption>('rating');
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const filters = ['All', 'Fiction', 'Non-Fiction', 'Sci-Fi', 'Mystery', 'Fantasy', 'Romance'];

  useEffect(() => {
    const stored = localStorage.getItem('savedBooks');
    if (stored) {
      try {
        setSavedIds(JSON.parse(stored));
      } catch {
        /* ignore */
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('savedBooks', JSON.stringify(savedIds));
  }, [savedIds]);

  const toggleSave = (id: number) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const filteredAndSorted = useMemo(() => {
    let result = SAMPLE_BOOKS.filter((b) => {
      const matchesFilter = activeFilter === 'All' || b.category === activeFilter;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });

    result = [...result].sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      return a.author.localeCompare(b.author);
    });

    return result;
  }, [searchQuery, activeFilter, sortBy]);

  return (
    <div className="min-h-screen bg-[#f8f5f0] text-stone-800">
      {/* ========== HERO ========== */}
      <section className="relative min-h-[420px] sm:min-h-[480px] md:min-h-[540px] lg:min-h-[580px] overflow-hidden">
        <img
          src="https://static.vecteezy.com/system/resources/thumbnails/072/285/237/small/a-long-bright-library-hallway-with-rows-of-books-lining-one-side-large-windows-on-the-other-allow-sunlight-to-stream-in-creating-a-soft-blurred-focus-photo.jpg"
          alt="Library bookshelves"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#f8f5f0]/80 sm:bg-[#f8f5f0]/75" />

        <div className="relative h-full max-w-7xl mx-auto px-5 sm:px-8 md:px-10 py-16 sm:py-20 md:py-24 flex flex-col justify-center">
          <div className="max-w-xl">
            <h1 className="font-serif font-medium text-stone-900 tracking-tight leading-[1.08]
              text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
              Explore.
              <br />
              Read.
              <br />
              Connect.
            </h1>

            <p className="mt-5 sm:mt-6 text-stone-600 leading-relaxed
              text-sm sm:text-base md:text-lg max-w-md">
              At Cozy Books, we believe that every book has the power to transport
              you to new worlds, spark your imagination, and change your life. Our
              curated selection of titles caters to all readers, from the avid
              bookworm to the casual explorer.
            </p>

            <button className="mt-6 sm:mt-8 px-6 sm:px-8 py-2.5 sm:py-3 rounded-full
              bg-[#e8e0d5] text-stone-800 font-medium text-xs sm:text-sm tracking-wide
              hover:bg-[#ddd5c8] active:scale-95 transition">
              CONNECT
            </button>
          </div>
        </div>
      </section>

      {/* ========== STICKY SEARCH + FILTERS ========== */}
      <section className="sticky top-0 z-20 bg-[#f8f5f0]/95 backdrop-blur-md border-b border-stone-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          {/* Search row */}
          <div className="flex items-center gap-3 mb-3 sm:mb-0">
            <div className="flex-1 flex items-center bg-white rounded-full px-3.5 py-2.5
              shadow-sm border border-stone-200 max-w-full sm:max-w-md">
              <Search className="h-4 w-4 text-stone-400 shrink-0" />
              <input
                type="text"
                placeholder="Search title, author, genre..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-2.5 sm:px-3 text-sm text-stone-800 placeholder:text-stone-400
                  focus:outline-none bg-transparent"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="p-1 text-stone-400 hover:text-stone-600"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Sort – always visible */}
            <div className="relative shrink-0">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="appearance-none pl-8 pr-7 py-2.5 text-xs sm:text-sm bg-white
                  border border-stone-200 rounded-full text-stone-700 focus:outline-none
                  cursor-pointer min-w-[120px] sm:min-w-[140px]"
              >
                <option value="rating">Highest Rated</option>
                <option value="title">Title A–Z</option>
                <option value="author">Author A–Z</option>
              </select>
              <ArrowUpDown className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5
                text-stone-400 pointer-events-none" />
            </div>
          </div>

          {/* Filter chips – scrollable on very small screens */}
          <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0 -mx-1 px-1
            scrollbar-hide sm:flex-wrap sm:overflow-visible">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition
                  ${
                    activeFilter === f
                      ? 'bg-stone-800 text-white'
                      : 'bg-white text-stone-600 border border-stone-200 hover:border-stone-400'
                  }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ========== RESULTS ========== */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
        <p className="text-sm text-stone-500 mb-5 sm:mb-6">
          {filteredAndSorted.length} book{filteredAndSorted.length !== 1 ? 's' : ''} found
        </p>

        {filteredAndSorted.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4
            gap-3 sm:gap-5 md:gap-6 lg:gap-7">
            {filteredAndSorted.map((book) => {
              const isSaved = savedIds.includes(book.id);
              return (
                <article
                  key={book.id}
                  className="group bg-white rounded-xl sm:rounded-2xl overflow-hidden
                    shadow-sm border border-stone-100 hover:shadow-lg hover:-translate-y-0.5
                    sm:hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                  onClick={() => setSelectedBook(book)}
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-stone-100">
                    <img
                      src={book.coverUrl}
                      alt={book.title}
                      className="h-full w-full object-cover group-hover:scale-105
                        transition-transform duration-500"
                      loading="lazy"
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSave(book.id);
                      }}
                      className={`absolute top-2 right-2 sm:top-3 sm:right-3 p-1.5 sm:p-2
                        rounded-full backdrop-blur-md transition
                        ${
                          isSaved
                            ? 'bg-stone-800 text-white'
                            : 'bg-white/90 text-stone-600 hover:bg-white'
                        }`}
                      aria-label={isSaved ? 'Remove from saved' : 'Save book'}
                    >
                      {isSaved ? (
                        <BookmarkCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      ) : (
                        <Bookmark className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      )}
                    </button>
                  </div>

                  <div className="p-2.5 sm:p-4">
                    <span className="text-[10px] sm:text-[11px] font-medium text-stone-500
                      uppercase tracking-wider">
                      {book.category}
                    </span>
                    <h3 className="font-serif font-medium text-stone-900 mt-0.5
                      line-clamp-1 text-sm sm:text-base md:text-lg
                      group-hover:text-stone-700">
                      {book.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-500 mb-2 sm:mb-3 truncate">
                      by {book.author}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-0.5 sm:gap-1 text-amber-600">
                        <Star className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-current" />
                        <span className="text-xs sm:text-sm font-medium text-stone-700">
                          {book.rating.toFixed(1)}
                        </span>
                      </div>
                      {book.year && (
                        <span className="text-[10px] sm:text-xs text-stone-400 hidden xs:inline">
                          {book.year}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 sm:py-24">
            <Search className="h-9 w-9 sm:h-10 sm:w-10 text-stone-300 mx-auto mb-3 sm:mb-4" />
            <h3 className="text-base sm:text-lg font-medium text-stone-700">No books found</h3>
            <p className="text-sm text-stone-500 mt-1">Try a different search or filter</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveFilter('All');
              }}
              className="mt-4 sm:mt-5 text-sm font-medium text-stone-700
                underline underline-offset-4 hover:text-stone-900"
            >
              Clear filters
            </button>
          </div>
        )}
      </main>

      {/* ========== DETAIL MODAL ========== */}
      {selectedBook && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center
            p-0 sm:p-4 bg-stone-900/40 backdrop-blur-sm"
          onClick={() => setSelectedBook(null)}
        >
          <div
            className="bg-white w-full sm:max-w-lg sm:rounded-3xl shadow-2xl
              max-h-[92vh] sm:max-h-[90vh] overflow-y-auto
              rounded-t-3xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cover */}
            <div className="relative">
              <img
                src={selectedBook.coverUrl}
                alt={selectedBook.title}
                className="w-full h-48 sm:h-56 object-cover rounded-t-3xl"
              />
              <button
                onClick={() => setSelectedBook(null)}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 p-2 rounded-full
                  bg-black/40 text-white hover:bg-black/60 active:scale-95 transition"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-5 sm:p-6">
              <span className="text-xs font-medium text-stone-500 uppercase tracking-wider">
                {selectedBook.category}
              </span>
              <h2 className="text-xl sm:text-2xl font-serif font-medium text-stone-900 mt-1">
                {selectedBook.title}
              </h2>
              <p className="text-stone-500 text-sm sm:text-base mb-4">
                by {selectedBook.author}
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-5 text-sm text-stone-600">
                <div className="flex items-center gap-1 text-amber-600">
                  <Star className="h-4 w-4 fill-current" />
                  <span className="font-medium text-stone-700">
                    {selectedBook.rating.toFixed(1)}
                  </span>
                </div>
                {selectedBook.pages && (
                  <span className="flex items-center gap-1">
                    <BookOpen className="h-4 w-4" />
                    {selectedBook.pages} pages
                  </span>
                )}
                {selectedBook.year && <span>{selectedBook.year}</span>}
              </div>

              <p className="text-stone-600 leading-relaxed text-sm sm:text-base mb-6">
                {selectedBook.description}
              </p>

              <button
                onClick={() => toggleSave(selectedBook.id)}
                className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-full
                  font-medium text-sm sm:text-base transition active:scale-[0.98]
                  ${
                    savedIds.includes(selectedBook.id)
                      ? 'bg-stone-800 text-white hover:bg-stone-700'
                      : 'bg-[#e8e0d5] text-stone-800 hover:bg-[#ddd5c8]'
                  }`}
              >
                {savedIds.includes(selectedBook.id) ? (
                  <>
                    <BookmarkCheck className="h-5 w-5" />
                    Saved to Library
                  </>
                ) : (
                  <>
                    <Bookmark className="h-5 w-5" />
                    Save to Library
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}