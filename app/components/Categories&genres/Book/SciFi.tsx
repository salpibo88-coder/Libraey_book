'use client';

import { useState } from 'react';
import { Star, Bookmark, ArrowLeft, Search } from 'lucide-react';
import Link from 'next/link';

interface Book { id: number; title: string; author: string; cover: string; rating: number; pages: number; featured?: boolean; }

const recommended: Book[] = [
  { id: 1, title: 'Dune',                  author: 'Frank Herbert',     cover: 'https://m.media-amazon.com/images/I/81TmnPZWb0L._AC_UF1000,1000_QL80_.jpg', rating: 4.8, pages: 688 },
  { id: 2, title: 'The Martian',           author: 'Andy Weir',         cover: 'https://cdn.waterstones.com/bookjackets/large/9780/0919/9780091956141.jpg', rating: 4.8, pages: 369 },
  { id: 3, title: 'Project Hail Mary',     author: 'Andy Weir',         cover: 'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1607709203i/55313155.jpg', rating: 4.9, pages: 476 },
  { id: 4, title: 'Enders Game',          author: 'Orson Scott Card',  cover: 'https://m.media-amazon.com/images/I/81c2Rdl-TXL._AC_UF1000,1000_QL80_.jpg', rating: 4.7, pages: 352 },
];

const allBooks: Book[] = [
  { id: 5, title: 'Foundation',            author: 'Isaac Asimov',      cover: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLM2ymvYPUgoZia6dI3-wkYKYXnLX7Gz9U8QKFI5phHG6QUfy1HwDwf_g&s=10', rating: 4.7, pages: 255, featured: true },
  { id: 6, title: 'Neuromancer',           author: 'William Gibson',    cover: 'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1752514552i/6088007.jpg', rating: 4.4, pages: 271 },
  { id: 7, title: 'Hyperion',              author: 'Dan Simmons',       cover: 'https://m.media-amazon.com/images/I/81i2XR+FDfL._AC_UF1000,1000_QL80_.jpg', rating: 4.8, pages: 482 },
  { id: 8, title: 'Brave New World',       author: 'Aldous Huxley',     cover: 'https://m.media-amazon.com/images/I/81zE42gT3xL._AC_UF1000,1000_QL80_.jpg', rating: 4.5, pages: 311 },
  { id: 9, title: 'Snow Crash',            author: 'Neal Stephenson',   cover: 'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1589842551i/40651883.jpg', rating: 4.4, pages: 440 },
  { id: 10, title: 'The Left Hand of Darkness', author: 'Ursula K. Le Guin', cover: 'https://m.media-amazon.com/images/I/81zfL1XTAML._AC_UF1000,1000_QL80_.jpg', rating: 4.6, pages: 286 },
];

const filterTags = ['All', 'Space Opera', 'Dystopia', 'Cyberpunk', 'Hard Sci-Fi', 'Time Travel'];

export default function SciFi() {
  const [activeTag, setActiveTag] = useState('All');
  const [search, setSearch] = useState('');
  const filtered = allBooks.filter(b => b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-28 xl:pb-10">
      <header className="sticky top-0 z-30 bg-white border-b border-gray-100 shadow-sm px-4 lg:px-8 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/categories" className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition"><ArrowLeft className="h-5 w-5 text-gray-600" /></Link>
            <div><p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Genre</p><h1 className="text-xl font-extrabold text-gray-900">🚀 Science Fiction</h1></div>
          </div>
          <span className="text-xs font-semibold bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-full">6,300 Books</span>
        </div>
      </header>
      <div className="max-w-6xl mx-auto px-4 lg:px-8 py-8 space-y-10">
        <div className="relative"><Search className="absolute left-4 top-3.5 h-4 w-4 text-gray-400" /><input type="text" placeholder="Search sci-fi books..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-sm" /></div>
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
          <h2 className="text-lg font-extrabold text-gray-900 mb-4">All Science Fiction</h2>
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
