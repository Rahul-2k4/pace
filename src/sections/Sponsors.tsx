import { useRef, useEffect } from 'react';

const Sponsors = () => {
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  const sponsors = [
    { name: 'Udchalo', logo: 'udChalo' },
    { name: 'Yogi Motors', logo: 'YAC' },
    { name: 'Budhani Bros', logo: 'BUDHANI BROS' },
    { name: 'Campus', logo: 'Campus' },
    { name: 'Decathlon', logo: 'DECATHLON' },
    { name: 'Techno', logo: 'TECHNOSPORT' },
    { name: 'U Scholars', logo: 'U Scholars' },
    { name: 'Accops', logo: 'accops' },
    { name: 'Uncle', logo: "The Uncle's Kitchen" },
  ];

  // Auto-scroll animation
  useEffect(() => {
    const row1 = row1Ref.current;
    const row2 = row2Ref.current;
    if (!row1 || !row2) return;

    let row1Pos = 0;
    let row2Pos = 0;

    const animate = () => {
      row1Pos -= 0.5;
      row2Pos += 0.5;

      // Reset positions for seamless loop
      if (row1Pos <= -row1.scrollWidth / 2) row1Pos = 0;
      if (row2Pos >= 0) row2Pos = -row2.scrollWidth / 2;

      row1.style.transform = `translateX(${row1Pos}px)`;
      row2.style.transform = `translateX(${row2Pos}px)`;

      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <section className="relative py-16 lg:py-24 bg-black overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
            Our Past <span className="text-burnt-gold">Sponsors</span>
          </h2>
        </div>
      </div>

      {/* Marquee Container */}
      <div className="space-y-6">
        {/* Row 1 - Left to Right */}
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />
          
          <div ref={row1Ref} className="flex whitespace-nowrap">
            {[...sponsors, ...sponsors, ...sponsors, ...sponsors].map((sponsor, index) => (
              <div
                key={`row1-${index}`}
                className="flex-shrink-0 mx-8"
              >
                <div className="flex items-center justify-center h-16 px-8">
                  <span className="font-heading text-2xl sm:text-3xl lg:text-4xl text-white/40 hover:text-white/70 transition-colors whitespace-nowrap">
                    {sponsor.logo}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 - Right to Left */}
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />
          
          <div ref={row2Ref} className="flex whitespace-nowrap">
            {[...sponsors.slice().reverse(), ...sponsors.slice().reverse(), ...sponsors.slice().reverse(), ...sponsors.slice().reverse()].map((sponsor, index) => (
              <div
                key={`row2-${index}`}
                className="flex-shrink-0 mx-8"
              >
                <div className="flex items-center justify-center h-16 px-8">
                  <span className="font-heading text-2xl sm:text-3xl lg:text-4xl text-white/30 hover:text-white/60 transition-colors whitespace-nowrap">
                    {sponsor.logo}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="text-center">
          <p className="font-accent text-white/50 mb-4">
            Wish to join our alliance?
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-burnt-gold/90 hover:bg-burnt-gold rounded-lg text-black font-heading text-sm font-semibold tracking-wide transition-colors"
          >
            Become a Sponsor
          </a>
        </div>
      </div>
    </section>
  );
};

export default Sponsors;
