'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const slides = [
  {
    id: 1,
    sub: 'New This Season',
    text: 'FICTION',
    genre: 'Fiction',
    desc: 'Lose yourself in stories of mystery, adventure, and the human condition. Our fiction collection spans every mood and every era.',
    cta: 'Browse Fiction',
    href: '/book/fiction',
    bg: '#eef2ff',
    accent: '#4f46e5',
    image: 'https://m.media-amazon.com/images/I/91IRaxGUB3L._AC_UF1000,1000_QL80_.jpg',
  },
  {
    id: 2,
    sub: 'Reader Favourite',
    text: 'SELF-HELP',
    genre: 'Self-Help',
    desc: 'Transform your habits, sharpen your mind, and build the life you want. The most impactful self-help books, all in one place.',
    cta: 'Explore Self-Help',
    href: '/book/self-help',
    bg: '#fefce8',
    accent: '#ca8a04',
    image: 'https://m.media-amazon.com/images/I/81wgcld4wxL._AC_UF1000,1000_QL80_.jpg',
  },
  {
    id: 3,
    sub: 'Community Pick',
    text: 'FANTASY',
    genre: 'Fantasy',
    desc: 'Step into worlds of dragons, magic, and epic quests. Our fantasy catalogue brings the greatest imaginary worlds to your fingertips.',
    cta: 'Enter Fantasy',
    href: '/book/fantasy',
    bg: '#f0fdf4',
    accent: '#16a34a',
    image: 'https://m.media-amazon.com/images/I/71AcXT6kTBL._AC_UF894,1000_QL80_.jpg',
  },
  {
    id: 4,
    sub: 'Top Rated',
    text: 'MYSTERY',
    genre: 'Mystery',
    desc: 'Gripping plots, unreliable narrators, and twists you never see coming. Dive into the best mystery and thriller titles available.',
    cta: 'Solve the Mystery',
    href: '/book/mystery',
    bg: '#fdf2f8',
    accent: '#9333ea',
    image: 'https://m.media-amazon.com/images/I/81OthjkJBuL._AC_UF1000,1000_QL80_.jpg',
  },
];

export default function Home() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <div
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden transition-colors duration-700"
      style={{ backgroundColor: slide.bg }}
    >
      {/* Decorative blur blob */}
      <div
        className="absolute top-10 right-10 w-96 h-96 rounded-full blur-3xl opacity-20 transition-colors duration-700"
        style={{ backgroundColor: slide.accent }}
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between px-8 md:px-14 gap-10 py-20">

        {/* Text */}
        <div className="flex-1 space-y-6 text-center md:text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={`text-${current}`}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.55 }}
              className="space-y-5"
            >
              <p
                className="font-bold tracking-[0.25em] uppercase text-sm sm:text-base"
                style={{ color: slide.accent }}
              >
                {slide.sub}
              </p>

              <h1
                className="text-7xl sm:text-8xl md:text-9xl font-black tracking-tighter leading-none"
                style={{ color: '#1a1a2e' }}
              >
                {slide.text}
              </h1>

              <p className="text-base sm:text-lg text-gray-600 max-w-md mx-auto md:mx-0 leading-relaxed">
                {slide.desc}
              </p>

              <Link
                href={slide.href}
                className="inline-block mt-2 px-8 py-4 rounded-full font-bold uppercase tracking-widest text-white text-sm transition-all hover:opacity-90 hover:scale-105 shadow-lg"
                style={{ backgroundColor: slide.accent }}
              >
                {slide.cta}
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Book cover image */}
        <div className="flex-1 flex justify-center items-center">
          <AnimatePresence mode="wait">
            <motion.img
              key={`img-${current}`}
              src={slide.image}
              alt={slide.genre}
              initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: 2 }}
              exit={{ opacity: 0, scale: 0.6, rotate: 8 }}
              transition={{ duration: 0.7, type: 'spring', bounce: 0.35 }}
              className="w-52 sm:w-64 md:w-72 lg:w-80 h-auto drop-shadow-2xl rounded-xl object-cover aspect-2/3"
            />
          </AnimatePresence>
        </div>
      </div>

      {/* Pagination dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className="h-2 rounded-full transition-all"
            style={{
              width: current === idx ? '3rem' : '1rem',
              backgroundColor: current === idx ? slide.accent : `${slide.accent}40`,
            }}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
