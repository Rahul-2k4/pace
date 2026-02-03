import { useState, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, Mail, Phone, MapPin, Instagram, Sparkles, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    companyName: '',
    yourName: '',
    phone: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitted(true);
    setFormData({
      companyName: '',
      yourName: '',
      phone: '',
      email: '',
      message: '',
    });
    setIsSubmitting(false);

    // Reset success message after 3 seconds
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #0D0D0D 0%, #1B3A2F 50%, #2A1F16 100%)',
      }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-burnt-gold" />
            <Send className="w-6 h-6 text-burnt-gold" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-burnt-gold" />
          </div>

          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-parchment mb-4">
            Send an <span className="text-burnt-gold">Owl</span>
          </h2>

          <p className="font-accent text-xl text-parchment/70 italic max-w-2xl mx-auto">
            Have a query or wish to sponsor? Reach out to us
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Form */}
          <div className="bg-dark-wood/50 backdrop-blur-sm border border-burnt-gold/20 rounded-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="companyName" className="font-heading text-sm text-parchment/80">
                    Company Name
                  </Label>
                  <Input
                    id="companyName"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="Your organization"
                    className="bg-ink-black/50 border-burnt-gold/30 text-parchment placeholder:text-parchment/30 focus:border-burnt-gold"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="yourName" className="font-heading text-sm text-parchment/80">
                    Your Name
                  </Label>
                  <Input
                    id="yourName"
                    name="yourName"
                    value={formData.yourName}
                    onChange={handleChange}
                    placeholder="Full name"
                    required
                    className="bg-ink-black/50 border-burnt-gold/30 text-parchment placeholder:text-parchment/30 focus:border-burnt-gold"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="phone" className="font-heading text-sm text-parchment/80">
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    required
                    className="bg-ink-black/50 border-burnt-gold/30 text-parchment placeholder:text-parchment/30 focus:border-burnt-gold"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="font-heading text-sm text-parchment/80">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="bg-ink-black/50 border-burnt-gold/30 text-parchment placeholder:text-parchment/30 focus:border-burnt-gold"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="font-heading text-sm text-parchment/80">
                  Message
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  rows={4}
                  className="bg-ink-black/50 border-burnt-gold/30 text-parchment placeholder:text-parchment/30 focus:border-burnt-gold resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting || isSubmitted}
                className="w-full btn-magical rounded-sm disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 animate-spin" />
                    Sending...
                  </span>
                ) : isSubmitted ? (
                  <span className="flex items-center gap-2">
                    <Check className="w-4 h-4" />
                    Message Sent!
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="w-4 h-4" />
                    Send Message
                  </span>
                )}
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="font-heading text-2xl text-parchment mb-6">
                Contact Information
              </h3>
              <p className="font-body text-parchment/70 leading-relaxed">
                Whether you have questions about registration, sponsorship opportunities, 
                or just want to learn more about PACE 2K26, we're here to help. 
                Reach out to us through any of the channels below.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-burnt-gold/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-burnt-gold" />
                </div>
                <div>
                  <h4 className="font-heading text-sm text-parchment/60 mb-1">Email</h4>
                  <a
                    href="mailto:pace2k2526@gmail.com"
                    className="font-body text-parchment hover:text-burnt-gold transition-colors"
                  >
                    pace2k2526@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-burnt-gold/20 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-burnt-gold" />
                </div>
                <div>
                  <h4 className="font-heading text-sm text-parchment/60 mb-1">Phone</h4>
                  <a
                    href="tel:+916376861901"
                    className="font-body text-parchment hover:text-burnt-gold transition-colors"
                  >
                    +91 63768 61901
                  </a>
                  <p className="font-accent text-sm text-parchment/50">Dheeraj Pandey</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-burnt-gold/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-burnt-gold" />
                </div>
                <div>
                  <h4 className="font-heading text-sm text-parchment/60 mb-1">Location</h4>
                  <p className="font-body text-parchment">
                    Army Institute of Technology<br />
                    Pune, Maharashtra 411015
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-burnt-gold/20 flex items-center justify-center flex-shrink-0">
                  <Instagram className="w-5 h-5 text-burnt-gold" />
                </div>
                <div>
                  <h4 className="font-heading text-sm text-parchment/60 mb-1">Instagram</h4>
                  <a
                    href="https://instagram.com/aitsportsclub"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-parchment hover:text-burnt-gold transition-colors"
                  >
                    @aitsportsclub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
