import { Zap, Instagram, Mail, ExternalLink } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Events', href: '#events' },
    { name: 'Team', href: '#team' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  const resources = [
    { name: 'Rulebook', href: '#' },
    { name: 'Brochure', href: '#' },
    { name: 'Register', href: 'https://unstop.com/college-fests/pace-2025-army-institute-of-technology-ait-pune-328040' },
  ];

  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="relative bg-ink-black border-t border-burnt-gold/20">
      {/* Magical Divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-burnt-gold/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Zap className="w-6 h-6 text-burnt-gold" />
              <span className="font-heading text-2xl font-bold text-parchment tracking-wider">
                P<span className="text-burnt-gold">A</span>CE
              </span>
            </div>
            <p className="font-body text-parchment/60 mb-6 leading-relaxed">
              The annual sports festival of Army Institute of Technology, Pune. 
              Where champions are forged and legends begin.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com/aitsportsclub"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-dark-wood flex items-center justify-center text-parchment/60 hover:text-burnt-gold hover:bg-burnt-gold/10 transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="mailto:pace2k2526@gmail.com"
                className="w-10 h-10 rounded-full bg-dark-wood flex items-center justify-center text-parchment/60 hover:text-burnt-gold hover:bg-burnt-gold/10 transition-all"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="https://linktr.ee/PACE2K25"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-dark-wood flex items-center justify-center text-parchment/60 hover:text-burnt-gold hover:bg-burnt-gold/10 transition-all"
              >
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-sm text-parchment tracking-widest uppercase mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="font-body text-parchment/60 hover:text-burnt-gold transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-heading text-sm text-parchment tracking-widest uppercase mb-6">
              Resources
            </h4>
            <ul className="space-y-3">
              {resources.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="font-body text-parchment/60 hover:text-burnt-gold transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-sm text-parchment tracking-widest uppercase mb-6">
              Contact
            </h4>
            <div className="space-y-4">
              <div>
                <p className="font-body text-parchment/60 text-sm">Email</p>
                <a
                  href="mailto:pace2k2526@gmail.com"
                  className="font-body text-parchment hover:text-burnt-gold transition-colors"
                >
                  pace2k2526@gmail.com
                </a>
              </div>
              <div>
                <p className="font-body text-parchment/60 text-sm">Phone</p>
                <a
                  href="tel:+916376861901"
                  className="font-body text-parchment hover:text-burnt-gold transition-colors"
                >
                  +91 63768 61901
                </a>
              </div>
              <div>
                <p className="font-body text-parchment/60 text-sm">Location</p>
                <p className="font-body text-parchment">
                  Army Institute of Technology<br />
                  Pune, Maharashtra
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-burnt-gold/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-mono text-sm text-parchment/40">
              &copy; {currentYear} PACE 2K26. All rights reserved.
            </p>
            <p className="font-accent text-sm text-parchment/40 italic">
              "The magic of sports awaits"
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
