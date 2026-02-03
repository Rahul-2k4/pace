import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, Trophy, Building2, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Content reveal
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Stats counter animation
      const statNumbers = statsRef.current?.querySelectorAll('.stat-number');
      statNumbers?.forEach((stat) => {
        const target = parseInt(stat.getAttribute('data-target') || '0');
        gsap.fromTo(
          stat,
          { innerText: 0 },
          {
            innerText: target,
            duration: 2,
            ease: 'power2.out',
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: stat,
              start: 'top 80%',
            },
          }
        );
      });

      // Stats cards stagger
      const statCards = statsRef.current?.querySelectorAll('.stat-card');
      if (statCards) {
        gsap.fromTo(
          statCards,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 80%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { icon: Users, number: 5000, suffix: '+', label: 'Participants' },
    { icon: Trophy, number: 10, suffix: '+', label: 'Sports Events' },
    { icon: Building2, number: 100, suffix: '+', label: 'Colleges' },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{
        backgroundImage: 'url(/parchment-bg.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-parchment/95" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div ref={contentRef}>
            {/* Section Label */}
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-dark-wood" />
              <span className="font-mono text-sm text-dark-wood/70 tracking-widest uppercase">
                The Chronicle
              </span>
            </div>

            {/* Title */}
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-dark-wood mb-8">
              About <span className="text-burnt-gold">PACE</span>
            </h2>

            {/* Description */}
            <div className="space-y-6 text-dark-wood/80 text-lg leading-relaxed">
              <p>
                Step into the magical realm of sports at PACE 2K26, the annual sports 
                festival of Army Institute of Technology, Pune. Like the great 
                Triwizard Tournament, PACE brings together the finest athletes from 
                across the nation to compete in a spectacle of skill, strength, and 
                sportsmanship.
              </p>
              <p>
                From the thundering courts of basketball to the strategic battlegrounds 
                of chess, every event at PACE is designed to test your mettle and 
                forge champions. Whether you seek the glory of victory or the thrill 
                of competition, your journey begins here.
              </p>
            </div>

            {/* Quote */}
            <div className="mt-10 p-6 border-l-2 border-burnt-gold bg-dark-wood/5">
              <Quote className="w-8 h-8 text-burnt-gold mb-3" />
              <p className="font-accent text-xl italic text-dark-wood">
                "Where champions are forged and legends begin"
              </p>
            </div>
          </div>

          {/* Stats */}
          <div ref={statsRef} className="grid gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="stat-card card-parchment p-8 rounded-lg flex items-center gap-6 hover:shadow-gold transition-shadow duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-dark-wood flex items-center justify-center flex-shrink-0">
                  <stat.icon className="w-8 h-8 text-burnt-gold" />
                </div>
                <div>
                  <div className="flex items-baseline gap-1">
                    <span
                      className="stat-number font-heading text-4xl font-bold text-dark-wood"
                      data-target={stat.number}
                    >
                      0
                    </span>
                    <span className="font-heading text-2xl font-bold text-burnt-gold">
                      {stat.suffix}
                    </span>
                  </div>
                  <p className="font-accent text-dark-wood/70 text-lg">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
