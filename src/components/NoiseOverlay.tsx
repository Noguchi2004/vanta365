'use client';

export function NoiseOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden opacity-[0.042] mix-blend-overlay"
    >
      <svg className="animate-grain h-[110%] w-[110%] -translate-x-[5%] -translate-y-[5%]">
        <filter id="vanta-film-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#vanta-film-grain)" />
      </svg>
    </div>
  );
}
