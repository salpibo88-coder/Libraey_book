'use client';

import { useState } from 'react';
import { Star, MessageSquare, ThumbsUp, Search, Send, BookOpen, Terminal, Sparkles, Smile } from 'lucide-react';

interface Review {
  id: number;
  user: string;
  book: string;
  rating: number;
  comment: string;
  likes: number;
  coverImage: string;
  isLiked?: boolean;
  reactions: { [key: string]: number };
  userReactions: { [key: string]: boolean };
}

interface CommandMessage {
  id: number;
  user: string;
  text: string;
  type: 'chat' | 'command';
  timestamp: string;
}

export default function Community() {
  const [activeTab, setActiveTab] = useState<'reviews' | 'discussions' | 'terminal'>('reviews');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [reviewsList, setReviewsList] = useState<Review[]>([
    {
      id: 1,
      user: 'Sarah K.',
      book: 'The Silent Echo',
      rating: 5,
      comment: 'Absolutely gripping from start to finish. One of the best mystery novels I have read this year.',
      likes: 34,
      coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=300',
      isLiked: false,
      reactions: { '❤️': 12, '🔥': 8, '👏': 15 },
      userReactions: {},
    },
    {
      id: 2,
      user: 'James R.',
      book: 'Beyond the Stars',
      rating: 4,
      comment: 'A wonderfully crafted sci-fi world with memorable characters. The ending left me wanting more.',
      likes: 21,
      coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=300',
      isLiked: false,
      reactions: { '❤️': 5, '🔥': 14, '👏': 9 },
      userReactions: {},
    },
    {
      id: 3,
      user: 'Priya N.',
      book: 'The Art of Quiet',
      rating: 5,
      comment: 'Genuinely life-changing. I keep coming back to reread chapters whenever I need clarity.',
      likes: 58,
      coverImage: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&q=80&w=300',
      isLiked: false,
      reactions: { '❤️': 25, '🔥': 10, '👏': 30 },
      userReactions: {},
    },
  ]);

  const [commentInputs, setCommentInputs] = useState<{ [key: number]: string }>({
    1: 'Totally agree with this review!'
  });
  const [reviewComments, setReviewComments] = useState<{ [key: number]: { text: string; user: string }[] }>({
    1: [{ text: 'Totally agree with this review!', user: 'Community Member' }],
  });

  const [showEmojiPicker, setShowEmojiPicker] = useState<{ [key: number]: boolean }>({});

  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<CommandMessage[]>([
    { id: 1, user: 'System Bot', text: 'Welcome to the Live Reader Command Hub! Type /help, /status, /recommend, or chat freely with community members.', type: 'command', timestamp: 'Just now' }
  ]);

  const handleLike = (id: number) => {
    setReviewsList((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          const newIsLiked = !r.isLiked;
          return {
            ...r,
            isLiked: newIsLiked,
            likes: newIsLiked ? r.likes + 1 : r.likes - 1,
          };
        }
        return r;
      })
    );
  };

  const handleReaction = (reviewId: number, emoji: string) => {
    setReviewsList((prev) =>
      prev.map((r) => {
        if (r.id === reviewId) {
          const hasReacted = r.userReactions[emoji];
          const updatedReactions = { ...r.reactions };
          const updatedUserReactions = { ...r.userReactions };

          if (hasReacted) {
            updatedReactions[emoji] = Math.max(0, (updatedReactions[emoji] || 1) - 1);
            delete updatedUserReactions[emoji];
          } else {
            updatedReactions[emoji] = (updatedReactions[emoji] || 0) + 1;
            updatedUserReactions[emoji] = true;
          }

          return {
            ...r,
            reactions: updatedReactions,
            userReactions: updatedUserReactions,
          };
        }
        return r;
      })
    );
    setShowEmojiPicker((prev) => ({ ...prev, [reviewId]: false }));
  };

  const handleAddComment = (id: number, e: React.FormEvent) => {
    e.preventDefault();
    const text = commentInputs[id];
    if (!text || !text.trim()) return;

    setReviewComments((prev) => ({
      ...prev,
      [id]: [...(prev[id] || []), { text: text.trim(), user: 'You (Reader)' }],
    }));
    setCommentInputs((prev) => ({ ...prev, [id]: '' }));
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userText = chatInput.trim();
    const newMsgId = Date.now();
    
    const userMessage: CommandMessage = {
      id: newMsgId,
      user: 'You',
      text: userText,
      type: userText.startsWith('/') ? 'command' : 'chat',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setChatInput('');

    setTimeout(() => {
      let botReply = "Thanks for chatting with the reader community room!";
      
      if (userText.startsWith('/help')) {
        botReply = "Available Commands: /recommend (get random book pick), /status (check active reader count), /clear (resets chat session)";
      } else if (userText.startsWith('/recommend')) {
        const randomBook = reviewsList[Math.floor(Math.random() * reviewsList.length)];
        botReply = `🤖 AI Recommendation: Check out "${randomBook.book}" reviewed by ${randomBook.user}!`;
      } else if (userText.startsWith('/status')) {
        botReply = `📊 System Status: ${reviewsList.length} active reviews indexed, 142 readers online in workspace node.`;
      } else if (userText.startsWith('/clear')) {
        setMessages([]);
        return;
      }

      const botMessage: CommandMessage = {
        id: Date.now() + 1,
        user: 'Library AI & Mod',
        text: botReply,
        type: 'command',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 400);
  };

  const filteredReviews = reviewsList.filter(
    (r) =>
      r.book.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.comment.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-800 text-white py-16 px-4 text-center shadow-md">
        <div className="max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Community &amp; Reviews Hub</h1>
          <p className="text-indigo-200 text-base sm:text-lg">
            Share thoughts, react with emojis, reply in threads, and run interactive command chat sessions with readers.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row justify-between items-center border-b border-gray-200 mb-8 gap-4">
          <div className="flex space-x-4 sm:space-x-6 w-full md:w-auto overflow-x-auto">
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-3 text-sm font-semibold flex items-center transition-colors border-b-2 whitespace-nowrap ${
                activeTab === 'reviews'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-indigo-600'
              }`}
            >
              <MessageSquare className="h-4 w-4 mr-1.5" />
              Latest Reviews ({filteredReviews.length})
            </button>
            <button
              onClick={() => setActiveTab('discussions')}
              className={`pb-3 text-sm font-semibold flex items-center transition-colors border-b-2 whitespace-nowrap ${
                activeTab === 'discussions'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-indigo-600'
              }`}
            >
              <BookOpen className="h-4 w-4 mr-1.5" />
              Discussions
            </button>
            <button
              onClick={() => setActiveTab('terminal')}
              className={`pb-3 text-sm font-semibold flex items-center transition-colors border-b-2 whitespace-nowrap ${
                activeTab === 'terminal'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-indigo-600'
              }`}
            >
              <Terminal className="h-4 w-4 mr-1.5 text-indigo-500 animate-pulse" />
              Live Chat &amp; Commands Room
            </button>
          </div>

          {activeTab === 'reviews' && (
            <div className="relative w-full md:w-72 pb-3 md:pb-0">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search reviews, books, users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm transition"
              />
            </div>
          )}
        </div>

        {/* Reviews Tab */}
        {activeTab === 'reviews' && (
          <div className="space-y-6">
            {filteredReviews.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center text-gray-400">
                <Search className="h-10 w-10 mx-auto mb-2 text-indigo-200" />
                <p className="font-medium text-sm">No reviews match your search query.</p>
              </div>
            ) : (
              filteredReviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 p-6 flex flex-col md:flex-row gap-6"
                >
                  <div className="flex-shrink-0 flex justify-center">
                    <img
                      src={review.coverImage}
                      alt={review.book}
                      className="w-24 h-32 object-cover rounded-xl shadow-md border border-gray-200"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-bold text-sm text-gray-900">{review.user}</p>
                          <p className="text-xs text-gray-400">
                            Reviewed <span className="font-semibold text-indigo-600">{review.book}</span>
                          </p>
                        </div>
                        <div className="flex text-amber-400">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3.5 w-3.5 ${
                                i < review.rating ? 'fill-current' : 'text-gray-200 fill-current'
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4">
                        {review.comment}
                      </p>
                    </div>

                    {/* Emoji Reaction Badges Bar - Positioned prominently right below review comment */}
                    <div className="flex flex-wrap items-center gap-1.5 mb-3 bg-gray-50/80 p-2 rounded-xl border border-gray-100">
                      <span className="text-[11px] text-gray-500 font-medium mr-1">Reactions:</span>
                      {Object.entries(review.reactions).map(([emoji, count]) => (
                        <button
                          key={emoji}
                          onClick={() => handleReaction(review.id, emoji)}
                          className={`px-2.5 py-1 rounded-full text-xs flex items-center space-x-1 border transition ${
                            review.userReactions[emoji]
                              ? 'bg-indigo-100 border-indigo-400 text-indigo-700 font-semibold shadow-xs'
                              : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-100'
                          }`}
                        >
                          <span>{emoji}</span>
                          <span className="text-[11px] font-bold">{count}</span>
                        </button>
                      ))}

                      {/* Add Emoji Button with Popover */}
                      <div className="relative">
                        <button
                          onClick={() => setShowEmojiPicker((prev) => ({ ...prev, [review.id]: !prev[review.id] }))}
                          className="px-2.5 py-1 rounded-full text-xs bg-indigo-50 border border-indigo-200 text-indigo-600 hover:bg-indigo-100 flex items-center space-x-1 transition font-medium"
                          title="React with Emoji"
                        >
                          <Smile className="h-3.5 w-3.5" />
                          <span>React</span>
                        </button>

                        {showEmojiPicker[review.id] && (
                          <div className="absolute left-0 bottom-full mb-2 bg-white border border-gray-200 shadow-xl rounded-2xl p-2.5 flex space-x-2 z-30">
                            {['❤️', '🔥', '👏', '💡', '🎉'].map((emo) => (
                              <button
                                key={emo}
                                onClick={() => handleReaction(review.id, emo)}
                                className="hover:scale-125 transition-transform p-1.5 text-base rounded-lg hover:bg-gray-100"
                              >
                                {emo}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Action Bar */}
                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                      <button
                        onClick={() => handleLike(review.id)}
                        className={`group flex items-center space-x-1.5 text-xs px-3 py-1.5 rounded-xl border transition-all font-medium ${
                          review.isLiked
                            ? 'bg-indigo-50 border-indigo-300 text-indigo-600 shadow-xs'
                            : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600'
                        }`}
                      >
                        <ThumbsUp 
                          className={`h-3.5 w-3.5 transition-colors duration-200 ${
                            review.isLiked 
                              ? 'fill-current text-indigo-600' 
                              : 'fill-transparent group-hover:fill-current'
                          }`} 
                        />
                        <span>{review.likes} Helpful</span>
                      </button>
                      <span className="text-[11px] text-gray-400">Verified Reader</span>
                    </div>

                    {/* Comments & Interactive Chat/RP Thread */}
                    <div className="mt-4 pt-4 border-t border-dashed border-gray-200 space-y-3">
                      {reviewComments[review.id]?.map((cmt, idx) => (
                        <div key={idx} className="bg-gray-50 p-2.5 rounded-xl text-xs text-gray-700 flex flex-col space-y-1">
                          <div className="flex justify-between items-center text-[10px] text-gray-400 font-semibold">
                            <span className="text-indigo-600">@{cmt.user}</span>
                            <span>Thread Roleplay / Reply</span>
                          </div>
                          <p className="flex-1 text-gray-800">{cmt.text}</p>
                        </div>
                      ))}

                      <form onSubmit={(e) => handleAddComment(review.id, e)} className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Reply or roleplay response note (e.g., *nods* totally agree)..."
                          value={commentInputs[review.id] || ''}
                          onChange={(e) =>
                            setCommentInputs({ ...commentInputs, [review.id]: e.target.value })
                          }
                          className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                        <button
                          type="submit"
                          className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1 transition shadow-sm"
                        >
                          <Send className="h-3 w-3" />
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Discussions Tab */}
        {activeTab === 'discussions' && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center space-y-3">
            <MessageSquare className="h-10 w-10 mx-auto text-indigo-300" />
            <h3 className="font-bold text-gray-800 text-base">Community Threads</h3>
            <p className="text-gray-500 text-xs max-w-sm mx-auto">
              No active discussions right now. Start a new book club thread or question to chat with readers!
            </p>
          </div>
        )}

        {/* Live Chat & Command Center Terminal Tab */}
        {activeTab === 'terminal' && (
          <div className="bg-slate-900 rounded-2xl shadow-xl border border-slate-800 overflow-hidden text-slate-100 flex flex-col h-[520px]">
            {/* Terminal Header */}
            <div className="bg-slate-950 px-6 py-3 border-b border-slate-800 flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-red-500 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-green-500 inline-block"></span>
                <span className="text-xs font-mono text-slate-400 ml-2">community-node-room@v2.6</span>
              </div>
              <div className="flex items-center space-x-1 text-xs text-indigo-400 font-medium">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Commands Active: type <code className="bg-slate-800 px-1.5 py-0.5 rounded text-amber-300">/help</code></span>
              </div>
            </div>

            {/* Chat / Terminal Message History Box */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 font-mono text-xs">
              {messages.map((msg) => (
                <div key={msg.id} className={`p-3 rounded-xl border ${msg.type === 'command' ? 'bg-indigo-950/40 border-indigo-800/60 text-indigo-200' : 'bg-slate-800/70 border-slate-700 text-slate-200'}`}>
                  <div className="flex justify-between items-center mb-1 text-[10px] text-slate-400">
                    <span className="font-bold text-indigo-400">@{msg.user}</span>
                    <span>{msg.timestamp}</span>
                  </div>
                  <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                </div>
              ))}
            </div>

            {/* Terminal Input Form */}
            <form onSubmit={handleChatSubmit} className="bg-slate-950 p-4 border-t border-slate-800 flex gap-3">
              <div className="relative flex-1">
                <span className="absolute left-3 top-2.5 font-mono text-indigo-400 text-xs font-bold">&gt;</span>
                <input
                  type="text"
                  placeholder="Type message or command (e.g., /help, /recommend)..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  className="w-full pl-7 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs font-mono text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                />
              </div>
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-xl text-xs font-semibold font-mono flex items-center space-x-1 transition shadow-md"
              >
                <span>Send</span>
                <Send className="h-3 w-3 ml-1" />
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}