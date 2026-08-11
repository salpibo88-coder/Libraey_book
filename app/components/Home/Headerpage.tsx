'use client';

export default function CoffeeLanding() {
  return (
    <div
      className="h-150 w-full font-sans overflow-x-hidden"
      style={{
        backgroundColor: '#FFD700',
        backgroundImage: 'radial-gradient(circle, #89c083 1.5px, transparent 1.5px)',
        backgroundSize: '18px 18px',
      }}
    >
      {/* Header */}
      <nav className="w-full py-6 px-6 md:px-12 flex justify-start items-center">
        <div className=" text-shadow-[2px_1px_1px_black]  text-xl md:text-2xl lg:text-3xl tracking-[8px] text-[#1F5A3A] font-semibold uppercase animate-pulse">
          Khmer Library Books
        </div>
      </nav>

      {/* Main Content */}
      <main className="w-full px-6 md:px-12 pt-0 pb-10 flex flex-col lg:flex-row items-center justify-center gap-12 min-h-auto">
        {/* Left: Images Container */}
        <div className="flex-[1.5] w-full flex justify-center items-center gap-2">
          <img 
            src="https://static.vecteezy.com/system/resources/thumbnails/022/835/376/small/stack-of-old-books-png.png" 
            alt="Stack of books" 
            className="w-[48%] max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl object-contain animate-[float_3s_ease-in-out_infinite] hover:scale-110 transition-transform duration-300 drop-shadow-2xl"
          />
          <img 
            src="https://static.vecteezy.com/system/resources/thumbnails/023/329/521/small/opened-book-with-light-effect-free-png.png" 
            alt="Open glowing book" 
            className="w-[48%] max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl object-contain animate-[float_4s_ease-in-out_0.8s_infinite] hover:scale-110 transition-transform duration-300 drop-shadow-2xl"
          />
        </div>

        {/* Right: Text Content with Animation */}
        <div className="flex-1 w-full text-center lg:text-left space-y-6 animate-[slideInUp_1s_ease-out]">
          <h1 className=" text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.9] text-white drop-shadow-lg animate-[fadeIn_1.5s_ease-in]">
            Everything<br />
            only <span className="line-through decoration-4 animate-pulse text-shadow-[2px_1px_1px_black]  text-[#fc007e]"> Khmer Library Books </span><br />
            Free +<br />
            Read Now
          </h1>
          <p className=" sm:text-xl text-white font-medium max-w-md mx-auto lg:mx-0 animate-[fadeIn_2s_ease-in]">
           Discover a world of knowledge with our carefully curated collection of books. 
          </p>
        </div>
      </main>

      {/* CSS Keyframes for Animation */}
      <style jsx global>{`
        @keyframes slideInUp {
          from { transform: translateY(50px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-22px) rotate(-2deg); }
          66% { transform: translateY(-10px) rotate(2deg); }
        }
      `}</style>
    </div>
  );
}