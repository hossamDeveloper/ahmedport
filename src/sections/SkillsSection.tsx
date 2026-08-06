import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Server,
  HardDrive,
  Mail,
  Cloud,
  Shield,
  Router,
  Terminal,
  CloudCog,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const SKILL_CATEGORIES = [
  {
    title: 'Exchange & Email',
    icons: [Mail, Cloud],
    skills: [
      'Exchange On-Prem',
      'Microsoft 365',
      'Hybrid Deployment',
      'Mail Flow',
      'Mailbox Management',
    ],
  },
  {
    title: 'Servers & Virtualization',
    icons: [Server, HardDrive],
    skills: [
      'Windows Server 2016/2019/2022',
      'Active Directory',
      'Group Policy',
      'VMware ESXi',
      'Backup & Restore',
    ],
  },
  {
    title: 'Networking & Security',
    icons: [Shield, Router],
    skills: [
      'DNS & DHCP',
      'VLAN Configuration',
      'Cisco Switches',
      'Sophos & FortiGate',
      'Firewall Policies',
    ],
  },
  {
    title: 'Support & Automation',
    icons: [Terminal, CloudCog],
    skills: [
      'Windows 10/11 Support',
      'Microsoft Outlook',
      'PowerShell',
      'Remote Support',
      'Monitoring & Documentation',
    ],
  },
];




export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Cards stagger in
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.from(card, {
          y: 40,
          opacity: 0,
          duration: 0.6,
          delay: i * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          },
        });

        // Tags within card
        // const tags = card.querySelectorAll('');
        // gsap.from(tags, {
        //   opacity: 0,
        //   scale: 0.9,
        //   duration: 0.3,
        //   stagger: 0.05,
        //   ease: 'power2.out',
        //   scrollTrigger: {
        //     trigger: card,
        //     start: 'top 80%',
        //   },
        // });
      });

      // Special strip slides in
      if (stripRef.current) {
        gsap.from(stripRef.current, {
          x: '-100%',
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: stripRef.current,
            start: 'top 90%',
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="bg-warm py-32 md:py-40">
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16">
          <span className="font-mono text-xs tracking-widest text-black/50 mb-4 block">
            [ SKILLS ]
          </span>
          <h2
            className="font-serif leading-[1.05] tracking-[-0.03em] text-black"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}
          >
            Technical Expertise
          </h2>
        </div>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {SKILL_CATEGORIES.map((category, i) => {
            const Icon1 = category.icons[0];
            const Icon2 = category.icons[1];
            return (
              <div
                key={category.title}
                ref={(el) => { cardsRef.current[i] = el; }}
                className="border border-black/10 rounded-2xl p-6 bg-white/50 backdrop-blur-sm transition-shadow duration-300 hover:shadow-float"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex -space-x-2 ">
                    <div className="w-9 h-9 rounded-lg me-4 bg-black/5 flex items-center justify-center">
                      <Icon1 className="w-4 h-4 text-black/60" />
                    </div>
                    <div className="w-9 h-9 rounded-lg bg-black/5 flex items-center justify-center">
                      <Icon2 className="w-4 h-4 text-black/60" />
                    </div>
                  </div>
                </div>

                <h4 className="font-sans font-medium text-lg text-black mb-4">
                  {category.title}
                </h4>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="skill-tag px-3 py-1.5 rounded-full border border-black/15 text-xs font-mono tracking-wide text-black/70 transition-all duration-300 hover:refraction-gradient hover:text-white hover:border-transparent"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* DNS Records Special Strip */}
        <div
          ref={stripRef}
          className="refraction-gradient rounded-2xl px-8 py-6 text-white overflow-hidden"
        >
          <p className="font-mono text-sm tracking-wider">
            MX &middot; AUTODISCOVER &middot; SPF &middot; DKIM &middot; DMARC
          </p>
          <p className="font-sans text-base text-white/80 mt-1">
            Administration of Exchange Server, hybrid Microsoft 365 integration, and secure DNS record configuration.
          </p>
        </div>
      </div>
    </section>
  );
}
