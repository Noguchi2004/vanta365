'use client';

import type { ServiceVisualId } from '@/data/mockData';

interface ServiceVisualProps {
  visualId: ServiceVisualId;
}

export function ServiceVisual({ visualId }: ServiceVisualProps) {
  if (visualId === 'cinema') {
    return (
      <div className="relative h-full w-full overflow-hidden border border-white/[0.08] bg-[#07070A] p-5">
        <div className="bg-hud-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(255,59,0,0.16),transparent_58%)]" />

        {/* Viewfinder Corner Marks */}
        <div className="pointer-events-none absolute left-4 top-4 h-5 w-5 border-l-2 border-t-2 border-white/40" />
        <div className="pointer-events-none absolute right-4 top-4 h-5 w-5 border-r-2 border-t-2 border-white/40" />
        <div className="pointer-events-none absolute bottom-4 left-4 h-5 w-5 border-b-2 border-l-2 border-white/40" />
        <div className="pointer-events-none absolute bottom-4 right-4 h-5 w-5 border-b-2 border-r-2 border-white/40" />

        <div className="relative z-10 flex h-full flex-col justify-between">
          {/* Top Cinema HUD */}
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
            <div className="flex items-center gap-2 text-[#FF3B00]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF3B00] shadow-[0_0_10px_#FF3B00]" />
              <span>REC // 8K RAW</span>
            </div>
            <span className="text-[#8A8A93]">2.39:1 ANAMORPHIC • 60FPS</span>
          </div>

          {/* Center Optics SVG Schematic */}
          <div className="my-auto py-4">
            <svg viewBox="0 0 360 190" className="h-auto w-full" aria-hidden="true">
              {/* Letterbox Guides */}
              <line x1="16" y1="22" x2="344" y2="22" stroke="rgba(255,255,255,0.12)" strokeDasharray="4 4" />
              <line x1="16" y1="168" x2="344" y2="168" stroke="rgba(255,255,255,0.12)" strokeDasharray="4 4" />

              {/* Concentric Anamorphic Lens Reticle */}
              <circle cx="180" cy="95" r="64" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
              <circle cx="180" cy="95" r="46" fill="none" stroke="#FF3B00" strokeWidth="1" strokeDasharray="8 6" opacity="0.7" />
              <circle cx="180" cy="95" r="24" fill="rgba(255,59,0,0.08)" stroke="#CCFF00" strokeWidth="1" />
              <ellipse cx="180" cy="95" rx="92" ry="34" fill="none" stroke="rgba(204,255,0,0.28)" strokeWidth="1" />

              {/* Crosshair */}
              <line x1="180" y1="18" x2="180" y2="172" stroke="rgba(255,255,255,0.08)" />
              <line x1="65" y1="95" x2="295" y2="95" stroke="rgba(255,255,255,0.08)" />
              <circle cx="180" cy="95" r="3" fill="#CCFF00" />

              {/* FPV Horizon & Pitch Telemetry */}
              <path d="M 32 130 L 82 118 L 116 124" fill="none" stroke="#CCFF00" strokeWidth="1.2" opacity="0.75" />
              <path d="M 328 62 L 278 74 L 246 68" fill="none" stroke="#FF3B00" strokeWidth="1.2" opacity="0.85" />

              {/* Audio Peak Bars */}
              {[18, 30, 22, 42, 34, 48, 26, 38, 16, 28].map((h, idx) => (
                <rect
                  key={idx}
                  x={28 + idx * 8}
                  y={162 - h * 0.55}
                  width="4"
                  height={h * 0.55}
                  fill={idx > 6 ? '#FF3B00' : '#CCFF00'}
                  opacity={0.75}
                />
              ))}
            </svg>
          </div>

          {/* Bottom Cinema Metadata */}
          <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8A93]">
            <span>ISO 800 // 5600K // T1.8</span>
            <span className="text-[#F5F5F7]">TC 01:14:22:08</span>
          </div>
        </div>
      </div>
    );
  }

  if (visualId === 'media') {
    const channels = [
      { name: 'META CAPI', roas: '5.4x', pct: 92, color: '#CCFF00' },
      { name: 'YOUTUBE DR', roas: '4.8x', pct: 81, color: '#CCFF00' },
      { name: 'GOOGLE PMAX', roas: '4.3x', pct: 74, color: '#F5F5F7' },
      { name: 'TIKTOK SPARK', roas: '3.9x', pct: 66, color: '#FF3B00' },
    ];
    return (
      <div className="relative h-full w-full overflow-hidden border border-white/[0.08] bg-[#07070A] p-5">
        <div className="bg-hud-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(204,255,0,0.12),transparent_55%)]" />

        <div className="relative z-10 flex h-full flex-col justify-between gap-4">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
            <span className="text-[#CCFF00]">{'// LIVE BID TELEMETRY'}</span>
            <span className="text-[#8A8A93]">SERVER-SIDE MER</span>
          </div>

          {/* Algorithmic Scaling Curve */}
          <div className="border border-white/[0.06] bg-[#0C0C10]/90 p-3">
            <svg viewBox="0 0 320 96" className="h-24 w-full" aria-hidden="true">
              <defs>
                <linearGradient id="mediaAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#CCFF00" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#CCFF00" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[20, 48, 76].map((y) => (
                <line key={y} x1="0" y1={y} x2="320" y2={y} stroke="rgba(255,255,255,0.06)" />
              ))}
              <path
                d="M 8 84 C 55 78, 86 64, 132 54 C 180 42, 224 24, 312 10 L 312 92 L 8 92 Z"
                fill="url(#mediaAreaGrad)"
              />
              <path
                d="M 8 84 C 55 78, 86 64, 132 54 C 180 42, 224 24, 312 10"
                fill="none"
                stroke="#CCFF00"
                strokeWidth="2.2"
              />
              <circle cx="312" cy="10" r="4" fill="#CCFF00" />
              <circle cx="132" cy="54" r="3" fill="#FF3B00" />
            </svg>
          </div>

          {/* Channel Efficiency Bars */}
          <div className="space-y-2.5">
            {channels.map((ch) => (
              <div key={ch.name} className="space-y-1">
                <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                  <span className="text-[#8A8A93]">{ch.name}</span>
                  <span className="text-[#F5F5F7]">{ch.roas} ROAS</span>
                </div>
                <div className="h-1.5 w-full bg-white/[0.06]">
                  <div
                    className="h-full"
                    style={{ width: `${ch.pct}%`, backgroundColor: ch.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8A93]">
            <span>CREATIVE SPRINTS: WEEKLY</span>
            <span className="text-[#CCFF00]">SIGNAL: 99.4%</span>
          </div>
        </div>
      </div>
    );
  }

  if (visualId === 'geo') {
    const nodes = [
      { cx: 70, cy: 48, label: 'CHATGPT' },
      { cx: 290, cy: 44, label: 'PERPLEXITY' },
      { cx: 64, cy: 146, label: 'AI OVERVIEWS' },
      { cx: 292, cy: 148, label: 'CLAUDE' },
      { cx: 180, cy: 24, label: 'SCHEMA' },
    ];
    return (
      <div className="relative h-full w-full overflow-hidden border border-white/[0.08] bg-[#07070A] p-5">
        <div className="bg-hud-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_52%,rgba(204,255,0,0.14),transparent_52%)]" />

        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
            <span className="text-[#CCFF00]">{'// GEO ENTITY TOPOLOGY'}</span>
            <span className="text-[#8A8A93]">LLM RETRIEVAL INDEX</span>
          </div>

          <div className="my-auto py-3">
            <svg viewBox="0 0 360 190" className="h-auto w-full" aria-hidden="true">
              {/* Outer Radar Rings */}
              <circle cx="180" cy="96" r="76" fill="none" stroke="rgba(255,255,255,0.07)" strokeDasharray="3 5" />
              <circle cx="180" cy="96" r="48" fill="none" stroke="rgba(204,255,0,0.22)" />

              {/* Edges */}
              {nodes.map((node) => (
                <line
                  key={node.label}
                  x1="180"
                  y1="96"
                  x2={node.cx}
                  y2={node.cy}
                  stroke="rgba(204,255,0,0.35)"
                  strokeWidth="1"
                />
              ))}

              {/* Satellite AI Engine Nodes */}
              {nodes.map((node) => (
                <g key={`n-${node.label}`}>
                  <circle cx={node.cx} cy={node.cy} r="5" fill="#0C0C10" stroke="#F5F5F7" strokeWidth="1.4" />
                  <text
                    x={node.cx}
                    y={node.cy + 16}
                    textAnchor="middle"
                    fill="#8A8A93"
                    fontSize="8.5"
                    fontFamily="monospace"
                    letterSpacing="1.2"
                  >
                    {node.label}
                  </text>
                </g>
              ))}

              {/* Center Authority Core */}
              <circle cx="180" cy="96" r="22" fill="#0C0C10" stroke="#CCFF00" strokeWidth="1.8" />
              <text
                x="180"
                y="94"
                textAnchor="middle"
                fill="#CCFF00"
                fontSize="11"
                fontWeight="700"
                fontFamily="monospace"
              >
                74%
              </text>
              <text
                x="180"
                y="105"
                textAnchor="middle"
                fill="#F5F5F7"
                fontSize="6.5"
                fontFamily="monospace"
              >
                CITATION
              </text>
            </svg>
          </div>

          <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8A93]">
            <span>JSON-LD KNOWLEDGE GRAPH</span>
            <span className="text-[#CCFF00]">RANK #01</span>
          </div>
        </div>
      </div>
    );
  }

  if (visualId === 'webgl') {
    return (
      <div className="relative h-full w-full overflow-hidden border border-white/[0.08] bg-[#07070A] p-5">
        <div className="bg-hud-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(204,255,0,0.14),transparent_52%),radial-gradient(circle_at_80%_80%,rgba(255,59,0,0.12),transparent_50%)]" />

        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
            <span className="text-[#CCFF00]">{'// SHADER VIEWPORT'}</span>
            <span className="text-[#8A8A93]">GLSL // 60 FPS</span>
          </div>

          <div className="my-auto py-2">
            <svg viewBox="0 0 360 186" className="h-auto w-full" aria-hidden="true">
              {/* Isometric Parametric Mesh */}
              <polygon
                points="180,18 286,74 180,130 74,74"
                fill="rgba(204,255,0,0.06)"
                stroke="#CCFF00"
                strokeWidth="1.2"
              />
              <polygon
                points="180,44 260,86 180,128 100,86"
                fill="none"
                stroke="rgba(245,245,247,0.35)"
                strokeWidth="1"
              />
              <polygon
                points="180,70 286,126 180,174 74,126"
                fill="rgba(255,59,0,0.06)"
                stroke="#FF3B00"
                strokeWidth="1"
                strokeDasharray="4 3"
              />
              <line x1="180" y1="18" x2="180" y2="174" stroke="rgba(255,255,255,0.16)" />
              <line x1="74" y1="74" x2="74" y2="126" stroke="rgba(255,255,255,0.2)" />
              <line x1="286" y1="74" x2="286" y2="126" stroke="rgba(255,255,255,0.2)" />

              {/* Vertex Handles */}
              {[
                [180, 18],
                [286, 74],
                [74, 74],
                [180, 130],
                [180, 174],
              ].map(([x, y], idx) => (
                <rect
                  key={idx}
                  x={x - 3}
                  y={y - 3}
                  width="6"
                  height="6"
                  fill={idx === 0 ? '#CCFF00' : '#050507'}
                  stroke="#CCFF00"
                  strokeWidth="1.2"
                />
              ))}
            </svg>
          </div>

          {/* Design Token Swatch Strip */}
          <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10px] uppercase tracking-[0.16em]">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 border border-white/20 bg-[#050507]" />
              <span className="h-3 w-3 bg-[#CCFF00]" />
              <span className="h-3 w-3 bg-[#FF3B00]" />
              <span className="h-3 w-3 bg-[#F5F5F7]" />
            </div>
            <span className="text-[#8A8A93]">TOKENS // SYNE + R3F</span>
          </div>
        </div>
      </div>
    );
  }

  // martech
  const stages = [
    { step: '01', name: 'EVENT INGEST', metric: '99.4% MATCH' },
    { step: '02', name: 'CDP + WAREHOUSE', metric: 'BIGQUERY SYNC' },
    { step: '03', name: 'CRO SPLIT ENGINE', metric: '112 TESTS/YR' },
    { step: '04', name: 'NET CAC DELTA', metric: '-47% AVG' },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden border border-white/[0.08] bg-[#07070A] p-5">
      <div className="bg-hud-grid pointer-events-none absolute inset-0 opacity-45" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(255,59,0,0.14),transparent_55%)]" />

      <div className="relative z-10 flex h-full flex-col justify-between gap-4">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
          <span className="text-[#FF3B00]">{'// REVOPS PIPELINE'}</span>
          <span className="text-[#8A8A93]">CLOSED-LOOP CRO</span>
        </div>

        <div className="my-auto space-y-2.5">
          {stages.map((s, idx) => (
            <div
              key={s.step}
              className="flex items-center justify-between border border-white/[0.08] bg-[#0C0C10]/90 px-3.5 py-2.5 font-mono text-[11px]"
            >
              <div className="flex items-center gap-3">
                <span className={idx === 3 ? 'text-[#CCFF00]' : 'text-[#8A8A93]'}>{s.step}</span>
                <span className="text-[#F5F5F7]">{s.name}</span>
              </div>
              <span
                className={
                  idx === 3
                    ? 'border border-[#CCFF00]/40 bg-[#CCFF00]/10 px-2 py-0.5 text-[#CCFF00]'
                    : 'text-[#8A8A93]'
                }
              >
                {s.metric}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8A93]">
          <span>LATENCY: 14MS EDGE</span>
          <span className="text-[#CCFF00]">ATTRIBUTION: LIVE</span>
        </div>
      </div>
    </div>
  );
}
