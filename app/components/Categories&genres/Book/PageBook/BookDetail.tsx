"use client";

import React, { useState } from 'react';

interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

interface RelatedBook {
  id: string;
  title: string;
  author: string;
  coverImage: string;
}

interface Book {
  id: string;
  title: string;
  author: string;
  coverImage: string;
  description: string;
  genre: string[];
  publishedYear: number;
  pages: number;
  publisher: string;
  isAvailable: boolean;
  rating: number;
  reviewsCount: number;
  reviews: Review[];
  relatedBooks: RelatedBook[];
}

interface BookDetailProps {
  book: Book;
  onBorrow?: (bookId: string) => void;
  onBack?: () => void;
  onAddReview?: (bookId: string, review: { rating: number; comment: string }) => void;
  onToggleFavorite?: (bookId: string) => void;
}

export const BookDetail: React.FC<BookDetailProps> = ({
  book,
  onBorrow,
  onBack,
  onAddReview,
  onToggleFavorite,
}) => {
  const [activeTab, setActiveTab] = useState<'synopsis' | 'reviews' | 'related'>('synopsis');
  const [isFavorite, setIsFavorite] = useState(false);

  const [userRating, setUserRating] = useState(5);
  const [userComment, setUserComment] = useState('');

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userComment.trim()) return;
    if (onAddReview) {
      onAddReview(book.id, { rating: userRating, comment: userComment });
    }
    setUserComment('');
  };

  const toggleFavoriteHandler = () => {
    setIsFavorite(!isFavorite);
    if (onToggleFavorite) onToggleFavorite(book.id);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-xl border border-gray-100 my-8">
      {/* Top Bar: Back Button & Favorite Icon */}
      <div className="flex justify-between items-center mb-6">
        {onBack ? (
          <button
            onClick={onBack}
            className="inline-flex items-center text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            &larr; Back to Library
          </button>
        ) : <div />}

        <button
          onClick={toggleFavoriteHandler}
          className={`p-2 rounded-full border transition-all ${
            isFavorite ? 'bg-red-50 border-red-200 text-red-600' : 'bg-gray-50 border-gray-200 text-gray-400 hover:text-gray-600'
          }`}
          title="Save to Favorites"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Cover & Status */}
        <div className="md:col-span-1 flex flex-col items-center">
          <img
            src={book.coverImage}
            alt={book.title}
            className="w-full h-80 object-cover rounded-xl shadow-md border border-gray-200"
          />
          <div className="mt-4 w-full space-y-2">
            <span
              className={`block text-center py-2 px-4 rounded-xl text-sm font-semibold ${
                book.isAvailable
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {book.isAvailable ? 'Available to Borrow' : 'Checked Out'}
            </span>
          </div>
        </div>

        {/* Core Details */}
        <div className="md:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap gap-2 mb-3">
              {book.genre.map((g, index) => (
                <span
                  key={index}
                  className="bg-indigo-50 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full"
                >
                  {g}
                </span>
              ))}
            </div>

            <h1 className="text-3xl font-extrabold text-gray-900 mb-1">{book.title}</h1>
            <p className="text-base text-gray-600 mb-3">by <span className="font-semibold text-gray-800">{book.author}</span></p>

            {/* Rating summary */}
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={`w-4 h-4 ${i < Math.floor(book.rating) ? 'fill-current' : 'text-gray-300 fill-current'}`} viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm font-bold text-gray-700">{book.rating}</span>
              <span className="text-sm text-gray-400">({book.reviewsCount} reviews)</span>
            </div>

            {/* Meta data grid */}
            <div className="border-t border-b border-gray-100 py-3 my-3 grid grid-cols-3 gap-2 text-center bg-gray-50 rounded-xl">
              <div>
                <p className="text-[11px] text-gray-400 uppercase tracking-wider font-medium">Published</p>
                <p className="text-sm font-bold text-gray-800">{book.publishedYear}</p>
              </div>
              <div>
                <p className="text-[11px] text-gray-400 uppercase tracking-wider font-medium">Pages</p>
                <p className="text-sm font-bold text-gray-800">{book.pages}</p>
              </div>
              <div>
                <p className="text-[11px] text-gray-400 uppercase tracking-wider font-medium">Publisher</p>
                <p className="text-sm font-bold text-gray-800 truncate px-1">{book.publisher}</p>
              </div>
            </div>
          </div>

          {/* Borrow Button */}
          <div className="pt-4">
            <button
              onClick={() => onBorrow && onBorrow(book.id)}
              disabled={!book.isAvailable}
              className={`w-full py-3.5 px-6 rounded-xl font-semibold text-white shadow-md transition-all ${
                book.isAvailable
                  ? 'bg-indigo-600 hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2'
                  : 'bg-gray-300 cursor-not-allowed'
              }`}
            >
              {book.isAvailable ? 'Borrow This Book Now' : 'Join Waitlist / Not Available'}
            </button>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="mt-10 border-t border-gray-200 pt-6">
        <div className="flex space-x-6 border-b border-gray-200 pb-3">
          <button
            onClick={() => setActiveTab('synopsis')}
            className={`font-semibold text-sm pb-2 transition-colors border-b-2 ${
              activeTab === 'synopsis' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            Synopsis
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`font-semibold text-sm pb-2 transition-colors border-b-2 ${
              activeTab === 'reviews' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            Reviews ({book.reviews.length})
          </button>
          <button
            onClick={() => setActiveTab('related')}
            className={`font-semibold text-sm pb-2 transition-colors border-b-2 ${
              activeTab === 'related' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            You Might Also Like
          </button>
        </div>

        {/* Tab Content */}
        <div className="mt-6">
          {activeTab === 'synopsis' && (
            <div className="text-gray-600 leading-relaxed text-sm space-y-4">
              <p>{book.description}</p>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-6">
              {/* Write Review Form */}
              <form onSubmit={handleReviewSubmit} className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3">
                <h4 className="text-sm font-bold text-gray-800">Leave a Review</h4>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500">Rating:</span>
                  <select
                    value={userRating}
                    onChange={(e) => setUserRating(Number(e.target.value))}
                    className="border border-gray-300 rounded-lg px-2 py-1 text-xs bg-white"
                  >
                    <option value="5">5 Stars - Excellent</option>
                    <option value="4">4 Stars - Good</option>
                    <option value="3">3 Stars - Average</option>
                    <option value="2">2 Stars - Poor</option>
                    <option value="1">1 Star - Terrible</option>
                  </select>
                </div>
                <textarea
                  rows={2}
                  value={userComment}
                  onChange={(e) => setUserComment(e.target.value)}
                  placeholder="Write your thoughts about this book..."
                  className="w-full p-3 text-xs border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-white"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white text-xs font-semibold rounded-lg hover:bg-indigo-700 transition"
                >
                  Submit Review
                </button>
              </form>

              {/* Review Items */}
              <div className="space-y-4">
                {book.reviews.length === 0 ? (
                  <p className="text-xs text-gray-400">No reviews yet. Be the first to share your opinion!</p>
                ) : (
                  book.reviews.map((rev) => (
                    <div key={rev.id} className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-xs text-gray-800">{rev.user}</span>
                        <span className="text-[11px] text-gray-400">{rev.date}</span>
                      </div>
                      <div className="flex text-amber-400 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className={`w-3 h-3 ${i < rev.rating ? 'fill-current' : 'text-gray-300 fill-current'}`} viewBox="0 0 24 24">
                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                          </svg>
                        ))}
                      </div>
                      <p className="text-xs text-gray-600">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'related' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {book.relatedBooks.map((rel) => (
                <div key={rel.id} className="border border-gray-200 rounded-xl p-3 flex flex-col items-center bg-gray-50 hover:shadow-md transition">
                  <img src={rel.coverImage} alt={rel.title} className="w-24 h-32 object-cover rounded-lg mb-2 shadow-sm" />
                  <h5 className="text-xs font-bold text-gray-800 text-center truncate w-full">{rel.title}</h5>
                  <p className="text-[11px] text-gray-500 text-center truncate w-full">{rel.author}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
