'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Star,
  Bookmark,
  BookOpen,
  List,
  CheckCircle,
} from 'lucide-react';

interface StoryPage {
  page: number;
  image: string;
  imageAlt: string;
  heading: string;
  text: string[];
}

interface BookData {
  id: string;
  title: string;
  author: string;
  cover: string;
  rating: number;
  pages: number;
  genre: string;
  description: string;
  story: StoryPage[];
}

const books: Record<string, BookData> = {
  'the-silent-echo': {
    id: 'the-silent-echo',
    title: 'The Silent Echo',
    author: 'Elena Vance',
    cover: 'https://m.media-amazon.com/images/I/91IRaxGUB3L._AC_UF1000,1000_QL80_.jpg',
    rating: 4.8,
    pages: 312,
    genre: 'Fiction',
    description:
      "A gripping tale of mystery and identity set against the fog-covered streets of a forgotten coastal town. When a woman with no memory washes ashore, the town's darkest secrets begin to surface.",
    story: [
      {
        page: 1,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXyolo70043bAcDCwSKFxkWyjyeAtAdg8IPgssoXlIoGmJv3s_8N7HigaM&s=10',
        imageAlt: 'A misty beach at dawn',
        heading: 'The Shore',
        text: [
          'The sea gave her back at dawn, cold and silent as a secret kept too long.',
          'She lay on the black sand with her eyes open to a pewter sky, no memory of how she had arrived, no name to answer to if anyone had called.',
        ],
      },
      {
        page: 2,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpKNarAbfJa6lMk4F8VDA1EH6bggUSkldm2GoSnyCM1WjZunLVx08SEZOp&s=10',
        imageAlt: 'Starry fog over the ocean',
        heading: 'No Name',
        text: [
          'She knew the smell of salt and the weight of wet clothes against her skin, but her name stayed just beyond reach.',
          'Like something glimpsed at the edge of vision that vanishes when you look directly at it, it would not come.',
          'A grey lurcher found her first, sat beside her on the sand, and waited.',
        ],
      },
      {
        page: 3,
        image: 'https://pdr-assets.b-cdn.net/essays/the-lost-city-of-dunwich/dunwich-lead.jpeg',
        imageAlt: 'A small fishing harbour town',
        heading: 'Duncarrow',
        text: [
          'Duncarrow was the kind of town that appeared on maps only as a smudge — three hundred and twelve people, a post office, a pub called The Anchor and Rope.',
          'Its population had largely given up expecting anything interesting to happen, and the sea had always obliged them by staying quiet.',
        ],
      },
      {
        page: 4,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSpdN9Z_RCLoPU7-Q4RHn2Ugv10agU1QMaYgY79ra3GJx6uSKRMyhJd1M&s=10',
        imageAlt: 'Villagers gathered outside a pub',
        heading: 'Theories',
        text: [
          'By noon everyone knew. By evening, half had opinions and the other half had theories.',
          '"She is a sailor off a cargo ship," said the barman. "She does not have the hands for it," replied the doctor.',
          '"Runaway," said the postmistress — as though the single word settled everything that mattered.',
        ],
      },
      {
        page: 5,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSViseDTmqaefbaNZNzZpwuCW-H3rj62z4bsrB5AHyOvRMvB_0WGDpHblU&s=10',
        imageAlt: 'A small attic room with a harbour window',
        heading: 'The Room',
        text: [
          'They put her in the room above the bakery: a bed with a blue blanket, a window looking out over the harbour, a hook on the door holding an old coat.',
          'She stood at the window a long time, watching boats rock in the grey water and the lighthouse beam sweep slow arcs across the dark.',
        ],
      },
      {
        page: 6,
        image: 'https://www.gutenberg.org/cache/epub/77224/images/img-024.jpg',
        imageAlt: 'Candlelight inside a stone cottage',
        heading: 'Fragments',
        text: [
          'She tried to remember. She got fragments: a wooden floor, a candle, a voice saying her name.',
          'But the name itself would not surface. The doctor said the brain protects itself and that it would return when she was ready.',
          'She was not sure she believed him.',
        ],
      },
      {
        page: 7,
        image: 'https://www.gutenberg.org/cache/epub/78561/images/134fp.jpg',
        imageAlt: 'Storm clouds approaching a coastline',
        heading: 'The Scar',
        text: [
          'The crescent scar on her left wrist felt older than the rest of her.',
          'She traced it with her thumb in the dark: precise, deliberate — not an accident.',
          'Someone had made it carefully, a long time ago, for a reason she could not yet remember.',
        ],
      },
      {
        page: 8,
        image: 'https://2.bp.blogspot.com/-POI-dzzTz9M/VWUsnqDatzI/AAAAAAAAOu8/mIQmzds5l_s/s400/mrsdisneyleith_poetsofthewight01.jpg',
        imageAlt: 'An old library with tall wooden shelves',
        heading: 'The Archive',
        text: [
          'The postmistress kept records going back forty years, organised by year in cardboard boxes that smelled of damp and time.',
          '"Missing persons," she said, without being asked. "We had one. Nineteen years ago. Young woman. Never found."',
          'She slid a faded photograph across the counter without meeting her eyes.',
        ],
      },
      {
        page: 9,
        image: 'https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&w=1200&q=80',
        imageAlt: 'A woman standing at a rain-streaked window',
        heading: 'Recognition',
        text: [
          'The woman in the photograph had the same jaw, the same set of the shoulders.',
          'And on her right wrist, just visible at the cuff of her sleeve, a small crescent-shaped mark.',
          'The world went very quiet.',
        ],
      },
      {
        page: 10,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKi0PiAad-d6Jd84R5fxY9RWis_GK1Bep5IjaMgzCjz2vaMsCfj3rLCjk&s=10',
        imageAlt: 'The sea at sunset with golden light',
        heading: 'The Echo',
        text: [
          'She walked back to the shore that evening, the sea copper-coloured in the last light, as though it had always been innocent.',
          'She stood where they had found her and tried to remember what the water had taken.',
          'And at the very edge of hearing, she thought she caught it — the faint, distant echo of her own name.',
        ],
      },
    ],
  },
  'city-of-shadows': {
    id: 'city-of-shadows',
    title: 'City of Shadows',
    author: 'Ray Wolff',
    cover: 'https://m.media-amazon.com/images/I/71ypSKXdaeL._AC_UF1000,1000_QL80_.jpg',
    rating: 4.7,
    pages: 289,
    genre: 'Fiction',
    description: 'A noir detective story set in a rain-soaked metropolis where nothing is as it seems.',
    story: [
      {
        page: 1,
        image: 'https://images.unsplash.com/photo-1428908728789-d2de25dbd4e2?auto=format&fit=crop&w=1200&q=80',
        imageAlt: 'Rainy city street at night with neon reflections',
        heading: 'Eleven Days of Rain',
        text: [
          'It had been raining for eleven days and Detective Mara Lund had stopped bothering with an umbrella.',
          'She stood at her office window watching the gutters run rivers, neon from the pawn shop across the street bleeding red and gold into wet asphalt.',
        ],
      },
      {
        page: 2,
        image: 'https://images.unsplash.com/photo-1520034475321-cbe63696469a?auto=format&fit=crop&w=1200&q=80',
        imageAlt: 'A black rotary phone on a desk in the dark',
        heading: 'The Call',
        text: [
          '"I need to meet," said the voice on the line — middle-aged, trying to sound calm. "The Meridian Hotel. Room 14. Come alone."',
          'She wrote it on an envelope and asked who was calling, but the line was already dead.',
        ],
      },
      {
        page: 3,
        image: 'https://images.unsplash.com/photo-1595231776515-dddebc05bf6f?auto=format&fit=crop&w=1200&q=80',
        imageAlt: 'A dark empty hotel corridor with a single open door',
        heading: 'Room 14',
        text: [
          'The door swung open on her knock — not latched, just resting against the frame as though whoever left had been in a hurry.',
          'On the bed lay a manila envelope with her name in block capitals and a single white chess piece, a king placed carefully on its side.',
        ],
      },
      {
        page: 4,
        image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80',
        imageAlt: 'Photographs and documents spread under a desk lamp',
        heading: 'The Envelope',
        text: [
          'Inside: seven photographs. A man she did not recognise. A warehouse. A face she did recognise.',
          'The last photograph was of her own office window, taken from across the street. It was dated three days ago.',
        ],
      },
      {
        page: 5,
        image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=1200&q=80',
        imageAlt: 'A shadowy figure watching from across a dark street',
        heading: 'Watched',
        text: [
          'Someone had been watching her before she knew there was anything to watch.',
          'She sat on the edge of the hotel bed and thought about that for a long time, listening to the rain against the glass.',
        ],
      },
      {
        page: 6,
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
        imageAlt: 'A detective at a desk with a phone under lamplight',
        heading: 'Old Contacts',
        text: [
          'She had three people she could call without explanation. She called all three.',
          'Two did not answer. The third picked up, listened to ten words, and said: "Walk away, Mara." Then hung up.',
          'That told her more than any real answer would have.',
        ],
      },
      {
        page: 7,
        image: 'https://images.unsplash.com/photo-1504713659-97497d60c52f?auto=format&fit=crop&w=1200&q=80',
        imageAlt: 'A dark industrial warehouse at the docks at night',
        heading: 'The Warehouse',
        text: [
          'She found the warehouse on the third photograph: Creel Street, east docks, a low concrete building with no signage.',
          'It looked empty. The padlock was new. The tyre tracks pressed into the mud outside were not.',
        ],
      },
      {
        page: 8,
        image: 'https://images.unsplash.com/photo-1543168256-4ae2229821f9?auto=format&fit=crop&w=1200&q=80',
        imageAlt: 'A grey car on a wet dark street seen from a doorway',
        heading: 'Followed',
        text: [
          'She noticed the grey sedan two blocks from the hotel and it was still there when she reached the docks.',
          'She stepped into a doorway and waited five full minutes. The sedan did not move.',
          '"Professional," she said quietly to herself, and it was not a compliment.',
        ],
      },
      {
        page: 9,
        image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1200&q=80',
        imageAlt: 'A name circled in a document under a lamp at 4am',
        heading: 'The Name',
        text: [
          'At four in the morning she found a name she had missed — printed small on a document visible in the background of the sixth photograph.',
          'Viktor Ashe. Everyone in the city knew that name, and most people preferred not to.',
          'She sat for a long time with the rain against the glass, thinking about what it meant to know things you cannot unknow.',
        ],
      },
      {
        page: 10,
        image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80',
        imageAlt: 'City streets at first grey wet light of morning',
        heading: 'Morning',
        text: [
          'When the light finally came it came grey and wet, the same as every morning for eleven days.',
          'Mara Lund put the photographs back in the envelope, put the chess king in her coat pocket, and stood up.',
          'She had a name, a warehouse, and someone watching her. It was, she decided, a beginning.',
        ],
      },
    ],
  },
};

interface FictionReadProps {
  bookId: string;
}

export default function FictionRead({ bookId }: FictionReadProps) {
  const book = books[bookId];
  const [isReading, setIsReading] = useState(false);
  const [showContents, setShowContents] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Track horizontal scroll progress while reading
  useEffect(() => {
    if (!isReading) return;
    const el = document.getElementById('reader-scroll');
    if (!el) return;
    const handleScroll = () => {
      const progress = (el.scrollLeft / (el.scrollWidth - el.clientWidth)) * 100;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };
    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, [isReading]);

  // Scroll to top when entering reading view
  useEffect(() => {
    if (isReading) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [isReading]);

  if (!book) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-700">Book not found</h2>
          <Link href="/book/fiction" className="text-indigo-600 text-sm mt-2 inline-block hover:underline">
            Back to Fiction
          </Link>
        </div>
      </div>
    );
  }

  const total = book.story.length;

  // Estimate current page from scroll progress (1-indexed)
  const currentPageEstimate = Math.min(
    total,
    Math.max(1, Math.ceil((scrollProgress / 100) * total))
  );

  const scrollToPage = (index: number) => {
    const container = document.getElementById('reader-scroll');
    const target = document.getElementById(`page-${index}`);
    if (container && target) {
      container.scrollTo({ left: target.offsetLeft, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-serif pb-28 xl:pb-10">

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-200 px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/book/fiction"
              className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition"
              aria-label="Back to Fiction"
            >
              <ArrowLeft className="h-5 w-5 text-gray-700" />
            </Link>
            <div>
              <p className="text-xs text-indigo-500 uppercase tracking-widest">{book.genre}</p>
              <h1 className="text-sm font-bold leading-tight text-gray-900">{book.title}</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {isReading && (
              <button
                onClick={() => setShowContents(!showContents)}
                className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition"
                aria-label="Table of contents"
              >
                <List className="h-5 w-5 text-gray-700" />
              </button>
            )}
            <button className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition" aria-label="Bookmark">
              <Bookmark className="h-5 w-5 text-gray-700" />
            </button>
          </div>
        </div>

        {/* Scroll progress bar — reading mode only */}
        {isReading && (
          <div className="max-w-3xl mx-auto mt-2">
            <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-500 rounded-full transition-all duration-200"
                style={{ width: `${scrollProgress}%` }}
              />
            </div>
            <p className="text-right text-[10px] text-gray-400 mt-0.5">
              Page {currentPageEstimate} of {total}
            </p>
          </div>
        )}
      </header>

      {/* Contents modal */}
      {showContents && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
          onClick={() => setShowContents(false)}
        >
          <div
            className="bg-white rounded-3xl border border-gray-200 shadow-xl p-6 w-full max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-bold mb-4 text-gray-900">Pages</h3>
            <div className="space-y-1 max-h-72 overflow-y-auto">
              {book.story.map((p, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setIsReading(true);
                    setShowContents(false);
                    // Small delay to let reading view mount if not yet visible
                    setTimeout(() => scrollToPage(i), 50);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl text-left transition text-gray-700 hover:bg-gray-100"
                >
                  <span className="text-xs font-bold w-5 text-center opacity-60">{i + 1}</span>
                  <span className="text-sm font-medium">{p.heading}</span>
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowContents(false)}
              className="mt-4 w-full py-2.5 rounded-2xl bg-gray-100 hover:bg-gray-200 text-sm font-semibold text-gray-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {!isReading ? (
        /* ── Cover / Info view (unchanged) ── */
        <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
          {/* Hero cover image */}
          <div className="relative rounded-3xl overflow-hidden h-72 sm:h-96 shadow-2xl">
            <img
              src={book.cover}
              alt={book.title}
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-linear-to-t from-white via-white/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="text-xs font-semibold bg-indigo-500 text-white px-3 py-1 rounded-full">
                {book.genre}
              </span>
              <h2 className="text-3xl font-extrabold mt-2 drop-shadow-lg">{book.title}</h2>
              <p className="text-gray-600 text-sm mt-1">by {book.author}</p>
              <div className="flex items-center gap-2 mt-2">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span className="text-sm font-bold">{book.rating}</span>
                <span className="text-gray-500 text-xs">
                  · {book.pages} pages · {total} story pages
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-gray-50 border border-gray-200 rounded-3xl p-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-600 mb-3">
              About this book
            </h3>
            <p className="text-gray-700 leading-relaxed text-sm">{book.description}</p>
          </div>

          {/* Page thumbnail strip */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Story Preview
            </h3>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {book.story.map((p, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setIsReading(true);
                    // Scroll to the specific page after view mounts
                    setTimeout(() => scrollToPage(i), 100);
                  }}
                  className="shrink-0 w-24 group"
                >
                  <div className="relative h-32 rounded-2xl overflow-hidden border border-gray-200">
                    <img
                      src={p.image}
                      alt={p.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-end p-2">
                      <span className="text-[10px] font-bold text-white leading-tight">{p.heading}</span>
                    </div>
                  </div>
                  <p className="text-[10px] text-gray-400 mt-1 text-center">p.{i + 1}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Begin Reading button */}
          <button
            onClick={() => setIsReading(true)}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl transition flex items-center justify-center gap-2 shadow-lg shadow-indigo-900/50 text-base"
          >
            <BookOpen className="h-5 w-5" /> Begin Reading
          </button>
        </div>
      ) : (
        /* ── Reading view: horizontal scroll snap ── */
        <div className="relative">
          {/* Horizontal scroll container */}
          <div
            id="reader-scroll"
            className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onScroll={(e) => {
              const el = e.currentTarget;
              const progress = (el.scrollLeft / (el.scrollWidth - el.clientWidth)) * 100;
              setScrollProgress(Math.min(100, Math.max(0, progress)));
            }}
          >
            {book.story.map((p, i) => (
              <div
                key={i}
                id={`page-${i}`}
                className="shrink-0 w-screen snap-center flex flex-col"
                style={{ minHeight: 'calc(100vh - 80px)' }}
              >
                {/* Full-width scene image */}
                <div className="relative w-full h-56 sm:h-80 shrink-0">
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    className="w-full h-full object-cover"
                  />
                  {/* Gradient fade to white */}
                  <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-white" />
                  {/* Page counter badge */}
                  <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm text-gray-800 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                    {i + 1} / {total}
                  </div>
                </div>

                {/* Story text */}
                <div className="flex-1 px-6 sm:px-12 pt-4 pb-16 max-w-2xl mx-auto w-full space-y-4">
                  <h2 className="text-2xl font-extrabold text-gray-900">{p.heading}</h2>
                  {p.text.map((paragraph, j) => (
                    <p key={j} className="text-gray-700 leading-8 text-base sm:text-lg">
                      {j === 0 ? (
                        <>
                          <span className="float-left text-6xl font-black text-indigo-600 leading-none mr-3 mt-1">
                            {paragraph[0]}
                          </span>
                          {paragraph.slice(1)}
                        </>
                      ) : paragraph}
                    </p>
                  ))}
                </div>

                {/* Swipe hint (first page only) */}
                {i === 0 && (
                  <p className="text-center text-xs text-gray-400 pb-4 animate-pulse">
                    Swipe left to continue →
                  </p>
                )}
              </div>
            ))}

            {/* ── Finished slide — separate last slide ── */}
            <div
              className="shrink-0 w-screen snap-center flex flex-col items-center justify-center gap-6 px-8 text-center"
              style={{ minHeight: 'calc(100vh - 80px)' }}
            >
              <CheckCircle className="h-16 w-16 text-green-500" />
              <h3 className="text-2xl font-extrabold text-gray-900">You finished the story!</h3>
              <p className="text-gray-500 text-sm max-w-xs">We hope you enjoyed {book.title}.</p>
              <Link
                href="/book/fiction"
                className="inline-flex items-center gap-2 px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-2xl transition shadow-lg text-base"
              >
                <ArrowLeft className="h-5 w-5" /> Back to Fiction
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
