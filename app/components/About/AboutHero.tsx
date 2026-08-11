export default function AboutHero() {
  return (
    <section className="relative bg-linear-to-br from-indigo-950 via-indigo-800 to-indigo-600 text-white overflow-hidden">
      {/* decorative blobs */}
      <div className="absolute -top-16 -left-16 w-72 h-72 bg-indigo-500 opacity-20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600 opacity-20 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-6 py-24 text-center">
        <span className="inline-block bg-white/10 text-indigo-200 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
          Our Story
        </span>
        <h1 className="text-5xl font-extrabold leading-tight mb-6">
          Built by Readers,{' '}
          <span className="text-indigo-300">for Readers</span>
        </h1>
        <p className="text-indigo-200 text-lg max-w-2xl mx-auto leading-relaxed">
          ReadPulse is a community-driven platform where book lovers discover, track, and share
          the stories that move them — powered by real recommendations from real readers.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <a
            href="#"
            className="bg-white text-indigo-700 font-semibold px-6 py-3 rounded-lg hover:bg-indigo-50 transition text-sm"
          >
            Explore Books
          </a>
          <a
            href="#"
            className="border border-white/40 text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition text-sm"
          >
            Join the Community
          </a>
        </div>
      </div>
    </section>
  );
}
