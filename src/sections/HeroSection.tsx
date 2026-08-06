import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ChevronDown } from "lucide-react";
import FloatingTextRings from "@/components/FloatingTextRings";
import { useLenis } from "@/components/SmoothScrollProvider";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      tl.from(nameRef.current, {
        x: -60,
        y: -40,
        opacity: 0,
        duration: 1.2,
        ease: "expo.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleScrollTo = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      if (lenis) {
        lenis.scrollTo(target as HTMLElement, { offset: -80 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] flex items-center overflow-hidden bg-warm"
    >
      <div className="max-w-[1400px] mx-auto px-6 w-full pt-20relative">
        <div className="relative z-10">
          {/* Metadata */}
          <div ref={metaRef} className="mb-8 space-y-2">
            <p className="font-mono text-xs tracking-widest text-black/60 uppercase">
              Junior System Administrator
            </p>
            <p className="font-mono text-xs tracking-widest text-black/60 uppercase">
              Maadi, Cairo, Egypt
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span
                className="w-2 h-2 rounded-full bg-gradient-orange inline-block"
                style={{ animation: "pulse-dot 2s ease-in-out infinite" }}
              />
              <span className="font-mono text-[10px] tracking-widest text-black/60">
                BE TELECOM
              </span>
            </div>
          </div>

          {/* Name */}
          <div
            ref={nameRef}
            className="mb-8"
            style={{ mixBlendMode: "multiply" }}
          >
            <h1
              className="font-serif leading-[0.9] tracking-[-0.04em] text-black"
              style={{ fontSize: "clamp(4rem, 10vw, 12rem)" }}
            >
              Ahmed
            </h1>
            <h1
              className="font-serif leading-[0.9] tracking-[-0.04em] text-black"
              style={{ fontSize: "clamp(4rem, 10vw, 12rem)" }}
            >
              Mansour
            </h1>
          </div>

          {/* Tagline */}
          <p className="font-sans text-lg md:text-xl text-black/60 max-w-lg mb-10 leading-relaxed">
            System Administrator with strong experience managing and maintaining IT infrastructure. Skilled in Windows Server, Active Directory, Exchange, virtualization, and network security.
          </p>

          {/* CTAs */}
          <div ref={ctaRef} className="flex flex-wrap gap-4">
            <button
              onClick={() => handleScrollTo("#experience")}
              className="px-8 py-3 rounded-full border border-black text-black font-medium text-base transition-all duration-300 hover:bg-black hover:text-white"
            >
              View Experience
            </button>
            <a
              href="/Ahmed_Mansour_CV.pdf"
              download
              className="refraction-gradient text-white px-8 py-3 rounded-full font-medium text-base transition-all duration-[8s] hover:shadow-card-hover hover:scale-[1.02] inline-block"
            >
              Download CV
            </a>
          </div>
        </div>
        {/* Floating Text Rings */}
        <div className="absolute right-1/4 top-1/2">
          <FloatingTextRings />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="font-mono text-[10px] tracking-widest text-black/40">
          SCROLL
        </span>
        <ChevronDown
          className="w-4 h-4 text-black/40"
          style={{ animation: "bounce-chevron 2s ease-in-out infinite" }}
        />
      </div>
    </section>
  );
}
