import { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

interface Sport {
  id: number;
  name: string;
  subtitle: string;
  image: string;
  fees: {
    men: string;
    women: string;
    mixed?: string;
  };
}

const Events = () => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const autoScrollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const sports: Sport[] = [
    {
      id: 1,
      name: 'Cricket',
      subtitle: "The Gentleman's Duel",
      image: '/sports/cricket.png',
      fees: { men: '₹2500/-', women: '₹1500/-' },
    },
    {
      id: 2,
      name: 'Football',
      subtitle: 'The Beautiful Game',
      image: '/sports/football.png',
      fees: { men: '₹2000/-', women: '₹1500/-' },
    },
    {
      id: 3,
      name: 'Basketball',
      subtitle: 'Court Conjuring',
      image: '/sports/basketball.png',
      fees: { men: '₹1500/-', women: '₹1000/-' },
    },
    {
      id: 4,
      name: 'Volleyball',
      subtitle: 'Air Mastery',
      image: '/sports/volleyball.png',
      fees: { men: '₹1200/-', women: '₹800/-' },
    },
    {
      id: 5,
      name: 'Badminton',
      subtitle: 'Swift Strikes',
      image: '/sports/badminton.png',
      fees: { men: '₹800/-', women: '₹600/-', mixed: '₹1000/-' },
    },
    {
      id: 6,
      name: 'Table Tennis',
      subtitle: 'Precision Play',
      image: '/sports/table-tennis.png',
      fees: { men: '₹600/-', women: '₹400/-', mixed: '₹800/-' },
    },
    {
      id: 7,
      name: 'Lawn Tennis',
      subtitle: 'Royal Rallies',
      image: '/sports/lawn-tennis.png',
      fees: { men: '₹800/-', women: '₹600/-', mixed: '₹1000/-' },
    },
    {
      id: 8,
      name: 'Chess',
      subtitle: 'Battle of Minds',
      image: '/sports/chess.png',
      fees: { men: '₹400/-', women: '₹300/-' },
    },
    {
      id: 9,
      name: 'Squash',
      subtitle: 'Chamber Challenges',
      image: '/sports/squash.png',
      fees: { men: '₹600/-', women: '₹400/-' },
    },
    {
      id: 10,
      name: 'Kabaddi',
      subtitle: 'Ancient Arena',
      image: '/sports/kabaddi.png',
      fees: { men: '₹1000/-', women: '₹800/-' },
    },
  ];

  // Auto-scroll functionality
  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const startAutoScroll = () => {
      autoScrollRef.current = setInterval(() => {
        if (!isDragging) {
          carousel.scrollLeft += 1;
          // Reset to start when reaching end
          if (carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth) {
            carousel.scrollLeft = 0;
          }
        }
      }, 30);
    };

    startAutoScroll();

    return () => {
      if (autoScrollRef.current) {
        clearInterval(autoScrollRef.current);
      }
    };
  }, [isDragging]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (carouselRef.current?.offsetLeft || 0));
    setScrollLeft(carouselRef.current?.scrollLeft || 0);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - (carouselRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 2;
    if (carouselRef.current) {
      carouselRef.current.scrollLeft = scrollLeft - walk;
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartX(e.touches[0].pageX - (carouselRef.current?.offsetLeft || 0));
    setScrollLeft(carouselRef.current?.scrollLeft || 0);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const x = e.touches[0].pageX - (carouselRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 2;
    if (carouselRef.current) {
      carouselRef.current.scrollLeft = scrollLeft - walk;
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const scroll = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = 340;
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="events"
      className="relative py-20 lg:py-28 overflow-hidden bg-black"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
            Magical <span className="text-burnt-gold">Events</span>
          </h2>
          <p className="font-body text-white/60 text-lg max-w-xl mx-auto">
            Choose your discipline and prove your worth in the arena
          </p>
        </div>

        {/* Carousel Navigation */}
        <div className="flex items-center justify-end gap-3 mb-6">
          <button
            onClick={() => scroll('left')}
            className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-burnt-gold/80 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-burnt-gold/80 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Carousel */}
        <div
          ref={carouselRef}
          className="flex gap-5 overflow-x-hidden cursor-grab active:cursor-grabbing select-none"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {/* Duplicate for seamless loop */}
          {[...sports, ...sports].map((sport, index) => (
            <div
              key={`${sport.id}-${index}`}
              className="flex-shrink-0 w-[280px] sm:w-[300px]"
            >
              {/* Glassy Card */}
              <div className="group relative bg-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 hover:border-burnt-gold/30 transition-all duration-500 hover:shadow-[0_0_30px_rgba(201,162,39,0.15)]">
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={sport.image}
                    alt={sport.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    draggable={false}
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Glow Effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-burnt-gold/10" />
                </div>

                {/* Content */}
                <div className="relative p-5">
                  {/* Title */}
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-heading text-xl font-bold text-white mb-0.5">
                        {sport.name}
                      </h3>
                      <p className="font-accent text-burnt-gold/80 text-sm italic">
                        {sport.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Fees */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    <span className="px-2 py-1 bg-white/10 rounded text-xs font-mono text-white/70">
                      M: {sport.fees.men}
                    </span>
                    <span className="px-2 py-1 bg-white/10 rounded text-xs font-mono text-white/70">
                      W: {sport.fees.women}
                    </span>
                    {sport.fees.mixed && (
                      <span className="px-2 py-1 bg-burnt-gold/20 rounded text-xs font-mono text-burnt-gold">
                        Mix: {sport.fees.mixed}
                      </span>
                    )}
                  </div>

                  {/* CTA Button */}
                  <a
                    href={`#rulebook-${sport.name.toLowerCase()}`}
                    className="flex items-center justify-center gap-2 w-full mt-4 py-2.5 bg-burnt-gold/90 hover:bg-burnt-gold rounded-lg text-black font-heading text-sm font-semibold tracking-wide transition-colors"
                  >
                    <span>View Rulebook</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
