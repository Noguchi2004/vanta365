'use client';

import type { CaseVisualId } from '@/data/mockData';

interface CaseVisualProps {
  visualId: CaseVisualId;
  compact?: boolean;
}

export function CaseVisual({ visualId, compact = false }: CaseVisualProps) {
  if (visualId === 'aero') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#08080C]">
        <div className="bg-hud-grid absolute inset-0 opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_30%,rgba(255,59,0,0.28),transparent_55%),radial-gradient(circle_at_18%_82%,rgba(204,255,0,0.16),transparent_52%)]" />
        <svg viewBox="0 0 420 240" className="relative z-10 h-full w-full" aria-hidden="true">
          {/* Wind Tunnel Aerodynamic Streamlines */}
          {[36, 62, 88, 114, 140, 166, 192].map((y, idx) => (
            <path
              key={y}
              d={`M -10 ${y} C 95 ${y}, 145 ${y - (idx < 4 ? 26 - idx * 4 : -10)}, 240 ${y - (idx < 4 ? 12 : -4)} S 355 ${y}, 435 ${y}`}
              fill="none"
              stroke={idx === 2 ? '#CCFF00' : idx === 4 ? '#FF3B00' : 'rgba(245,245,247,0.18)'}
              strokeWidth={idx === 2 || idx === 4 ? '1.8' : '0.9'}
            />
          ))}
          {/* Hyper-GT Sculpted Silhouette Vector */}
          <path
            d="M 78 156 L 122 118 C 165 92, 232 88, 286 112 L 348 134 L 354 156 Z"
            fill="rgba(12,12,16,0.88)"
            stroke="#F5F5F7"
            strokeWidth="1.4"
          />
          <circle cx="142" cy="156" r="22" fill="#050507" stroke="#CCFF00" strokeWidth="1.6" />
          <circle cx="298" cy="156" r="22" fill="#050507" stroke="#CCFF00" strokeWidth="1.6" />
          <circle cx="142" cy="156" r="8" fill="none" stroke="#FF3B00" strokeWidth="1.2" />
          <circle cx="298" cy="156" r="8" fill="none" stroke="#FF3B00" strokeWidth="1.2" />
          {!compact && (
            <text
              x="24"
              y="218"
              fill="#8A8A93"
              fontFamily="monospace"
              fontSize="10"
              letterSpacing="2"
            >
              AERO // DRAG COEFF 0.19 Cd // WEBGL CONFIG
            </text>
          )}
        </svg>
      </div>
    );
  }

  if (visualId === 'kronos') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#08080C]">
        <div className="bg-hud-grid absolute inset-0 opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_28%,rgba(204,255,0,0.22),transparent_56%),radial-gradient(circle_at_85%_80%,rgba(245,245,247,0.08),transparent_50%)]" />
        <svg viewBox="0 0 420 240" className="relative z-10 h-full w-full" aria-hidden="true">
          {/* Institutional Ledger Isometric Monoliths */}
          {[0, 1, 2, 3, 4].map((i) => {
            const h = 42 + i * 24;
            const x = 68 + i * 62;
            const y = 192 - h;
            return (
              <g key={i}>
                <rect
                  x={x}
                  y={y}
                  width="36"
                  height={h}
                  fill={i === 4 ? 'rgba(204,255,0,0.16)' : 'rgba(255,255,255,0.04)'}
                  stroke={i === 4 ? '#CCFF00' : 'rgba(255,255,255,0.16)'}
                  strokeWidth="1.2"
                />
                <line
                  x1={x}
                  y1={y}
                  x2={x + 36}
                  y2={y}
                  stroke={i === 4 ? '#CCFF00' : '#F5F5F7'}
                  strokeWidth="2"
                />
              </g>
            );
          })}
          {/* Compounding AI Citation Trajectory */}
          <path
            d="M 54 176 L 130 144 L 194 128 L 256 90 L 336 42"
            fill="none"
            stroke="#CCFF00"
            strokeWidth="2.2"
          />
          <circle cx="336" cy="42" r="5" fill="#CCFF00" />
          <circle cx="194" cy="128" r="3.5" fill="#FF3B00" />
          {!compact && (
            <text
              x="24"
              y="220"
              fill="#8A8A93"
              fontFamily="monospace"
              fontSize="10"
              letterSpacing="2"
            >
              KRONOS // TREASURY GEO GRAPH // 74% AI SHARE
            </text>
          )}
        </svg>
      </div>
    );
  }

  if (visualId === 'nebula') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#08080C]">
        <div className="bg-hud-grid absolute inset-0 opacity-40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(204,255,0,0.18),transparent_55%),radial-gradient(circle_at_80%_20%,rgba(255,59,0,0.2),transparent_48%)]" />
        <svg viewBox="0 0 420 240" className="relative z-10 h-full w-full" aria-hidden="true">
          {/* Procedural Textile Topography Contours */}
          {[28, 46, 64, 82, 100, 118].map((r, idx) => (
            <ellipse
              key={r}
              cx="210"
              cy="120"
              rx={r * 1.55}
              ry={r * 0.72}
              transform={`rotate(${-14 + idx * 4} 210 120)`}
              fill="none"
              stroke={idx === 1 ? '#CCFF00' : idx === 3 ? '#FF3B00' : 'rgba(245,245,247,0.18)'}
              strokeWidth={idx === 1 ? '1.6' : '1'}
            />
          ))}
          {/* Center Spatial Reticle */}
          <rect
            x="170"
            y="84"
            width="80"
            height="72"
            fill="rgba(5,5,7,0.72)"
            stroke="#CCFF00"
            strokeWidth="1.2"
          />
          <text
            x="210"
            y="116"
            textAnchor="middle"
            fill="#CCFF00"
            fontFamily="monospace"
            fontSize="16"
            fontWeight="700"
          >
            4.2x
          </text>
          <text
            x="210"
            y="133"
            textAnchor="middle"
            fill="#F5F5F7"
            fontFamily="monospace"
            fontSize="8"
            letterSpacing="1.6"
          >
            CVR LIFT
          </text>
          {!compact && (
            <text
              x="24"
              y="220"
              fill="#8A8A93"
              fontFamily="monospace"
              fontSize="10"
              letterSpacing="2"
            >
              NEBULA // GLSL FABRIC SHADER // D2C FLAGSHIP
            </text>
          )}
        </svg>
      </div>
    );
  }

  // apex
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#08080C]">
      <div className="bg-hud-grid absolute inset-0 opacity-50" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(204,255,0,0.18),transparent_56%),radial-gradient(circle_at_25%_30%,rgba(255,59,0,0.15),transparent_50%)]" />
      <svg viewBox="0 0 420 240" className="relative z-10 h-full w-full" aria-hidden="true">
        {/* Autonomous Corridor Network */}
        <path
          d="M 48 156 Q 138 68, 224 114 T 376 62"
          fill="none"
          stroke="#CCFF00"
          strokeWidth="2"
        />
        <path
          d="M 48 156 Q 158 182, 248 148 T 376 168"
          fill="none"
          stroke="#FF3B00"
          strokeWidth="1.3"
          strokeDasharray="5 4"
        />
        <line x1="138" y1="100" x2="248" y2="148" stroke="rgba(255,255,255,0.2)" />
        {[
          { x: 48, y: 156, tag: 'LAX' },
          { x: 138, y: 100, tag: 'AUS' },
          { x: 224, y: 114, tag: 'ORD' },
          { x: 376, y: 62, tag: 'NYC' },
          { x: 376, y: 168, tag: 'LDN' },
        ].map((hub) => (
          <g key={hub.tag}>
            <circle cx={hub.x} cy={hub.y} r="5.5" fill="#050507" stroke="#CCFF00" strokeWidth="1.8" />
            <text
              x={hub.x}
              y={hub.y - 12}
              textAnchor="middle"
              fill="#F5F5F7"
              fontFamily="monospace"
              fontSize="9"
              letterSpacing="1.4"
            >
              {hub.tag}
            </text>
          </g>
        ))}
        {!compact && (
          <text
            x="24"
            y="220"
            fill="#8A8A93"
            fontFamily="monospace"
            fontSize="10"
            letterSpacing="2"
          >
            APEX // AUTONOMOUS CORRIDOR REVOPS // +290% SQL
          </text>
        )}
      </svg>
    </div>
  );
}
