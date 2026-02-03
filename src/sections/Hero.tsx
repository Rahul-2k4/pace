import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Sparkles, MapPin, Calendar } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation with stagger
      const titleChars = titleRef.current?.querySelectorAll('.title-char');
      if (titleChars) {
        gsap.fromTo(
          titleChars,
          { opacity: 0, y: 50, rotateX: -90 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'back.out(1.7)',
            delay: 0.5,
          }
        );
      }

      // Subtitle fade in
      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 1.2, ease: 'power2.out' }
      );

      // CTA button scale up
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.6, delay: 1.6, ease: 'back.out(1.7)' }
      );

      // Floating particles
      const particles = particlesRef.current?.querySelectorAll('.particle');
      if (particles) {
        particles.forEach((particle, i) => {
          gsap.to(particle, {
            y: -20 - Math.random() * 30,
            x: (Math.random() - 0.5) * 20,
            duration: 2 + Math.random() * 2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: i * 0.2,
          });
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden dark-section"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/hero-bg.jpg)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-ink-black/70 via-ink-black/50 to-ink-black" />
      </div>

      {/* Floating Particles */}
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle absolute w-1 h-1 bg-burnt-gold rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: 0.3 + Math.random() * 0.5,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        {/* Decorative Element */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-burnt-gold" />
          <Sparkles className="w-6 h-6 text-burnt-gold animate-pulse" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-burnt-gold" />
        </div>

        {/* Main Title */}
        <h1
          ref={titleRef}
          className="font-heading text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-parchment mb-6 tracking-wider"
          style={{ perspective: '1000px' }}
        >
          <span className="title-char inline-block">P</span>
          <span className="title-char inline-block text-burnt-gold">A</span>
          <span className="title-char inline-block">C</span>
          <span className="title-char inline-block">E</span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="font-accent text-xl sm:text-2xl md:text-3xl text-parchment/90 mb-4 italic"
        >
          The Magic of Sports Awaits
        </p>

        {/* Event Details */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-10 text-parchment/70">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-burnt-gold" />
            <span className="font-mono text-sm tracking-wider">February 26, 2026</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-burnt-gold" />
            <span className="font-mono text-sm tracking-wider">Army Institute of Technology, Pune</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://unstop.com/college-fests/pace-2025-army-institute-of-technology-ait-pune-328040"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-magical rounded-sm animate-pulse-glow"
          >
            Begin Your Journey
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-4 font-heading text-sm text-parchment border border-parchment/30 rounded-sm hover:border-burnt-gold hover:text-burnt-gold transition-all tracking-widest"
          >
            Learn More
          </a>
        </div>

        {/* Decorative Bottom Element */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <div className="w-px h-16 bg-gradient-to-b from-burnt-gold/50 to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
