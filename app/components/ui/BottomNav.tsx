'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Grid2x2, Search, MessageCircle, Info, BookOpen } from 'lucide-react';

const navItems = [
  { id: 'home',       label: 'Home',       icon: Home,          href: '/'           },
  { id: 'categories', label: 'Categories', icon: Grid2x2,       href: '/categories' },
  { id: 'explore',    label: 'Explore',    icon: Search,        href: '/explore'    },
  { id: 'community',  label: 'Community',  icon: MessageCircle, href: '/community'  },
  { id: 'about',      label: 'About',      icon: Info,          href: '/about'      },
];

export default function BottomNav() {
  const pathname = usePathname();

  // Hide entirely while reading a book story
  if (pathname.includes('/read/')) return null;

  return (
    <>
      {/* ── BOTTOM NAV — sm / md / lg (below xl) ───────────────────── */}
      <div className="xl:hidden fixed bottom-2 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md">
        <nav className="bg-white/90 backdrop-blur-md rounded-full shadow-2xl border border-slate-100 px-2 py-2 flex items-center justify-around">
          {navItems.map(({ label, icon: Icon, href }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className="flex flex-col items-center justify-center gap-0.5 w-16 py-1.5 transition-all"
                aria-label={label}
              >
                <span
                  className={`flex items-center justify-center w-10 h-10 rounded-full transition-all ${
                    isActive ? 'bg-indigo-600 shadow-lg shadow-indigo-200' : 'bg-transparent'
                  }`}
                >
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

      {/* ── TOP NAVBAR — xl / 2xl ──────────────────────────────────── */}
      <header className="hidden xl:flex fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto w-full px-8 h-16 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <BookOpen className="h-6 w-6 text-indigo-600" />
            <span className="font-extrabold text-xl text-indigo-900 tracking-tight">ReadPulse</span>
          </Link>

          {/* Nav links */}
          <nav className="flex items-center gap-1">
            {navItems.map(({ label, icon: Icon, href }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                      : 'text-slate-500 hover:text-indigo-600 hover:bg-indigo-50'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <button className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition">
              Sign In
            </button>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2 rounded-full transition shadow-sm">
              Get Started
            </button>
          </div>

        </div>
      </header>
    </>
  );
}
