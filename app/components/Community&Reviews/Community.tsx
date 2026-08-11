'use client';

import { useState } from 'react';
import { Star, MessageSquare, ThumbsUp, User } from 'lucide-react';

interface Review {
  id: number;
  user: string;
  book: string;
  rating: number;
  comment: string;
  likes: number;
}

export default function Community() {
  const [activeTab, setActiveTab] = useState<'reviews' | 'discussions'>('reviews');

  const reviews: Review[] = [
    {
      id: 1,
      user: 'Sarah K.',
      book: 'The Silent Echo',
      rating: 5,
      comment: 'Absolutely gripping from start to finish. One of the best mystery novels I have read this year.',
      likes: 34,
    },
    {
      id: 2,
      user: 'James R.',
      book: 'Beyond the Stars',
      rating: 4,
      comment: 'A wonderfully crafted sci-fi world with memorable characters. The ending left me wanting more.',
      likes: 21,
    },
    {
      id: 3,
      user: 'Priya N.',
      book: 'The Art of Quiet',
      rating: 5,
      comment: 'Genuinely life-changing. I keep coming back to reread chapters whenever I need clarity.',
      likes: 58,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero */}
      <section className="bg-linear-to-r from-indigo-900 to-indigo-700 text-white py-16 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-extrabold mb-4">Community &amp; Reviews</h1>
          <p className="text-indigo-200 text-lg">Share your thoughts, read opinions, and connect with fellow readers.</p>
        </div>
      </section>

      {/* Tabs + Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex space-x-4 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-3 text-sm font-semibold ${activeTab === 'reviews' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500 hover:text-indigo-600'}`}
          >
            <MessageSquare className="inline h-4 w-4 mr-1" />
            Latest Reviews
          </button>
          <button
            onClick={() => setActiveTab('discussions')}
            className={`pb-3 text-sm font-semibold ${activeTab === 'discussions' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500 hover:text-indigo-600'}`}
          >
            Discussions
          </button>
        </div>

        {activeTab === 'reviews' && (
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="bg-indigo-100 p-2 rounded-full">
                    <User className="h-5 w-5 text-indigo-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{review.user}</p>
                    <p className="text-xs text-gray-400">reviewing <span className="text-indigo-600">{review.book}</span></p>
                  </div>
                </div>
                <div className="flex items-center space-x-1 text-amber-500 mb-2">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm mb-4">{review.comment}</p>
                <button className="flex items-center space-x-1 text-xs text-gray-400 hover:text-indigo-600">
                  <ThumbsUp className="h-4 w-4" />
                  <span>{review.likes} helpful</span>
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'discussions' && (
          <div className="bg-white rounded-xl shadow-md p-8 text-center text-gray-500">
            <MessageSquare className="h-10 w-10 mx-auto mb-3 text-indigo-300" />
            <p className="font-medium">No discussions yet. Be the first to start one!</p>
          </div>
        )}
      </main>
    </div>
  );
}
