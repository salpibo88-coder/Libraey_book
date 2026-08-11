'use client';

import { useState } from 'react';
import { Star, Bookmark, ArrowLeft, Search } from 'lucide-react';
import Link from 'next/link';

interface Book {
  id: number;
  slug: string;
  title: string;
  author: string;
  cover: string;
  rating: number;
  pages: number;
  featured?: boolean;
}

const recommended: Book[] = [
  { id: 1, slug: 'the-silent-echo',   title: 'The Silent Echo',   author: 'Elena Vance', cover: 'https://m.media-amazon.com/images/I/91IRaxGUB3L._AC_UF1000,1000_QL80_.jpg', rating: 4.8, pages: 312 },
  { id: 2, slug: 'city-of-shadows',   title: 'City of Shadows',   author: 'Ray Wolff',   cover: 'https://m.media-amazon.com/images/I/71ypSKXdaeL._AC_UF1000,1000_QL80_.jpg', rating: 4.7, pages: 289 },
  { id: 3, slug: 'ember-falls',       title: 'Ember Falls',       author: 'Lucas Hart',  cover: 'https://m.media-amazon.com/images/I/91kFayMtueL._AC_UF1000,1000_QL80_.jpg', rating: 4.5, pages: 378 },
  { id: 4, slug: 'the-last-wanderer', title: 'The Last Wanderer', author: 'Mia Chen',    cover: 'https://m.media-amazon.com/images/I/81MUmcMcTuL._AC_UF1000,1000_QL80_.jpg', rating: 4.6, pages: 340 },
];

const allBooks: Book[] = [
  { id: 5,  slug: 'the-fact-of-a-body', title: 'The Fact of a Body', author: 'A. Marzano',   cover: 'https://m.media-amazon.com/images/I/91IRaxGUB3L._AC_UF1000,1000_QL80_.jpg', rating: 4.9, pages: 400, featured: true },
  { id: 6,  slug: 'the-bees',           title: 'The Bees',           author: 'Laline Paull', cover: 'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1384018069i/18652002.jpg', rating: 4.4, pages: 360 },
  { id: 7,  slug: 'the-room',           title: 'The Room',           author: 'Jonas K.',     cover: 'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1394827919i/17830958.jpg', rating: 4.3, pages: 210 },
  { id: 8,  slug: 'love-in-transit',    title: 'Love in Transit',    author: 'Nina Bloom',   cover: 'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1735282139i/223012823.jpg', rating: 4.3, pages: 275 },
  { id: 9,  slug: 'midnight-crossing',  title: 'Midnight Crossing',  author: 'Sam Torres',   cover: 'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1529942499i/38587350.jpg', rating: 4.6, pages: 298 },
  { id: 10, slug: 'the-paper-kingdom',  title: 'The Paper Kingdom',  author: 'Ana White',    cover: 'https://m.media-amazon.com/images/I/81MllnYio2L._AC_UF1000,1000_QL80_.jpg', rating: 4.5, pages: 322 },
];

const filterTags = ['All', 'Classic', 'Contemporary', 'Drama', 'Adventure', 'Literary'];

function BookCard({ book }: { book: Book }) {
  return (
    <Link
      href={`/book/fiction/read/${book.slug}`}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition group block"
    >
      <div className="relative aspect-2/3 overflow-hidden">
        <img src={book.cover} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      </div>
      <div className="p-3">
        <h3 className="font-bold text-gray-900 text-sm truncate">{book.title}</h3>
        <p className="text-gray-400 text-xs mt-0.5">{book.author}</p>
        <div className="flex items-center gap-1 mt-2">
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
          <span className="text-xs font-semibold text-gray-700">{book.rating}</span>
          <span className="text-xs text-gray-400 ml-auto">{book.pages}p</span>
        </div>
      </div>
    </Link>
  );
}

export default function Fiction() {
  const [activeTag, setActiveTag] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = allBooks.filter((b) =>
    b.title.toLowerCase().includes(search.toLowerCase()) ||
    b.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-28 xl:pb-10">
      <header className="sticky top-0 z-30 bg-white border-b border-gray-100 shadow-sm px-4 lg:px-8 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/categories" className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition">
              <ArrowLeft className="h-5 w-5 text-gray-600" />
            </Link>
            <div>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Genre</p>
              <h1 className="text-xl font-extrabold text-gray-900">✨ Fiction</h1>
            </div>
          </div>
          <span className="text-xs font-semibold bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-full">12,400 Books</span>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 lg:px-8 py-8 space-y-10">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-3.5 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search fiction books..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-sm"
          />
        </div>

        {/* Recommended */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-extrabold text-gray-900">Recommended</h2>
            <button className="text-indigo-600 font-semibold text-sm hover:underline">See All</button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {recommended.map((book) => <BookCard key={book.id} book={book} />)}
          </div>
        </section>

        {/* All Fiction */}
        <section>
          <h2 className="text-lg font-extrabold text-gray-900 mb-4">All Fiction</h2>
          <div className="flex gap-2 overflow-x-auto pb-3 mb-5">
            {filterTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                  activeTag === tag ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white text-gray-600 border border-gray-200 hover:border-indigo-400'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {filtered.map((book) => (
              <Link
                key={book.id}
                href={`/book/fiction/read/${book.slug}`}
                className={`bg-white rounded-2xl shadow-sm border overflow-hidden hover:shadow-md transition group relative block ${
                  book.featured ? 'border-indigo-300 ring-2 ring-indigo-100' : 'border-gray-100'
                }`}
              >
                {book.featured && (
                  <span className="absolute top-2 right-2 z-10 bg-amber-400 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow">
                    ★ Top Pick
                  </span>
                )}
                <div className="relative aspect-2/3 overflow-hidden">
                  <img src={book.cover} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-3">
                  <h3 className="font-bold text-gray-900 text-sm truncate">{book.title}</h3>
                  <p className="text-gray-400 text-xs mt-0.5">{book.author}</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      <span className="text-xs font-semibold text-gray-700">{book.rating}</span>
                    </div>
                    <Bookmark className="h-4 w-4 text-indigo-300" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <Search className="h-8 w-8 mx-auto mb-2 opacity-40" />
              <p className="text-sm font-medium">No books found for &ldquo;{search}&rdquo;</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
