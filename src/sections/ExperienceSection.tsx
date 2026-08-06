import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCES = [
  {
    role: 'Junior System Administrator',
    company: 'BE TELECOM',
    duration: '01/2026 – Present',
    side: 'right' as const,
    achievements: [
      'Create, modify, disable, and delete user accounts in Active Directory',
      'Manage Organizational Units (OUs), Group Policy Objects (GPOs), and domain joins',
      'Install and configure Windows Server 2016/2019/2022, DNS, DHCP, File Server, and Print Server',
      'Install and manage VMware ESXi, virtual machines, virtual networking, and storage',
      'Configure VLANs, troubleshoot DNS/DHCP, and resolve LAN/WAN connectivity issues',
      'Configure Sophos and FortiGate firewall policies, NAT, VPN, web filtering, and application control',
      'Install, configure, and support Microsoft Exchange Server with mailbox management, connectors, mail flow, and Outlook connectivity',
    ],
  },
  {
    role: 'Help Desk / IT Support',
    company: 'BE TELECOM',
    duration: '01/2023 – 01/2025',
    side: 'left' as const,
    achievements: [
      'Provide L1/L2 technical support for end users across Windows and Office applications',
      'Install, configure, and troubleshoot Windows 10/11, hardware, software, printers, scanners, and peripherals',
      'Configure Microsoft Outlook, resolve email issues, and support Microsoft 365 users',
      'Diagnose LAN/Wi-Fi connectivity problems and deliver remote support via RDP, TeamViewer, and AnyDesk',
      'Install and update software applications while creating and maintaining IT documentation',
      'Support CCTV systems and attendance (fingerprint) devices',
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
