import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const KEY_FACTS = [
  { value: '4+', label: 'YEARS EXPERIENCE' },
  { value: '200+', label: 'TICKETS RESOLVED' },
  { value: '30%', label: 'DOWNTIME REDUCTION' },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const factsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left column entrance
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

      // Right column paragraphs stagger
      const paragraphs = rightColRef.current?.querySelectorAll('p');
      if (paragraphs) {
        gsap.from(paragraphs, {
          opacity: 0,
          y: 20,
          duration: 0.6,
          stagger: 0.15,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          },
        });
      }

      // Key facts
      const facts = factsRef.current?.children;
      if (facts) {
        gsap.from(facts, {
          opacity: 0,
          y: 20,
          duration: 0.5,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: factsRef.current,
            start: 'top 85%',
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-warm py-32 md:py-40"
    >
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
          {/* Left Column */}
          <div ref={leftColRef} className="md:col-span-5">
            <span className="font-mono text-xs tracking-widest text-black/50 mb-8 block">
              [ ABOUT ]
            </span>
            <h2
              className="font-serif leading-[1.05] tracking-[-0.03em] text-black"
              style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
            >
              Building reliable infrastructure that keeps organizations running
            </h2>
          </div>

          {/* Right Column */}
          <div ref={rightColRef} className="md:col-span-7 space-y-6">
            <p className="font-sans text-lg text-black/70 leading-relaxed">
              System Administrator with strong experience in managing and maintaining IT infrastructure. Skilled in administering servers including Windows Server and Linux systems, ensuring high availability and performance.
            </p>
            <p className="font-sans text-lg text-black/70 leading-relaxed">
              Proven ability to troubleshoot complex issues, enhance system security, and reduce downtime. Experienced in network services, system monitoring, user support, and hybrid Microsoft 365 environments.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="rounded-2xl border border-black/10 bg-white/70 p-4">
                <p className="font-mono text-[10px] tracking-[0.26em] text-black/50 uppercase mb-2">
                  Nationality
                </p>
                <p className="font-sans text-sm text-black">Egyptian</p>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white/70 p-4">
                <p className="font-mono text-[10px] tracking-[0.26em] text-black/50 uppercase mb-2">
                  Date of Birth
                </p>
                <p className="font-sans text-sm text-black">15/5/1999</p>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white/70 p-4">
                <p className="font-mono text-[10px] tracking-[0.26em] text-black/50 uppercase mb-2">
                  Military Service
                </p>
                <p className="font-sans text-sm text-black">Completed</p>
              </div>
            </div>

            {/* Key Facts */}
            <div
              ref={factsRef}
              className="flex flex-wrap gap-8 pt-8 border-t border-black/10"
            >
              {KEY_FACTS.map((fact) => (
                <div key={fact.label}>
                  <span className="font-serif text-3xl md:text-4xl text-black">
                    {fact.value}
                  </span>
                  <span className="font-mono text-[10px] tracking-widest text-black/50 ml-2">
                    {fact.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
