'use client';

import { useState } from 'react';
import { Star, Trash2, BookMarked } from 'lucide-react';

interface Book {
  id: number;
  title: string;
  author: string;
  category: string;
  rating: number;
  status: 'reading' | 'completed' | 'want';
  coverUrl: string;
}

export default function MyBooks() {
  const [activeTab, setActiveTab] = useState<'reading' | 'completed' | 'want'>('reading');

  const books: Book[] = [
    { id: 1, title: 'The Silent Echo', author: 'Elena Vance', category: 'Mystery', rating: 4.8, status: 'reading', coverUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=300' },
    { id: 2, title: 'Beyond the Stars', author: 'Marcus Cole', category: 'Sci-Fi', rating: 4.6, status: 'completed', coverUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=300' },
    { id: 3, title: 'Ember Falls', author: 'Lucas Hart', category: 'Fantasy', rating: 4.5, status: 'want', coverUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=300' },
    { id: 4, title: 'The Art of Quiet', author: 'Sophea Meas', category: 'Non-Fiction', rating: 4.9, status: 'completed', coverUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=300' },
  ];

  const filtered = books.filter((b) => b.status === activeTab);

  const tabLabel: Record<typeof activeTab, string> = {
    reading: 'Currently Reading',
    completed: 'Completed',
    want: 'Want to Read',
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero */}
      <section className="bg-linear-to-r from-indigo-900 to-indigo-700 text-white py-12 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-extrabold mb-2">My Books</h1>
          <p className="text-indigo-200 text-lg">Track your reading journey in one place.</p>
        </div>
      </section>

      {/* Tabs */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex space-x-2 mb-8 border-b border-gray-200">
          {(['reading', 'completed', 'want'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 px-4 text-sm font-semibold capitalize transition ${activeTab === tab ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500 hover:text-indigo-600'}`}
            >
              {tabLabel[tab]}
            </button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filtered.map((book) => (
              <div key={book.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
                <img src={book.coverUrl} alt={book.title} className="h-48 w-full object-cover" />
                <div className="p-5">
                  <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">{book.category}</span>
                  <h3 className="font-bold text-lg text-gray-900 mt-1">{book.title}</h3>
                  <p className="text-sm text-gray-500 mb-4">by {book.author}</p>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-1 text-amber-500 text-sm font-bold">
                      <Star className="h-4 w-4 fill-current" />
                      <span>{book.rating}</span>
                    </div>
                    <button className="text-xs text-red-400 hover:text-red-600 flex items-center space-x-1">
                      <Trash2 className="h-4 w-4" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-gray-400">
            <BookMarked className="h-10 w-10 mx-auto mb-3" />
            <p className="font-medium">No books here yet. Start adding some!</p>
          </div>
        )}
      </main>
    </div>
  );
}
