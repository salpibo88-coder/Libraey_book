import Link from 'next/link';

export default function Tell() {
  return (
    <section className="bg-white">

      {/* ── Hero text block ── */}
      <div className="max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto px-6 sm:px-10 lg:px-16 py-20 lg:py-28 text-center">

        <p className="text-sm sm:text-base lg:text-lg font-semibold uppercase tracking-[0.2em] text-indigo-600 mb-6">
          Why Read With Us?
        </p>

        <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-gray-900 leading-tight mb-10">
          Read your way — anytime, anywhere, completely free.
        </h2>

        <div className="space-y-6 text-gray-500 text-base sm:text-lg lg:text-xl xl:text-2xl leading-relaxed">
          <p>
            ReadPulse brings together the best of both worlds — a vast digital catalogue and a warm community of readers — to give you a complete library experience from the palm of your hand.
          </p>
          <p>
            With over 50,000 books across nine genres and every title free to explore, we make great literature simple, accessible, and enjoyable. Whether you prefer to browse by category, follow community recommendations, or dive straight into a story, you always get the same great experience.
          </p>
          <p>
            Our reader lets you swipe through beautifully illustrated story pages, track your progress, and pick up exactly where you left off. Our community features let you leave reviews, discover hidden gems, and connect with fellow readers who share your taste.
          </p>
          <p>
            Thoughtful, free, and built for everyone — ReadPulse is designed to fit your reading life.
          </p>
        </div>

        <div className="mt-16 mx-auto w-16 h-px bg-gray-300" />
      </div>

      {/* ── 2×2 Feature grid ── */}
      <div className="max-w-3xl lg:max-w-5xl xl:max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 pb-20 lg:pb-28 grid grid-cols-1 sm:grid-cols-2 gap-10 lg:gap-14">

        {[
          { icon: '📚', title: '50,000+ Books, All Free', desc: 'Enjoy unlimited access to our full catalogue across nine genres — fiction, history, science, romance, and more — with no subscription required.' },
          { icon: '🌍', title: 'Read From Anywhere', desc: 'ReadPulse works on any device. Open a book on your phone during your commute and continue on your laptop at home — your progress is always saved.' },
          { icon: '⚡', title: 'Smooth Reading Experience', desc: 'Swipe through beautifully illustrated story pages, adjust your reading pace, and enjoy a distraction-free interface designed around the reader.' },
          { icon: '🤝', title: 'Community Recommendations', desc: 'Discover your next favourite book through honest reviews from real readers. Our community surfaces the best books across every genre every day.' },
        ].map(({ icon, title, desc }) => (
          <div key={title}>
            <div className="text-3xl lg:text-4xl mb-4">{icon}</div>
            <h4 className="font-bold text-gray-900 text-lg sm:text-xl lg:text-2xl mb-3">{title}</h4>
            <p className="text-gray-500 text-base sm:text-lg lg:text-xl leading-relaxed">{desc}</p>
          </div>
        ))}

      </div>

      {/* ── Split section: text left, book image right ── */}
      <div className="max-w-5xl lg:max-w-6xl xl:max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pb-20 lg:pb-28">
        <div className="rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2 shadow-sm border border-gray-100">

          {/* Left */}
          <div className="bg-indigo-50 px-8 sm:px-12 lg:px-16 py-12 lg:py-16 flex flex-col justify-center">
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-indigo-600 mb-4">Our Library</span>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold text-gray-900 leading-snug mb-6">
              ReadPulse — Your Digital Library for Every Story
            </h3>
            <div className="space-y-4 text-gray-500 text-base sm:text-lg lg:text-xl leading-relaxed">
              <p>
                ReadPulse is more than just a book catalogue — it is a complete reading experience designed to make great literature accessible, enjoyable, and social.
              </p>
              <p>
                With over 50,000 carefully selected titles, ReadPulse focuses on quality, diversity, and discovery. Our concept is simple: every reader deserves to find their next great book, completely free.
              </p>
              <p>
                From classic fiction to science, romance, biography and beyond — ReadPulse is your one-stop reading companion.
              </p>
            </div>
            <Link
              href="/categories"
              className="mt-8 self-start inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 lg:px-8 lg:py-4 rounded-2xl text-sm sm:text-base lg:text-lg transition shadow-md"
            >
              Browse Books →
            </Link>
          </div>

          {/* Right */}
          <div className="relative h-72 md:h-auto min-h-80 lg:min-h-96">
            <img
              src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=900&q=80"
              alt="Library bookshelf filled with colourful books"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute bottom-5 left-5 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg px-4 py-3 max-w-52">
              <p className="text-[10px] sm:text-xs font-semibold text-indigo-600 uppercase tracking-widest mb-1">Currently Trending</p>
              <p className="font-bold text-gray-900 text-sm sm:text-base leading-tight">Atomic Habits</p>
              <p className="text-gray-500 text-xs sm:text-sm">James Clear · 4.9 ⭐</p>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}
