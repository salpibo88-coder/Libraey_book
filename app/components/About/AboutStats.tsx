import { BookOpen, Star, Users, Heart } from 'lucide-react';

const stats = [
  { icon: Users, value: '50K+', label: 'Active Readers', color: 'text-indigo-600', bg: 'bg-indigo-50' },
  { icon: BookOpen, value: '200K+', label: 'Books Catalogued', color: 'text-purple-600', bg: 'bg-purple-50' },
  { icon: Star, value: '1M+', label: 'Reviews Written', color: 'text-amber-500', bg: 'bg-amber-50' },
  { icon: Heart, value: '99%', label: 'Reader Satisfaction', color: 'text-rose-500', bg: 'bg-rose-50' },
];

export default function AboutStats() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        {stats.map(({ icon: Icon, value, label, color, bg }) => (
          <div
            key={label}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center hover:shadow-md transition"
          >
            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${bg} mb-4`}>
              <Icon className={`h-6 w-6 ${color}`} />
            </div>
            <p className="text-3xl font-extrabold text-gray-900">{value}</p>
            <p className="text-sm text-gray-500 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Mission */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600">Our Mission</span>
          <h2 className="text-3xl font-extrabold text-gray-900 mt-2 mb-4 leading-snug">
            Helping every reader find their next great book
          </h2>
          <p className="text-gray-500 leading-relaxed mb-4">
            ReadPulse was built with one goal in mind: connect readers with stories they will love.
            We combine community reviews, intelligent recommendations, and a deep passion for
            storytelling to create the ultimate reading companion.
          </p>
          <p className="text-gray-500 leading-relaxed">
            Whether you are a casual reader or a devoted bibliophile, ReadPulse gives you the tools
            to track your reading journey, share opinions, and connect with like-minded readers
            around the world.
          </p>
        </div>

        {/* Visual card */}
        <div className="bg-linear-to-br from-indigo-600 to-purple-600 rounded-2xl p-8 text-white shadow-lg">
          <BookOpen className="h-10 w-10 mb-4 opacity-80" />
          <blockquote className="text-lg font-medium leading-relaxed mb-4">
            &ldquo;A reader lives a thousand lives before he dies. The man who never reads lives only one.&rdquo;
          </blockquote>
          <p className="text-indigo-200 text-sm">— George R.R. Martin</p>
        </div>
      </div>
    </section>
  );
}
