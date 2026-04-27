import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CERTIFICATIONS = [
  {
    name: 'Cisco Certified Network Associate (CCNA)',
    description:
      'Comprehensive networking fundamentals, routing, switching, and security',
    year: '2022',
    color: '#fb5607',
  },
  {
    name: 'Microsoft Certified Solutions Associate (MCSA)',
    description:
      'Windows Server administration, Active Directory, and infrastructure management',
    year: '2022',
    color: '#ffbe0b',
  },
  {
    name: 'Microsoft Exchange Server',
    description:
      'On-premises Exchange administration, configuration, and troubleshooting',
    year: '2023',
    color: '#ff006e',
  },
  {
    name: 'Microsoft 365 Administration',
    description:
      'Exchange Online, user management, licensing, and security policies',
    year: '2023',
    color: '#8338ec',
  },
  {
    name: 'Microsoft Azure Fundamentals',
    description: 'Cloud concepts, Azure services, and cloud infrastructure basics',
    year: '2023',
    color: '#3a86ff',
  },
];

export default function CertificationsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Vertical accent bar grows
      gsap.from(barRef.current, {
        scaleY: 0,
        duration: 1.2,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      });

      // Cards slide in from right
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.from(card, {
          x: -40,
          opacity: 0,
          duration: 0.6,
          delay: i * 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="bg-warm py-32 md:py-40"
    >
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="relative">
          {/* Vertical accent bar */}
          <div
            ref={barRef}
            className="absolute left-0 top-0 bottom-0 w-1 refraction-gradient rounded-full origin-top hidden md:block"
            style={{ marginLeft: '-2px' }}
          />

          {/* Section Header */}
          <div className="mb-16 md:pl-8">
            <span className="font-mono text-xs tracking-widest text-black/50 mb-4 block">
              [ CERTIFICATIONS ]
            </span>
            <h2
              className="font-serif leading-[1.05] tracking-[-0.03em] text-black"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}
            >
              Credentials
            </h2>
          </div>

          {/* Certification Cards */}
          <div className="space-y-4 md:pl-8">
            {CERTIFICATIONS.map((cert, i) => (
              <div
                key={cert.name}
                ref={(el) => { cardsRef.current[i] = el; }}
                className="flex items-start gap-5 p-5 rounded-xl border border-black/10 bg-white/50 backdrop-blur-sm transition-all duration-300 hover:shadow-float"
              >
                {/* Colored accent */}
                <div
                  className="w-14 h-14 rounded-xl flex-shrink-0 border-2 flex items-center justify-center"
                  style={{ borderColor: cert.color }}
                >
                  <span
                    className="font-mono text-lg font-bold"
                    style={{ color: cert.color }}
                  >
                    {cert.year.slice(-2)}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-sans font-medium text-lg text-black mb-1">
                    {cert.name}
                  </h4>
                  <p className="font-sans text-sm text-black/60">
                    {cert.description}
                  </p>
                </div>

                {/* Year */}
                <span className="font-mono text-sm text-black/40 flex-shrink-0 hidden sm:block">
                  {cert.year}
                </span>
              </div>
            ))}
          </div>

          {/* Education Block */}
          <div className="mt-16 pt-8 border-t border-black/10 md:pl-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h4 className="font-sans font-medium text-xl text-black mb-1">
                  Bachelor&apos;s in Computer Science and Information Technology
                </h4>
                <p className="font-sans text-base text-black/60">
                  6 October University, Egypt
                </p>
              </div>
              <div className="flex flex-col sm:items-end gap-2">
                <span className="font-mono text-sm text-black/50">
                  08/2018 – 07/2022
                </span>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
                  <span className="font-mono text-xs tracking-wider text-black/60">
                    MILITARY SERVICE: COMPLETED
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
