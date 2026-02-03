import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Hourglass } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const Countdown = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Event date: February 26, 2026
  const eventDate = new Date('2026-02-26T00:00:00').getTime();

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const distance = eventDate - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [eventDate]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section reveal
      gsap.fromTo(
        '.countdown-content',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Timer circles stagger
      gsap.fromTo(
        '.timer-circle',
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const timeUnits = [
    { value: timeLeft.days, label: 'Days' },
    { value: timeLeft.hours, label: 'Hours' },
    { value: timeLeft.minutes, label: 'Minutes' },
    { value: timeLeft.seconds, label: 'Seconds' },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-ink-black dark-section overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(201, 162, 39, 0.3) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="countdown-content text-center mb-16">
          {/* Decorative Icon */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-burnt-gold" />
            <Hourglass className="w-6 h-6 text-burnt-gold" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-burnt-gold" />
          </div>

          {/* Title */}
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-parchment mb-4">
            The Tournament <span className="text-burnt-gold">Approaches</span>
          </h2>

          {/* Subtitle */}
          <p className="font-accent text-xl text-parchment/70 italic">
            Until the magic begins
          </p>
        </div>

        {/* Timer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {timeUnits.map((unit, index) => (
            <div key={index} className="timer-circle relative">
              {/* Outer Ring */}
              <div className="relative aspect-square rounded-full border-2 border-burnt-gold/30 bg-dark-wood/50 backdrop-blur-sm flex flex-col items-center justify-center animate-pulse-glow">
                {/* Inner Content */}
                <span className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-parchment">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="font-mono text-sm text-parchment/60 tracking-widest uppercase mt-2">
                  {unit.label}
                </span>
              </div>

              {/* Decorative Sparkles */}
              <Sparkles
                className="absolute -top-2 -right-2 w-5 h-5 text-burnt-gold opacity-60"
                style={{ animationDelay: `${index * 0.2}s` }}
              />
            </div>
          ))}
        </div>

        {/* Bottom Decorative Element */}
        <div className="flex items-center justify-center gap-4 mt-16">
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-burnt-gold/50 to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default Countdown;
