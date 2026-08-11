'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, Search, BookOpen, Sparkles, Flame, Compass } from 'lucide-react';

interface Category {
  id: number;
  name: string;
  count: number;
  icon: string;
  coverPhoto: string;
  slug: string;
}

export default function Categories() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const categories: Category[] = [
    { id: 1, name: 'Fiction',         count: 12400, icon: '✨', slug: 'fiction',         coverPhoto: 'https://everyday-reading.com/wp-content/uploads/2022/02/Short-Middle-Grade-Chapter-Books-1.png' },
    { id: 2, name: 'Non-Fiction',     count: 8900,  icon: '🌍', slug: 'non-fiction',     coverPhoto: 'https://images-us.bookshop.org/ingram/9781250358448.jpg?v=ffcac69bf63b4865ce60335dd8696e9c' },
    { id: 3, name: 'Science Fiction', count: 6300,  icon: '🚀', slug: 'science-fiction', coverPhoto: 'https://cor-cdn-static.bibliocommons.com/list_jacket_covers/live/2493013789.png' },
    { id: 4, name: 'Mystery',         count: 5100,  icon: '🔍', slug: 'mystery',         coverPhoto: 'https://i0.wp.com/www.literacious.com/wp-content/uploads/2026/07/8-2.jpg?ssl=1' },
    { id: 5, name: 'Fantasy',         count: 7200,  icon: '🐉', slug: 'fantasy',         coverPhoto: 'https://pbs.twimg.com/media/Galh4g1aAAAzbOJ.jpg' },
    { id: 6, name: 'Romance',         count: 9800,  icon: '💖', slug: 'romance',         coverPhoto: 'https://s2982.pcdn.co/wp-content/uploads/2025/06/best-romance-2025-so-far.jpg.optimal.jpg' },
    { id: 7, name: 'Biography',       count: 3400,  icon: '👤', slug: 'biography',       coverPhoto: 'https://storiesbystorie.com/wp-content/uploads/2021/05/Picture-Book-Biographies-Pin-683x1024.png' },
    { id: 8, name: 'Self-Help',       count: 4600,  icon: '🌱', slug: 'self-help',       coverPhoto: 'https://www.bookishadda.com/cdn/shop/products/Bestsellingselfhelpcombo_ccde065d-4e1a-4193-8665-b19cd51db76d.png?v=1694402922' },
    { id: 9, name: 'History',         count: 3100,  icon: '🏛️', slug: 'history',         coverPhoto: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ22ix6iDxVQtRBHNjFazsWpejez5G4OyDi9zNqcpsoqJa-VMtjY6rogNs&s=10' },
  ];

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white text-slate-100 font-sans pb-16">

      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 pt-8">
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#ffd900] via-[#dfc741] to-[#ffffff] p-8 md:p-12 shadow-2xl shadow-indigo-500/20">
          <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-xl">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-black mb-3">
              Categories &amp; Genres
            </h2>
            <p className="text-black text-sm md:text-base mb-6 leading-relaxed opacity-90">
              Explore over 50,000 volumes curated by genre. Find your next great read below.
            </p>
            <div className="relative max-w-md">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
                <Search className="h-4 w-4" />
              </span>
              <input
                type="text"
                placeholder="Search genres (e.g. Sci-Fi)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 bg-white text-slate-900 placeholder-slate-500 text-sm rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-300 transition shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter Chips */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 mt-8">
        <div className="flex items-center space-x-2 overflow-x-auto pb-2">
          {[
            { id: 'all',     label: 'All Genres',    icon: Compass  },
            { id: 'popular', label: 'Trending',      icon: Flame    },
            { id: 'new',     label: 'New Releases',  icon: Sparkles },
            { id: 'fiction', label: 'Fiction',       icon: BookOpen },
            { id: 'nonfic',  label: 'Non-Fiction',   icon: BookOpen },
          ].map((tab) => {
            const IconComponent = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-medium whitespace-nowrap transition cursor-pointer ${
                  isActive
                    ? 'bg-indigo-500 text-white shadow-md'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <IconComponent className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Genre Grid */}
      <main className="max-w-7xl mx-auto px-4 lg:px-8 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            EXPLORE {filteredCategories.length} GENRES
          </h3>
        </div>

        {filteredCategories.length === 0 ? (
          <div className="text-center py-16 bg-slate-800/50 rounded-3xl border border-slate-700">
            <Search className="h-12 w-12 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-300 font-medium">No genres found matching &ldquo;{searchQuery}&rdquo;</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/book/${cat.slug}`}
                className="group relative overflow-hidden rounded-3xl aspect-16/10 flex flex-col justify-end p-5 cursor-pointer transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/20 hover:-translate-y-1"
              >
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${cat.coverPhoto})` }}
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent" />

                {/* Content */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="h-11 w-11 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-2xl shadow-inner">
                      {cat.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white drop-shadow-md">{cat.name}</h4>
                      <p className="text-xs text-slate-200 font-medium">{cat.count.toLocaleString()} Books Available</p>
                    </div>
                  </div>
                  <div className="h-9 w-9 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ChevronRight className="h-5 w-5" />
                  </div>
                </div>

                {/* Hover border accent */}
                <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-indigo-400/50 transition-colors duration-300" />
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}