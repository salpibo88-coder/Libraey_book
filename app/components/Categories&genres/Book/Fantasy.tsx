'use client';

import { useState } from 'react';
import { Star, Bookmark, ArrowLeft, Search } from 'lucide-react';
import Link from 'next/link';

interface Book { id: number; title: string; author: string; cover: string; rating: number; pages: number; featured?: boolean; }

const recommended: Book[] = [
  { id: 1, title: 'The Way of Kings',      author: 'Brandon Sanderson', cover: 'https://m.media-amazon.com/images/I/71AcXT6kTBL._AC_UF894,1000_QL80_.jpg', rating: 4.9, pages: 1007 },
  { id: 2, title: 'A Game of Thrones',     author: 'George R.R. Martin',cover: 'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1601814319i/822993.jpg', rating: 4.8, pages: 835 },
  { id: 3, title: 'The Name of the Wind',  author: 'Patrick Rothfuss',  cover: 'https://m.media-amazon.com/images/I/91b0C2YNSrL._AC_UF1000,1000_QL80_.jpg', rating: 4.8, pages: 662 },
  { id: 4, title: 'Mistborn',             author: 'Brandon Sanderson', cover: 'https://mpd-biblio-covers.imgix.net/9781250868282.jpg', rating: 4.8, pages: 541 },
];

const allBooks: Book[] = [
  { id: 5, title: 'The Hobbit',            author: 'J.R.R. Tolkien',    cover: 'https://m.media-amazon.com/images/I/710+HcoP38L._AC_UF1000,1000_QL80_.jpg', rating: 4.8, pages: 310, featured: true },
  { id: 6, title: 'Harry Potter',          author: 'J.K. Rowling',      cover: 'https://m.media-amazon.com/images/I/81YOuOGFCJL._AC_UF1000,1000_QL80_.jpg', rating: 4.9, pages: 309 },
  { id: 7, title: 'The Final Empire',      author: 'Brandon Sanderson', cover: 'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1722448068i/6547258.jpg', rating: 4.8, pages: 541 },
  { id: 8, title: 'Assassins Apprentice', author: 'Robin Hobb',        cover: 'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1673728072i/77197.jpg', rating: 4.6, pages: 356 },
  { id: 9, title: 'The Lies of Locke Lamora', author: 'Scott Lynch',   cover: 'https://images2.penguinrandomhouse.com/cover/9780593163382', rating: 4.7, pages: 499 },
  { id: 10, title: 'Good Omens',           author: 'Pratchett & Gaiman',cover: 'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1615552073i/12067.jpg', rating: 4.7, pages: 288 },
];

const filterTags = ['All', 'Epic', 'Urban', 'Dark', 'Cozy', 'Mythology'];

export default function Fantasy() {
  const [activeTag, setActiveTag] = useState('All');
  const [search, setSearch] = useState('');
  const filtered = allBooks.filter(b => b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-28 xl:pb-10">
      <header className="sticky top-0 z-30 bg-white border-b border-gray-100 shadow-sm px-4 lg:px-8 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/categories" className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition"><ArrowLeft className="h-5 w-5 text-gray-600" /></Link>
            <div><p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Genre</p><h1 className="text-xl font-extrabold text-gray-900">🐉 Fantasy</h1></div>
          </div>
          <span className="text-xs font-semibold bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-full">7,200 Books</span>
        </div>
      </header>
      <div className="max-w-6xl mx-auto px-4 lg:px-8 py-8 space-y-10">
        <div className="relative"><Search className="absolute left-4 top-3.5 h-4 w-4 text-gray-400" /><input type="text" placeholder="Search fantasy books..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-sm" /></div>
        <section>
          <div className="flex justify-between items-center mb-4"><h2 className="text-lg font-extrabold text-gray-900">Recommended</h2><button className="text-indigo-600 font-semibold text-sm hover:underline">See All</button></div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {recommended.map(book => (
              <div key={book.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition group">
                <div className="relative aspect-2/3 overflow-hidden"><img src={book.cover} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /></div>
                <div className="p-3"><h3 className="font-bold text-gray-900 text-sm truncate">{book.title}</h3><p className="text-gray-400 text-xs mt-0.5">{book.author}</p><div className="flex items-center gap-1 mt-2"><Star className="h-3 w-3 fill-amber-400 text-amber-400" /><span className="text-xs font-semibold text-gray-700">{book.rating}</span><span className="text-xs text-gray-400 ml-auto">{book.pages}p</span></div></div>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-lg font-extrabold text-gray-900 mb-4">All Fantasy</h2>
          <div className="flex gap-2 overflow-x-auto pb-3 mb-5">{filterTags.map(tag => (<button key={tag} onClick={() => setActiveTag(tag)} className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${activeTag === tag ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white text-gray-600 border border-gray-200 hover:border-indigo-400'}`}>{tag}</button>))}</div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {filtered.map(book => (
              <div key={book.id} className={`bg-white rounded-2xl shadow-sm border overflow-hidden hover:shadow-md transition group relative ${book.featured ? 'border-indigo-300 ring-2 ring-indigo-100' : 'border-gray-100'}`}>
                {book.featured && <span className="absolute top-2 right-2 z-10 bg-amber-400 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow">★ Top Pick</span>}
                <div className="relative aspect-2/3 overflow-hidden"><img src={book.cover} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /></div>
                <div className="p-3"><h3 className="font-bold text-gray-900 text-sm truncate">{book.title}</h3><p className="text-gray-400 text-xs mt-0.5">{book.author}</p><div className="flex items-center justify-between mt-2"><div className="flex items-center gap-1"><Star className="h-3 w-3 fill-amber-400 text-amber-400" /><span className="text-xs font-semibold text-gray-700">{book.rating}</span></div><button className="text-indigo-400 hover:text-indigo-600 transition"><Bookmark className="h-4 w-4" /></button></div></div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
