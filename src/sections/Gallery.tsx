import React from 'react';
import './gallery.css';

const Gallery = () => {
  // Placeholder images with gradients for bento grid
  const row1Images = [
    { id: 1, gradient: 'from-blue-600 to-purple-600', size: 'large' },
    { id: 2, gradient: 'from-orange-500 to-red-600', size: 'medium' },
    { id: 3, gradient: 'from-green-500 to-teal-600', size: 'medium' },
    { id: 4, gradient: 'from-pink-500 to-purple-600', size: 'large' },
  ];

  const row2Images = [
    { id: 5, gradient: 'from-cyan-500 to-blue-600', size: 'medium' },
    { id: 6, gradient: 'from-yellow-500 to-orange-600', size: 'large' },
    { id: 7, gradient: 'from-indigo-500 to-purple-600', size: 'medium' },
    { id: 8, gradient: 'from-red-500 to-pink-600', size: 'medium' },
  ];

  const row3Images = [
    { id: 9, gradient: 'from-teal-500 to-green-600', size: 'xlarge' },
    { id: 10, gradient: 'from-purple-500 to-pink-600', size: 'large' },
    { id: 11, gradient: 'from-blue-500 to-cyan-600', size: 'xlarge' },
  ];

  return (
    <section id="gallery" className="relative py-20 lg:py-28 bg-black overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="font-mono text-burnt-gold text-sm tracking-widest uppercase mb-2">
            Relive The Moments
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
            Championship <span className="text-burnt-gold">Gallery</span>
          </h2>
          <p className="font-body text-white/60 text-lg max-w-xl mx-auto">
            Experience the intensity and passion of our greatest sporting events
          </p>
        </div>

        {/* Bento Gallery Grid */}
        <div className="gallery-container">
          {/* Row 1 - Scroll Left */}
          <div className="gallery-row">
            <div className="gallery-track scroll-left">
              {[...row1Images, ...row1Images].map((img, index) => (
                <div
                  key={`row1-${index}`}
                  className={`gallery-item ${img.size}`}
                >
                  <div className={`gallery-placeholder bg-gradient-to-br ${img.gradient}`}>
                    <div className="gallery-overlay" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 - Scroll Right */}
          <div className="gallery-row">
            <div className="gallery-track scroll-right">
              {[...row2Images, ...row2Images].map((img, index) => (
                <div
                  key={`row2-${index}`}
                  className={`gallery-item ${img.size}`}
                >
                  <div className={`gallery-placeholder bg-gradient-to-br ${img.gradient}`}>
                    <div className="gallery-overlay" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 3 - Scroll Left */}
          <div className="gallery-row">
            <div className="gallery-track scroll-left">
              {[...row3Images, ...row3Images].map((img, index) => (
                <div
                  key={`row3-${index}`}
                  className={`gallery-item ${img.size}`}
                >
                  <div className={`gallery-placeholder bg-gradient-to-br ${img.gradient}`}>
                    <div className="gallery-overlay" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
