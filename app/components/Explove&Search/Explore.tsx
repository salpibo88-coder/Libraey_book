'use client';

import { useState, useEffect, useMemo } from 'react';
import { 
  Search, Star, Bookmark, BookmarkCheck, X, ArrowUpDown, 
  BookOpen, Sparkles, Flame, Trophy, Compass, Library, 
  MessageSquare, Send, CheckCircle2, RefreshCw 
} from 'lucide-react';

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
  featured?: boolean;
}

interface Review {
  id: number;
  bookTitle: string;
  user: string;
  comment: string;
  rating: number;
  likes: number;
  reactions: { [key: string]: number };
  userReactions: { [key: string]: boolean };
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
    featured: true,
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
    featured: true,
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
    featured: true,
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
type AppTab = 'explore' | 'reading-list' | 'community' | 'challenges';

export default function BookApp() {
  const [activeTab, setActiveTab] = useState<AppTab>('explore');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [sortBy, setSortBy] = useState<SortOption>('rating');
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  // Challenge states
  const [readingGoal, setReadingGoal] = useState<number>(12);
  const [booksReadCount, setBooksReadCount] = useState<number>(4);

  // Community Reviews State
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: 1,
      bookTitle: 'The Silent Echo',
      user: 'Sarah K.',
      comment: 'Absolutely gripping from start to finish. One of the best mystery novels I have read this year.',
      rating: 5,
      likes: 34,
      reactions: { '❤️': 12, '🔥': 8, '👏': 15 },
      userReactions: {},
    },
    {
      id: 2,
      bookTitle: 'The Art of Quiet',
      user: 'David M.',
      comment: 'Brought so much clarity into my chaotic daily workflow. Highly recommend!',
      rating: 5,
      likes: 19,
      reactions: { '❤️': 9, '💡': 14 },
      userReactions: {},
    }
  ]);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewBook, setNewReviewBook] = useState('The Silent Echo');
  const [newReviewRating, setNewReviewRating] = useState(5);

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

  const handleReaction = (reviewId: number, emoji: string) => {
    setReviews((prev) =>
      prev.map((rev) => {
        if (rev.id === reviewId) {
          const hasReacted = rev.userReactions[emoji];
          const updatedReactions = { ...rev.reactions };
          const updatedUserReactions = { ...rev.userReactions };

          if (hasReacted) {
            updatedReactions[emoji] = Math.max(0, (updatedReactions[emoji] || 1) - 1);
            delete updatedUserReactions[emoji];
          } else {
            updatedReactions[emoji] = (updatedReactions[emoji] || 0) + 1;
            updatedUserReactions[emoji] = true;
          }

          return { ...rev, reactions: updatedReactions, userReactions: updatedUserReactions };
        }
        return rev;
      })
    );
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewComment.trim()) return;
    const newRev: Review = {
      id: Date.now(),
      bookTitle: newReviewBook,
      user: 'You (Reader)',
      comment: newReviewComment.trim(),
      rating: newReviewRating,
      likes: 0,
      reactions: { '❤️': 1 },
      userReactions: { '❤️': true },
    };
    setReviews([newRev, ...reviews]);
    setNewReviewComment('');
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

  const savedBooksList = useMemo(() => {
    return SAMPLE_BOOKS.filter((b) => savedIds.includes(b.id));
  }, [savedIds]);

  return (
    <div className="min-h-screen bg-[#fcfbfa] text-stone-800 flex flex-col font-sans selection:bg-amber-200">
      
      {/* ========== APP NAVIGATION HEADER (Yellow Gradient with Glow Effect) ========== */}
      <header className="sticky top-0 z-40 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-300 shadow-md border-b border-amber-300/60 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setActiveTab('explore')}>
            <div className="bg-white/90 p-2 rounded-2xl shadow-inner text-amber-700">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <span className="font-serif font-bold text-lg sm:text-xl tracking-tight text-amber-950 drop-shadow-xs">
                AuraBooks
              </span>
              <span className="hidden sm:inline-block ml-2 text-[10px] font-semibold bg-white/60 text-amber-900 px-2 py-0.5 rounded-full uppercase tracking-wider">
                Library App
              </span>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center space-x-1 sm:space-x-2">
            <button
              onClick={() => setActiveTab('explore')}
              className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition flex items-center space-x-1.5 ${
                activeTab === 'explore'
                  ? 'bg-amber-950 text-amber-100 shadow-sm'
                  : 'text-amber-950 hover:bg-white/40'
              }`}
            >
              <Compass className="h-4 w-4" />
              <span className="hidden md:inline">Explore</span>
            </button>

            <button
              onClick={() => setActiveTab('reading-list')}
              className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition flex items-center space-x-1.5 relative ${
                activeTab === 'reading-list'
                  ? 'bg-amber-950 text-amber-100 shadow-sm'
                  : 'text-amber-950 hover:bg-white/40'
              }`}
            >
              <Library className="h-4 w-4" />
              <span className="hidden md:inline">Wishlist</span>
              {savedIds.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-600 text-white font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {savedIds.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('community')}
              className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition flex items-center space-x-1.5 ${
                activeTab === 'community'
                  ? 'bg-amber-950 text-amber-100 shadow-sm'
                  : 'text-amber-950 hover:bg-white/40'
              }`}
            >
              <MessageSquare className="h-4 w-4" />
              <span className="hidden md:inline">Community</span>
            </button>

            <button
              onClick={() => setActiveTab('challenges')}
              className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition flex items-center space-x-1.5 ${
                activeTab === 'challenges'
                  ? 'bg-amber-950 text-amber-100 shadow-sm'
                  : 'text-amber-950 hover:bg-white/40'
              }`}
            >
              <Trophy className="h-4 w-4" />
              <span className="hidden md:inline">Challenges</span>
            </button>
          </nav>
        </div>
      </header>

      {/* ========== TAB 1: EXPLORE & CATALOGUE ========== */}
      {activeTab === 'explore' && (
        <div className="flex-1 flex flex-col">
          {/* Hero Section */}
          <section className="relative min-h-[400px] sm:min-h-[460px] overflow-hidden bg-stone-900">
            <img
              src="https://static.vecteezy.com/system/resources/thumbnails/072/285/237/small/a-long-bright-library-hallway-with-rows-of-books-lining-one-side-large-windows-on-the-other-allow-sunlight-to-stream-in-creating-a-soft-blurred-focus-photo.jpg"
              alt="Library bookshelves"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-900/30 to-transparent" />

            <div className="relative h-full max-w-7xl mx-auto px-5 sm:px-8 md:px-10 py-16 sm:py-20 flex flex-col justify-center">
              <div className="max-w-xl text-white">
                <div className="inline-flex items-center space-x-1.5 bg-amber-400/20 border border-amber-400/40 px-3 py-1 rounded-full text-xs font-medium text-amber-300 mb-4 backdrop-blur-xs">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Discover over 1,000+ handpicked books</span>
                </div>
                <h1 className="font-serif font-extrabold tracking-tight leading-tight text-3xl sm:text-5xl md:text-6xl">
                  Explore. Read. Connect.
                </h1>
                <p className="mt-4 text-stone-300 text-sm sm:text-base max-w-md">
                  Immerse yourself in rich storylines, track your reading goals, and join discussions with passionate book lovers.
                </p>
              </div>
            </div>
          </section>

          {/* Sticky Search & Filter Toolbar */}
          <section className="sticky top-16 z-30 bg-white/90 backdrop-blur-md border-b border-stone-200 shadow-xs">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row gap-3 items-center justify-between">
              
              {/* Search input */}
              <div className="flex items-center bg-stone-100 rounded-full px-3.5 py-2 border border-stone-200 w-full sm:max-w-sm">
                <Search className="h-4 w-4 text-stone-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Search title, author, category..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-2.5 text-xs sm:text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none bg-transparent"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="p-1 text-stone-400 hover:text-stone-600">
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Filters & Sorting */}
              <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
                <div className="flex gap-1.5 shrink-0">
                  {filters.map((f) => (
                    <button
                      key={f}
                      onClick={() => setActiveFilter(f)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                        activeFilter === f
                          ? 'bg-amber-500 text-stone-950 shadow-xs'
                          : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>

                <div className="relative shrink-0 ml-auto sm:ml-2">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="appearance-none pl-7 pr-7 py-1.5 text-xs bg-stone-100 border border-stone-200 rounded-full text-stone-700 font-semibold focus:outline-none cursor-pointer"
                  >
                    <option value="rating">Top Rated</option>
                    <option value="title">Title A-Z</option>
                    <option value="author">Author A-Z</option>
                  </select>
                  <ArrowUpDown className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3 w-3 text-stone-400 pointer-events-none" />
                </div>
              </div>
            </div>
          </section>

          {/* Book Catalog Grid */}
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-serif font-bold text-xl text-stone-900">
                {activeFilter === 'All' ? 'Library Catalogue' : `${activeFilter} Books`}
              </h2>
              <span className="text-xs text-stone-500 font-medium">
                Showing {filteredAndSorted.length} results
              </span>
            </div>

            {filteredAndSorted.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {filteredAndSorted.map((book) => {
                  const isSaved = savedIds.includes(book.id);
                  return (
                    <div
                      key={book.id}
                      onClick={() => setSelectedBook(book)}
                      className="group bg-white rounded-2xl overflow-hidden shadow-xs border border-stone-200/80 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col"
                    >
                      <div className="relative aspect-[3/4] bg-stone-100 overflow-hidden">
                        <img
                          src={book.coverUrl}
                          alt={book.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSave(book.id);
                          }}
                          className={`absolute top-2.5 right-2.5 p-2 rounded-full backdrop-blur-md transition shadow-sm ${
                            isSaved ? 'bg-amber-500 text-stone-950' : 'bg-white/90 text-stone-600 hover:bg-white'
                          }`}
                        >
                          {isSaved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                        </button>
                        {book.featured && (
                          <span className="absolute top-2.5 left-2.5 bg-amber-500/90 text-stone-950 font-bold text-[10px] px-2 py-0.5 rounded-md uppercase tracking-wider backdrop-blur-xs">
                            Featured
                          </span>
                        )}
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider">
                            {book.category}
                          </span>
                          <h3 className="font-serif font-bold text-stone-900 text-sm sm:text-base line-clamp-1 group-hover:text-amber-700 transition">
                            {book.title}
                          </h3>
                          <p className="text-xs text-stone-500 truncate mb-2">by {book.author}</p>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-stone-100">
                          <div className="flex items-center space-x-1 text-amber-500">
                            <Star className="h-3.5 w-3.5 fill-current" />
                            <span className="text-xs font-bold text-stone-700">{book.rating.toFixed(1)}</span>
                          </div>
                          <span className="text-[11px] text-stone-400">{book.year}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-2xl border border-stone-200">
                <Search className="h-10 w-10 text-stone-300 mx-auto mb-3" />
                <h3 className="font-serif font-bold text-lg text-stone-800">No books found</h3>
                <p className="text-xs text-stone-500 mt-1">Try adjusting your keyword or category filters.</p>
                <button
                  onClick={() => { setSearchQuery(''); setActiveFilter('All'); }}
                  className="mt-4 px-4 py-2 bg-amber-500 text-stone-950 rounded-full text-xs font-semibold shadow-xs"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </main>
        </div>
      )}

      {/* ========== TAB 2: READING LIST / WISHLIST ========== */}
      {activeTab === 'reading-list' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full space-y-6">
          <div className="bg-gradient-to-r from-amber-400 to-yellow-300 rounded-3xl p-6 sm:p-8 text-stone-950 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="font-serif font-extrabold text-2xl sm:text-3xl">My Reading Wishlist</h1>
              <p className="text-stone-800 text-xs sm:text-sm mt-1">
                You have saved {savedBooksList.length} titles to read next. Keep track of your literary journey!
              </p>
            </div>
            <div className="bg-white/80 backdrop-blur-xs px-4 py-2 rounded-2xl font-bold text-xs sm:text-sm shadow-xs">
              Total Saved: {savedBooksList.length}
            </div>
          </div>

          {savedBooksList.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {savedBooksList.map((book) => (
                <div key={book.id} className="bg-white rounded-2xl p-4 border border-stone-200 shadow-xs flex gap-4 items-center">
                  <img src={book.coverUrl} alt={book.title} className="w-20 h-28 object-cover rounded-xl shadow-xs shrink-0" />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold text-amber-600 uppercase">{book.category}</span>
                    <h3 className="font-serif font-bold text-stone-900 text-sm truncate">{book.title}</h3>
                    <p className="text-xs text-stone-500 truncate mb-2">by {book.author}</p>
                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => setSelectedBook(book)}
                        className="text-xs font-semibold text-amber-700 hover:underline"
                      >
                        View Details
                      </button>
                      <button
                        onClick={() => toggleSave(book.id)}
                        className="text-xs text-rose-600 hover:text-rose-700 font-medium"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-stone-200">
              <Library className="h-12 w-12 text-stone-300 mx-auto mb-3" />
              <h3 className="font-serif font-bold text-lg text-stone-800">Your wishlist is empty</h3>
              <p className="text-xs text-stone-500 mt-1">Explore the catalogue and bookmark books you want to read.</p>
              <button
                onClick={() => setActiveTab('explore')}
                className="mt-4 px-5 py-2.5 bg-amber-500 text-stone-950 font-semibold rounded-full text-xs shadow-xs"
              >
                Explore Books Now
              </button>
            </div>
          )}
        </div>
      )}

      {/* ========== TAB 3: COMMUNITY & REVIEWS ========== */}
      {activeTab === 'community' && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full space-y-8">
          <div>
            <h1 className="font-serif font-extrabold text-2xl sm:text-3xl text-stone-900">Reader Community</h1>
            <p className="text-stone-500 text-xs sm:text-sm mt-1">
              Share your thoughts, review recent reads, and react to fellow book enthusiasts.
            </p>
          </div>

          {/* Add Review Card */}
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm">
            <h3 className="font-serif font-bold text-base text-stone-900 mb-4">Write a Book Review</h3>
            <form onSubmit={handleAddReview} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Select Book</label>
                  <select
                    value={newReviewBook}
                    onChange={(e) => setNewReviewBook(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-xs focus:outline-none"
                  >
                    {SAMPLE_BOOKS.map((b) => (
                      <option key={b.id} value={b.title}>{b.title}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Rating</label>
                  <select
                    value={newReviewRating}
                    onChange={(e) => setNewReviewRating(Number(e.target.value))}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-xs focus:outline-none"
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ (5/5)</option>
                    <option value={4}>⭐⭐⭐⭐ (4/5)</option>
                    <option value={3}>⭐⭐⭐ (3/5)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Your Review Note</label>
                <textarea
                  rows={3}
                  placeholder="Write your review or thoughts here..."
                  value={newReviewComment}
                  onChange={(e) => setNewReviewComment(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 text-xs focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold rounded-xl text-xs transition shadow-xs flex items-center justify-center space-x-1.5"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Post Review</span>
              </button>
            </form>
          </div>

          {/* Reviews Stream */}
          <div className="space-y-4">
            <h3 className="font-serif font-bold text-lg text-stone-900">Recent Community Discussions</h3>
            {reviews.map((rev) => (
              <div key={rev.id} className="bg-white rounded-2xl p-5 border border-stone-200 shadow-xs space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-bold text-amber-700">{rev.user}</span>
                    <p className="text-[11px] text-stone-400">Reviewed <span className="font-semibold text-stone-800">{rev.bookTitle}</span></p>
                  </div>
                  <div className="flex text-amber-500">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">{rev.comment}</p>

                {/* Reaction Bar */}
                <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-stone-100">
                  <span className="text-[11px] text-stone-400 mr-1">Reactions:</span>
                  {Object.entries(rev.reactions).map(([emoji, count]) => (
                    <button
                      key={emoji}
                      onClick={() => handleReaction(rev.id, emoji)}
                      className={`px-2.5 py-1 rounded-full text-xs flex items-center space-x-1 border transition ${
                        rev.userReactions[emoji]
                          ? 'bg-amber-100 border-amber-400 text-amber-900 font-bold'
                          : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      <span>{emoji}</span>
                      <span className="text-[11px]">{count}</span>
                    </button>
                  ))}
                  <button
                    onClick={() => handleReaction(rev.id, '🔥')}
                    className="px-2 py-1 bg-stone-50 hover:bg-stone-100 border border-stone-200 rounded-full text-xs text-stone-600"
                  >
                    + 🔥
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========== TAB 4: READING CHALLENGES & GOALS ========== */}
      {activeTab === 'challenges' && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full space-y-8">
          <div>
            <h1 className="font-serif font-extrabold text-2xl sm:text-3xl text-stone-900">2026 Reading Challenge</h1>
            <p className="text-stone-500 text-xs sm:text-sm mt-1">
              Set your annual book goal and track your reading habits.
            </p>
          </div>

          <div className="bg-gradient-to-r from-stone-900 to-amber-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-amber-400 text-xs font-bold uppercase tracking-wider">Annual Milestone</span>
                <h2 className="text-2xl font-serif font-bold mt-1">Your Progress Goal</h2>
              </div>
              <Trophy className="h-10 w-10 text-amber-400 animate-pulse" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs sm:text-sm text-stone-300">
                <span>{booksReadCount} books read</span>
                <span>Goal: {readingGoal} books</span>
              </div>
              <div className="w-full bg-stone-800 rounded-full h-4 overflow-hidden p-0.5 border border-stone-700">
                <div
                  className="bg-gradient-to-r from-amber-400 to-yellow-300 h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, (booksReadCount / readingGoal) * 100)}%` }}
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => setBooksReadCount((prev) => prev + 1)}
                className="px-4 py-2 bg-amber-400 hover:bg-amber-500 text-stone-950 font-bold rounded-xl text-xs transition shadow-md"
              >
                + Log Book Read
              </button>
              <button
                onClick={() => setReadingGoal((prev) => prev + 5)}
                className="px-4 py-2 bg-stone-800 hover:bg-stone-700 text-amber-300 font-semibold rounded-xl text-xs transition border border-stone-700"
              >
                Increase Goal (+5)
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm space-y-4">
            <h3 className="font-serif font-bold text-lg text-stone-900">Achievement Badges</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center space-x-3">
                <div className="p-3 bg-amber-500 text-stone-950 rounded-xl font-bold">🏆</div>
                <div>
                  <h4 className="font-bold text-xs text-stone-900">Page Turner</h4>
                  <p className="text-[11px] text-stone-500">Read over 3 books in a single week</p>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 flex items-center space-x-3 opacity-60">
                <div className="p-3 bg-stone-200 text-stone-600 rounded-xl font-bold">🔒</div>
                <div>
                  <h4 className="font-bold text-xs text-stone-900">Genre Explorer</h4>
                  <p className="text-[11px] text-stone-500">Read books across 5 different categories</p>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center space-x-3">
                <div className="p-3 bg-amber-500 text-stone-950 rounded-xl font-bold">⭐</div>
                <div>
                  <h4 className="font-bold text-xs text-stone-900">Critic</h4>
                  <p className="text-[11px] text-stone-500">Published your first book review</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========== BOOK DETAILS MODAL ========== */}
      {selectedBook && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-stone-950/50 backdrop-blur-xs"
          onClick={() => setSelectedBook(null)}
        >
          <div
            className="bg-white w-full sm:max-w-xl sm:rounded-3xl shadow-2xl max-h-[90vh] overflow-y-auto rounded-t-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img src={selectedBook.coverUrl} alt={selectedBook.title} className="w-full h-56 sm:h-64 object-cover" />
              <button
                onClick={() => setSelectedBook(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">{selectedBook.category}</span>
                <h2 className="font-serif font-bold text-2xl text-stone-900 mt-1">{selectedBook.title}</h2>
                <p className="text-stone-500 text-sm">by {selectedBook.author}</p>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-stone-600 bg-stone-50 p-3 rounded-2xl">
                <div className="flex items-center space-x-1 text-amber-500">
                  <Star className="h-4 w-4 fill-current" />
                  <span className="text-stone-800">{selectedBook.rating.toFixed(1)} Rating</span>
                </div>
                {selectedBook.pages && (
                  <div className="flex items-center space-x-1">
                    <BookOpen className="h-4 w-4 text-stone-400" />
                    <span>{selectedBook.pages} pages</span>
                  </div>
                )}
                {selectedBook.year && <span>Published in {selectedBook.year}</span>}
              </div>

              <p className="text-stone-600 text-sm leading-relaxed">{selectedBook.description}</p>

              <button
                onClick={() => toggleSave(selectedBook.id)}
                className={`w-full py-3.5 rounded-full font-bold text-sm transition flex items-center justify-center space-x-2 shadow-xs ${
                  savedIds.includes(selectedBook.id)
                    ? 'bg-stone-900 text-white hover:bg-stone-800'
                    : 'bg-amber-400 text-stone-950 hover:bg-amber-500'
                }`}
              >
                {savedIds.includes(selectedBook.id) ? (
                  <>
                    <BookmarkCheck className="h-4 w-4" />
                    <span>Saved in Wishlist</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="h-4 w-4" />
                    <span>Save to Wishlist</span>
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