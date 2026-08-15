'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Compass, Library, MessageSquare, Trophy, Home, Grid2x2, Search, MessageCircle, Info } from 'lucide-react';

const topItems = [
  { href: '/',          icon: Compass,       label: 'Explore'   },
  { href: '/mybooks',   icon: Library,       label: 'Wishlist'  },
  { href: '/community', icon: MessageSquare, label: 'Community' },
  { href: '/about',     icon: Trophy,        label: 'About'     },
];

const bottomItems = [
  { href: '/',          icon: Home,          label: 'Home'       },
  { href: '/categories',icon: Grid2x2,       label: 'Categories' },
  { href: '/explore',   icon: Search,        label: 'Explore'    },
  { href: '/community', icon: MessageCircle, label: 'Community'  },
  { href: '/about',     icon: Info,          label: 'About'      },
];

export default function Top() {
  const pathname = usePathname();

  // Hide bottom nav while reading
  const isReading = pathname.includes('/read/');

  return (
    <>
      {/* ── YELLOW TOP BAR — always visible ── */}
      <header className="sticky top-0 z-40 bg-linear-to-r from-amber-400 via-yellow-400 to-amber-300 shadow-md border-b border-amber-300/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-white/90 p-2 rounded-2xl shadow-inner text-amber-700">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <span className="font-serif font-bold text-lg sm:text-xl tracking-tight text-amber-950">
                AuraBooks
              </span>
              <span className="hidden sm:inline-block ml-2 text-[10px] font-semibold bg-white/60 text-amber-900 px-2 py-0.5 rounded-full uppercase tracking-wider">
                Library App
              </span>
            </div>
          </Link>

          {/* Nav links */}
          <nav className="flex items-center space-x-1 sm:space-x-2">
            {topItems.map(({ href, icon: Icon, label }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition flex items-center space-x-1.5 ${
                    isActive
                      ? 'bg-amber-950 text-amber-100 shadow-sm'
                      : 'text-amber-950 hover:bg-white/40'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden md:inline">{label}</span>
                </Link>
              );
            })}
          </nav>

        </div>
      </header>

      {/* ── WHITE BOTTOM PILL — sm / md only, hidden when reading ── */}
      {!isReading && (
        <div className="lg:hidden fixed bottom-2 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md">
          <nav className="bg-white/90 backdrop-blur-md rounded-full shadow-2xl border border-slate-100 px-2 py-2 flex items-center justify-around">
            {bottomItems.map(({ href, icon: Icon, label }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className="flex flex-col items-center justify-center gap-0.5 w-16 py-1.5 transition-all"
                  aria-label={label}
                >
                  <span className={`flex items-center justify-center w-10 h-10 rounded-full transition-all ${
                    isActive ? 'bg-indigo-600 shadow-lg shadow-indigo-200' : 'bg-transparent'
                  }`}>
                    <Icon className={`h-5 w-5 transition-colors ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  </span>
                  <span className={`text-[10px] font-semibold transition-colors ${isActive ? 'text-indigo-600' : 'text-slate-400'}`}>
                    {label}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}
