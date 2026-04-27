import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const LANGUAGES = [
  { name: 'ARABIC', level: 'NATIVE', width: '100%' },
  { name: 'ENGLISH', level: 'INTERMEDIATE', width: '65%' },
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const progressRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left column slides in
      gsap.from(leftColRef.current, {
        x: -40,
        opacity: 0,
        duration: 0.8,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      });

      // Right column slides in
      gsap.from(rightColRef.current, {
        x: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      });

      // Progress bars animate
      progressRefs.current.forEach((bar) => {
        if (!bar) return;
        const target = bar.getAttribute('data-width') || '0%';
        gsap.to(bar, {
          width: target as string,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: bar,
            start: 'top 90%',
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" ref={sectionRef} className="bg-warm py-32 md:py-40">
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16">
          <span className="font-mono text-xs tracking-widest text-black/50 mb-4 block">
            [ CONTACT ]
          </span>
          <h2
            className="font-serif leading-[1.05] tracking-[-0.03em] text-black"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}
          >
            Let&apos;s Connect
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Left Column - Contact Info & Form */}
          <div ref={leftColRef}>
            {/* Contact Details */}
            <div className="space-y-4 mb-10">
              <div className="flex items-center gap-4">
                <Mail className="w-4 h-4 text-black/40" />
                <span className="font-mono text-sm text-black/70">
                  hh0798570@gmail.com
                </span>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="w-4 h-4 text-black/40" />
                <span className="font-mono text-sm text-black/70">
                  +20 115 055 8310
                </span>
              </div>
              <div className="flex items-center gap-4">
                <MapPin className="w-4 h-4 text-black/40" />
                <span className="font-mono text-sm text-black/70">
                  El Maadi, Cairo, Egypt
                </span>
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-5 py-3.5 rounded-xl border border-black/15 bg-white/50 font-sans text-base text-black placeholder:text-black/30 focus:outline-none focus:border-black/40 transition-colors"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-5 py-3.5 rounded-xl border border-black/15 bg-white/50 font-sans text-base text-black placeholder:text-black/30 focus:outline-none focus:border-black/40 transition-colors"
                />
              </div>
              <div>
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-5 py-3.5 rounded-xl border border-black/15 bg-white/50 font-sans text-base text-black placeholder:text-black/30 focus:outline-none focus:border-black/40 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="refraction-gradient text-white px-8 py-3.5 rounded-full font-medium text-base transition-all duration-[8s] hover:shadow-card-hover hover:scale-[1.02]"
              >
                {submitted ? 'Message Sent!' : 'Send Message'}
              </button>
            </form>
          </div>

          {/* Right Column - Languages & Decorative */}
          <div ref={rightColRef} className="relative">
            {/* Languages */}
            <div className="mb-12">
              <h4 className="font-sans font-medium text-lg text-black mb-6">
                Languages
              </h4>
              <div className="space-y-6">
                {LANGUAGES.map((lang, i) => (
                  <div key={lang.name}>
                    <div className="flex justify-between mb-2">
                      <span className="font-mono text-sm text-black/70">
                        {lang.name}
                      </span>
                      <span className="font-mono text-xs text-black/40">
                        {lang.level}
                      </span>
                    </div>
                    <div className="h-1 bg-black/10 rounded-full overflow-hidden">
                      <div
                        ref={(el) => { progressRefs.current[i] = el; }}
                        data-width={lang.width}
                        className="h-full refraction-gradient rounded-full"
                        style={{ width: 0 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Decorative element */}
            <div
              className="absolute bottom-0 right-0 w-[200px] h-[200px] rounded-full refraction-gradient opacity-30"
              style={{
                animation: 'gradient-rotate 8s ease infinite, float-ring-1 20s linear infinite',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
