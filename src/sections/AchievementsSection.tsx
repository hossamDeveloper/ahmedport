import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 95, suffix: '%', label: 'Ticket Resolution Success Rate', sub: 'Consistently exceeded support benchmarks' },
  { value: 30, suffix: '%', label: 'Downtime Reduction', sub: 'Proactive monitoring and preventive maintenance' },
  { value: 90, suffix: '%+', label: 'Customer Satisfaction Score', sub: 'End-user focused support approach' },
];

const HIGHLIGHTS = [
  {
    title: 'Email Security Expertise',
    description:
      'Deep specialization in email infrastructure security including MX, Autodiscover, SPF, DKIM, and DMARC record configuration. Implemented anti-spam and anti-phishing policies that significantly reduced security incidents.',
  },
  {
    title: 'Hybrid Infrastructure Mastery',
    description:
      'Successfully managed hybrid deployments between on-premises Exchange and Microsoft 365, including seamless mailbox migrations and mail flow configuration with connectors and transport rules.',
  },
];

export default function AchievementsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<(HTMLDivElement | null)[]>([]);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stats counter animation
      STATS.forEach((stat, i) => {
        const el = statsRef.current[i];
        if (!el) return;

        const numEl = el.querySelector('.stat-number');
        if (!numEl) return;

        const obj = { val: 0 };
        gsap.to(obj, {
          val: stat.value,
          duration: 1.5,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            once: true,
          },
          onUpdate: () => {
            numEl.textContent = Math.round(obj.val) + stat.suffix;
          },
        });
      });

      // Highlight cards
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.from(card, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          delay: i * 0.2,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="relative py-32 md:py-40 overflow-hidden"
    >
      {/* Full refraction gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(45deg, #fb5607, #ffbe0b, #ff006e, #8338ec, #3a86ff)',
          backgroundSize: '300% 300%',
          animation: 'gradient-rotate 8s ease infinite',
        }}
      />
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16">
          <span className="font-mono text-xs tracking-widest text-white/60 mb-4 block">
            [ ACHIEVEMENTS ]
          </span>
          <h2
            className="font-serif leading-[1.05] tracking-[-0.03em] text-white"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}
          >
            Impact &amp; Results
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-16">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              ref={(el) => { statsRef.current[i] = el; }}
              className="text-center md:text-left"
            >
              <span
                className="stat-number font-serif text-white leading-none block mb-3"
                style={{ fontSize: 'clamp(3rem, 7vw, 6rem)' }}
              >
                0{stat.suffix}
              </span>
              <p className="font-sans font-medium text-white/90 text-lg mb-1">
                {stat.label}
              </p>
              <p className="font-mono text-xs text-white/60 tracking-wider">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>

        {/* Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {HIGHLIGHTS.map((highlight, i) => (
            <div
              key={highlight.title}
              ref={(el) => { cardsRef.current[i] = el; }}
              className="p-8 rounded-2xl"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <h4 className="font-sans font-medium text-xl text-white mb-4">
                {highlight.title}
              </h4>
              <p className="font-sans text-base text-white/70 leading-relaxed">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
