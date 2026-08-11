'use client';

import { useState } from 'react';
import { Star, Bookmark, ArrowLeft, Search } from 'lucide-react';
import Link from 'next/link';

interface Book { id: number; title: string; author: string; cover: string; rating: number; pages: number; featured?: boolean; }

const recommended: Book[] = [
  { id: 1, title: 'The Notebook',          author: 'Nicholas Sparks',   cover: 'https://www.hachettebookgroup.com/wp-content/uploads/2024/01/9781455588602.jpg', rating: 4.6, pages: 224 },
  { id: 2, title: 'Outlander',             author: 'Diana Gabaldon',    cover: 'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1659086907i/10964.jpg', rating: 4.7, pages: 850 },
  { id: 3, title: 'The Hating Game',       author: 'Sally Thorne',      cover: 'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1467138679i/25883848.jpg', rating: 4.5, pages: 373 },
  { id: 4, title: 'Beach Read',            author: 'Emily Henry',       cover: 'https://cdn2.penguin.com.au/covers/original/9780241989524.jpg', rating: 4.5, pages: 361 },
];

const allBooks: Book[] = [
  { id: 5, title: 'Pride and Prejudice',   author: 'Jane Austen',       cover: 'https://m.media-amazon.com/images/I/71Q1tPupKjL._AC_UF1000,1000_QL80_.jpg', rating: 4.8, pages: 432, featured: true },
  { id: 6, title: 'Me Before You',         author: 'Jojo Moyes',        cover: 'https://m.media-amazon.com/images/I/61IavB+Y3XL._AC_UF1000,1000_QL80_.jpg', rating: 4.6, pages: 369 },
  { id: 7, title: 'It Ends with Us',       author: 'Colleen Hoover',    cover: 'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1688011813i/27362503.jpg', rating: 4.7, pages: 385 },
  { id: 8, title: 'The Kiss Quotient',     author: 'Helen Hoang',       cover: 'https://verityreadsbooks.com/wp-content/uploads/2018/07/img_8699-1.jpg?w=663&h=1024', rating: 4.4, pages: 336 },
  { id: 9, title: 'People We Meet on Vacation', author: 'Emily Henry',  cover: 'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1773657247i/55076069.jpg', rating: 4.5, pages: 369 },
  { id: 10, title: 'The Spanish Love Deception', author: 'Elena Armas', cover: 'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1610900883i/54189398.jpg', rating: 4.5, pages: 432 },
];

const filterTags = ['All', 'Contemporary', 'Historical', 'Paranormal', 'Romantic Comedy', 'New Adult'];

export default function Romance() {
  const [activeTag, setActiveTag] = useState('All');
  const [search, setSearch] = useState('');
  const filtered = allBooks.filter(b => b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-28 xl:pb-10">
      <header className="sticky top-0 z-30 bg-white border-b border-gray-100 shadow-sm px-4 lg:px-8 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/categories" className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition"><ArrowLeft className="h-5 w-5 text-gray-600" /></Link>
            <div><p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Genre</p><h1 className="text-xl font-extrabold text-gray-900">💖 Romance</h1></div>
          </div>
          <span className="text-xs font-semibold bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-full">9,800 Books</span>
        </div>
      </header>
      <div className="max-w-6xl mx-auto px-4 lg:px-8 py-8 space-y-10">
        <div className="relative"><Search className="absolute left-4 top-3.5 h-4 w-4 text-gray-400" /><input type="text" placeholder="Search romance books..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-sm" /></div>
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
          <h2 className="text-lg font-extrabold text-gray-900 mb-4">All Romance</h2>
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
