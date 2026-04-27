import { useIsMobile } from '@/hooks/useMediaQuery';

const RINGS = [
  {
    text: 'WINDOWS SERVER \u00B7 EXCHANGE \u00B7 ACTIVE DIRECTORY \u00B7 M365 \u00B7 POWERSHELL \u00B7 AUTOMATION \u00B7 SECURITY \u00B7 ',
    fontSize: 14,
    fontFamily: '"Instrument Serif", Georgia, serif',
    opacity: 0.6,
    animation: 'float-ring-1 20s linear infinite',
    size: 180,
  },
  {
    text: 'POWERSHELL \u00B7 AUTOMATION \u00B7 SECURITY \u00B7 NETWORKING \u00B7 DNS \u00B7 DHCP \u00B7 INFRASTRUCTURE \u00B7 ',
    fontSize: 12,
    fontFamily: 'Georgia, serif',
    opacity: 0.4,
    animation: 'float-ring-2 25s linear infinite',
    size: 220,
  },
  {
    text: 'SYSTEM ADMINISTRATOR \u00B7 INFRASTRUCTURE \u00B7 CLOUD \u00B7 AZURE \u00B7 BACKUP \u00B7 RECOVERY \u00B7 ',
    fontSize: 16,
    fontFamily: '"Times New Roman", Times, serif',
    opacity: 0.25,
    animation: 'float-ring-3 30s linear infinite',
    size: 260,
  },
];

export default function FloatingTextRings() {
  const isMobile = useIsMobile();

  return (
    <div
      className="pointer-events-none"
      style={{
        position: isMobile ? 'absolute' : 'absolute',
        top: isMobile ? 'auto' : '50%',
        left: isMobile ? 'auto' : '55%',
        right: isMobile ? '-10%' : 'auto',
        bottom: isMobile ? '-5%' : 'auto',
        transform: isMobile ? 'none' : 'translate(-50%, -50%)',
        width: isMobile ? 'min(70vw, 50vh)' : 'min(45vw, 45vh)',
        height: isMobile ? 'min(70vw, 50vh)' : 'min(45vw, 45vh)',
        opacity: isMobile ? 0.3 : 1,
      }}
    >
      {RINGS.map((ring, i) => (
        <svg
          key={i}
          viewBox={`0 0 ${ring.size * 2} ${ring.size * 2}`}
          className="absolute inset-0 w-full h-full"
          style={{ animation: ring.animation }}
        >
          <defs>
            <path
              id={`orbit-path-${i}`}
              d={`M ${ring.size * 2 - ring.size * 0.05} ${ring.size}
                 A ${ring.size * 0.9} ${ring.size * 0.9} 0 1 1 ${ring.size * 2 - ring.size * 0.05} ${ring.size - 0.1}`}
            />
          </defs>
          <text
            fill="#000"
            fillOpacity={ring.opacity}
            style={{
              fontFamily: ring.fontFamily,
              fontSize: ring.fontSize,
            }}
          >
            <textPath href={`#orbit-path-${i}`} startOffset="0%">
              {ring.text}
            </textPath>
          </text>
        </svg>
      ))}
    </div>
  );
}
