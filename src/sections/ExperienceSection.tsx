import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCES = [
  {
    role: 'System Administrator',
    company: 'BE TELECOM',
    duration: '01/2024 – Present',
    side: 'right' as const,
    achievements: [
      'Managed and maintained IT infrastructure including Windows Server and Linux systems',
      'Administered Microsoft Exchange Server and Microsoft 365 hybrid environments',
      'Performed mailbox migrations between on-premises and cloud platforms',
      'Reduced system downtime by 30% through proactive monitoring and troubleshooting',
      'Automated routine tasks using PowerShell and Bash scripts',
    ],
  },
  {
    role: 'IT Help Desk',
    company: 'BE TELECOM',
    duration: '01/2023 – 01/2024',
    side: 'left' as const,
    achievements: [
      'Resolved 200+ technical support tickets with 95% success rate',
      'Reduced average response time by 25–30% through improved ticket prioritization',
      'Supported 150+ end users across hardware and software issues',
      'Maintained customer satisfaction scores above 90%',
    ],
  },
  {
    role: 'Early Career Foundation',
    company: 'Various Roles',
    duration: '2018 – 2023',
    side: 'right' as const,
    achievements: [
      'Built foundational expertise in Windows Server administration and Active Directory',
      'Developed networking skills through CCNA certification and hands-on practice',
      'Gained experience in system monitoring, backup strategies, and security policies',
    ],
  },
];

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline line draws from top to bottom
      gsap.from(lineRef.current, {
        scaleY: 0,
        duration: 1,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 70%',
        },
      });

      // Cards stagger in from sides
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        const exp = EXPERIENCES[i];
        const fromX = exp.side === 'left' ? -60 : 60;
        gsap.from(card, {
          x: fromX,
          opacity: 0,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-32 md:py-40 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #1a1a2e 0%, #0a0a1a 100%)' }}
    >
      {/* Subtle gradient overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          background: 'linear-gradient(45deg, #fb5607, #ffbe0b, #ff006e, #8338ec, #3a86ff)',
          backgroundSize: '300% 300%',
          animation: 'gradient-rotate 8s ease infinite',
          mixBlendMode: 'overlay',
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6">
        {/* Section Header */}
        <div className="mb-20">
          <span className="font-mono text-xs tracking-widest text-white/50 mb-4 block">
            [ EXPERIENCE ]
          </span>
          <h2
            className="font-serif leading-[1.05] tracking-[-0.03em] text-white"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}
          >
            Career Timeline
          </h2>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Center line */}
          <div
            ref={lineRef}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/20 origin-top"
          />

          {/* Experience Cards */}
          <div className="space-y-16 md:space-y-24">
            {EXPERIENCES.map((exp, i) => (
              <div
                key={i}
                ref={(el) => { cardsRef.current[i] = el; }}
                className={`relative pl-12 md:pl-0 ${
                  exp.side === 'left'
                    ? 'md:pr-[52%] md:text-right'
                    : 'md:pl-[52%]'
                }`}
              >
                {/* Dot */}
                <div
                  className={`absolute left-4 md:left-1/2 top-2 w-3 h-3 rounded-full refraction-gradient -translate-x-1/2`}
                />

                {/* Card Content */}
                <div>
                  <h4 className="font-sans font-medium text-xl text-white mb-1">
                    {exp.role}
                  </h4>
                  <p className="gradient-text font-mono text-sm mb-2 inline-block">
                    {exp.company}
                  </p>
                  <p className="font-mono text-xs text-white/40 mb-4">
                    {exp.duration}
                  </p>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, j) => (
                      <li
                        key={j}
                        className={`font-sans text-base text-white/80 flex gap-3 ${
                          exp.side === 'left' ? 'md:flex-row-reverse md:text-right' : ''
                        }`}
                      >
                        <span className="text-gradient-orange flex-shrink-0">—</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
