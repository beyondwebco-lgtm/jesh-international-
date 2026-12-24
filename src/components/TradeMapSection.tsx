'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { geoMercator, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlas from 'world-atlas/countries-110m.json';
import { ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { Reveal, SplitHeading } from './Reveal';

const MAP_WIDTH = 920;
const MAP_HEIGHT = 480;

// ISO numeric codes in world-atlas countries-110m.json
const INDIA_ID = '356';
const PLANNED_IDS = new Set(['784', '634', '414', '458']); // UAE, Qatar, Kuwait, Malaysia

interface SelectedMarket {
  name: string;
  status: 'active' | 'planned';
  role: string;
  description: string;
}

export function TradeMapSection({ standalone = false }: { standalone?: boolean }) {
  const [selected, setSelected] = useState<SelectedMarket>({
    name: 'Karnataka — Tumkur (Origin)',
    status: 'active',
    role: 'Headquarters & Active Domestic Base',
    description:
      'JESH INTERNATIONAL operates from Tumkur, Karnataka, currently supplying Karnataka, Andhra Pradesh, and Rajasthan, with planned expansion toward the Gulf and Southeast Asia.',
  });

  const { landPaths, projection, originXY, domesticPoints, plannedPoints } = useMemo(() => {
    const topo = worldAtlas as unknown as Topology<{ countries: GeometryCollection }>;
    const countries = feature(topo, topo.objects.countries);

    const proj = geoMercator()
      .center([71, 18])
      .scale(720)
      .translate([MAP_WIDTH / 2, MAP_HEIGHT / 2 + 12]);

    const pathGen = geoPath(proj);

    const paths = countries.features
      .map((f) => ({
        id: String(f.id ?? ''),
        d: pathGen(f) ?? '',
      }))
      .filter((p) => p.d.length > 0);

    const origin = proj(SITE_CONFIG.originCoordinates) ?? [470, 290];

    const domestic = SITE_CONFIG.domesticMarkets.map((m) => ({
      ...m,
      xy: proj(m.coordinates) ?? origin,
    }));

    const planned = SITE_CONFIG.plannedInternationalMarkets.map((m) => ({
      ...m,
      xy: proj(m.coordinates) ?? origin,
    }));

    return {
      landPaths: paths,
      projection: proj,
      originXY: origin,
      domesticPoints: domestic,
      plannedPoints: planned,
    };
  }, []);

  void projection;

  const makeCurve = (from: [number, number], to: [number, number]) => {
    const midX = (from[0] + to[0]) / 2;
    const distance = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const midY = (from[1] + to[1]) / 2 - Math.min(82, distance * 0.28);
    return `M ${from[0]} ${from[1]} Q ${midX} ${midY} ${to[0]} ${to[1]}`;
  };

  return (
    <section
      id="global-trade"
      className={`relative overflow-hidden bg-espresso-deep ${
        standalone ? 'pt-12 pb-24 sm:pb-32' : 'py-24 sm:py-32 border-t border-gold/15'
      } text-ivory grain-overlay`}
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end mb-14">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-gold-light mb-4">
                <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
                Domestic Supply &amp; Planned International Expansion
              </p>
            </Reveal>
            <SplitHeading
              text="Rooted in India. Inspired by the World."
              as={standalone ? 'h1' : 'h2'}
              className="font-serif text-[clamp(2.4rem,4.6vw,4.1rem)] leading-[1.06] text-ivory"
            />
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.14}>
              <p className="text-sm sm:text-base leading-relaxed text-ivory-muted/90">
                Today, JESH INTERNATIONAL supplies authentic Indian spices, teas, and agricultural
                products across Karnataka, Andhra Pradesh, and Rajasthan. Our long-term roadmap
                includes <span className="text-gold-light font-medium">planned international expansion</span>{' '}
                into the Gulf and Southeast Asia — these countries are future target markets, not
                existing export destinations.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Interactive Map Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-8 relative overflow-hidden border border-gold/25 bg-[#120B07]">
            {/* Legend overlay */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gold/15 bg-espresso-deep/85 px-5 py-3 text-[11px] uppercase tracking-[0.18em]">
              <div className="flex flex-wrap items-center gap-5">
                <span className="inline-flex items-center gap-2 text-ivory-muted">
                  <span className="h-2.5 w-2.5 rounded-full bg-forest-light border border-ivory/80" />
                  Current Domestic Markets
                </span>
                <span className="inline-flex items-center gap-2 text-gold-light">
                  <span className="h-2.5 w-2.5 rounded-full border border-gold bg-gold/30" />
                  Planned International Expansion
                </span>
              </div>
              <span className="text-ivory-subtle hidden sm:inline">Select a marker to view details</span>
            </div>

            <div className="relative w-full overflow-hidden">
              <svg
                viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
                className="w-full h-auto block"
                role="img"
                aria-label="Interactive trade map showing India domestic supply markets and planned international expansion routes to UAE, Qatar, Kuwait, and Malaysia"
              >
                <defs>
                  <radialGradient id="oceanGlow" cx="55%" cy="55%" r="60%">
                    <stop offset="0%" stopColor="rgba(35,60,42,0.34)" />
                    <stop offset="100%" stopColor="rgba(18,11,7,0)" />
                  </radialGradient>
                </defs>

                <rect width={MAP_WIDTH} height={MAP_HEIGHT} fill="url(#oceanGlow)" />

                {/* Subtle graticule lines */}
                {[120, 240, 360].map((y) => (
                  <line
                    key={`h-${y}`}
                    x1={0}
                    x2={MAP_WIDTH}
                    y1={y}
                    y2={y}
                    stroke="rgba(201,164,92,0.06)"
                    strokeDasharray="2 6"
                  />
                ))}
                {[184, 368, 552, 736].map((x) => (
                  <line
                    key={`v-${x}`}
                    x1={x}
                    x2={x}
                    y1={0}
                    y2={MAP_HEIGHT}
                    stroke="rgba(201,164,92,0.06)"
                    strokeDasharray="2 6"
                  />
                ))}

                {/* World Landmasses */}
                <g>
                  {landPaths.map((land) => {
                    const isIndia = land.id === INDIA_ID;
                    const isPlanned = PLANNED_IDS.has(land.id);
                    return (
                      <path
                        key={land.id}
                        d={land.d}
                        fill={
                          isIndia
                            ? 'rgba(35,60,42,0.95)'
                            : isPlanned
                              ? 'rgba(201,164,92,0.28)'
                              : 'rgba(54,37,26,0.72)'
                        }
                        stroke={
                          isIndia
                            ? 'rgba(201,164,92,0.85)'
                            : isPlanned
                              ? 'rgba(201,164,92,0.65)'
                              : 'rgba(201,164,92,0.16)'
                        }
                        strokeWidth={isIndia ? 1.3 : isPlanned ? 1 : 0.55}
                      />
                    );
                  })}
                </g>

                {/* Animated Golden Planned Expansion Routes */}
                <g>
                  {plannedPoints.map((market, idx) => {
                    const d = makeCurve(originXY, market.xy);
                    return (
                      <g key={`route-${market.name}`}>
                        <path
                          d={d}
                          fill="none"
                          stroke="rgba(201,164,92,0.2)"
                          strokeWidth="1.2"
                          strokeDasharray="4 6"
                        />
                        <motion.path
                          d={d}
                          fill="none"
                          stroke="#C9A45C"
                          strokeWidth="1.65"
                          strokeDasharray="5 7"
                          initial={{ pathLength: 0, opacity: 0 }}
                          whileInView={{ pathLength: 1, opacity: 0.92 }}
                          viewport={{ once: true, amount: 0.25 }}
                          transition={{
                            duration: 1.8,
                            delay: 0.35 + idx * 0.22,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        />
                      </g>
                    );
                  })}
                </g>

                {/* Domestic Market Markers (Inside India) */}
                {domesticPoints.map((market) => (
                  <g
                    key={market.name}
                    className="cursor-pointer"
                    onClick={() =>
                      setSelected({
                        name: `${market.name}, India`,
                        status: 'active',
                        role: market.role,
                        description: market.description,
                      })
                    }
                    onMouseEnter={() =>
                      setSelected({
                        name: `${market.name}, India`,
                        status: 'active',
                        role: market.role,
                        description: market.description,
                      })
                    }
                  >
                    <circle
                      cx={market.xy[0]}
                      cy={market.xy[1]}
                      r="9"
                      fill="rgba(47,79,56,0.45)"
                    />
                    <circle
                      cx={market.xy[0]}
                      cy={market.xy[1]}
                      r="4.2"
                      fill="#F8F3E8"
                      stroke="#233C2A"
                      strokeWidth="1.5"
                    />
                  </g>
                ))}

                {/* Planned International Market Markers */}
                {plannedPoints.map((market) => {
                  const isActive = selected.name === market.name;
                  return (
                    <g
                      key={market.name}
                      className="cursor-pointer"
                      onClick={() =>
                        setSelected({
                          name: market.name,
                          status: 'planned',
                          role: 'Planned International Expansion',
                          description: market.description,
                        })
                      }
                      onMouseEnter={() =>
                        setSelected({
                          name: market.name,
                          status: 'planned',
                          role: 'Planned International Expansion',
                          description: market.description,
                        })
                      }
                    >
                      <motion.circle
                        cx={market.xy[0]}
                        cy={market.xy[1]}
                        r="13"
                        fill="none"
                        stroke="#C9A45C"
                        strokeWidth="1"
                        animate={{ scale: [0.8, 1.35, 0.8], opacity: [0.65, 0.12, 0.65] }}
                        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                        style={{
                          transformOrigin: `${market.xy[0]}px ${market.xy[1]}px`,
                          willChange: 'transform, opacity',
                        }}
                      />
                      <circle
                        cx={market.xy[0]}
                        cy={market.xy[1]}
                        r={isActive ? '6' : '4.8'}
                        fill="#C9A45C"
                        stroke="#140C07"
                        strokeWidth="1.5"
                      />
                      <text
                        x={market.xy[0] + (market.name === 'Malaysia' ? 12 : -10)}
                        y={market.xy[1] + (market.name === 'Qatar' ? 16 : -10)}
                        textAnchor={market.name === 'Malaysia' ? 'start' : 'end'}
                        fill="#DFC285"
                        fontSize="11"
                        fontFamily="Manrope, sans-serif"
                        letterSpacing="0.06em"
                      >
                        {market.name}
                      </text>
                    </g>
                  );
                })}

                {/* Origin Label */}
                <text
                  x={originXY[0] + 10}
                  y={originXY[1] + 22}
                  fill="#F8F3E8"
                  fontSize="11"
                  fontFamily="Manrope, sans-serif"
                  fontWeight="600"
                  letterSpacing="0.12em"
                >
                  INDIA (ORIGIN)
                </text>
              </svg>
            </div>
          </div>

          {/* Right Panel: Selected Market Detail & Market Lists */}
          <div className="lg:col-span-4 flex flex-col justify-between border border-gold/25 bg-espresso-surface/80 p-6 sm:p-8 space-y-8">
            <div className="space-y-6">
              {/* Active selection card */}
              <div className="border-b border-gold/18 pb-6">
                <span
                  className={`inline-flex items-center gap-2 border px-2.5 py-1 text-[10px] uppercase tracking-[0.22em] ${
                    selected.status === 'active'
                      ? 'border-forest-light bg-forest/45 text-ivory'
                      : 'border-gold/55 bg-gold/12 text-gold-light'
                  }`}
                >
                  {selected.status === 'active' ? (
                    <MapPin className="h-3 w-3 text-gold-light" />
                  ) : (
                    <Compass className="h-3 w-3 text-gold-light" />
                  )}
                  {selected.role}
                </span>
                <h3 className="mt-4 font-serif text-3xl text-ivory leading-tight">
                  {selected.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory-muted/88">
                  {selected.description}
                </p>
              </div>

              {/* Domestic Markets */}
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-ivory-subtle mb-3">
                  Currently Supplying (India)
                </p>
                <div className="flex flex-wrap gap-2">
                  {SITE_CONFIG.domesticMarkets.map((m) => (
                    <button
                      key={m.name}
                      type="button"
                      onClick={() =>
                        setSelected({
                          name: `${m.name}, India`,
                          status: 'active',
                          role: m.role,
                          description: m.description,
                        })
                      }
                      className="border border-forest-light/70 bg-forest/35 px-3 py-1.5 text-xs text-ivory-muted transition-colors hover:border-gold hover:text-ivory cursor-pointer"
                    >
                      {m.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Planned International Markets */}
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-gold/90 mb-3">
                  Planned International Expansion
                </p>
                <div className="flex flex-wrap gap-2">
                  {SITE_CONFIG.plannedInternationalMarkets.map((m) => (
                    <button
                      key={m.name}
                      type="button"
                      onClick={() =>
                        setSelected({
                          name: m.name,
                          status: 'planned',
                          role: 'Planned International Expansion',
                          description: m.description,
                        })
                      }
                      className="border border-gold/40 bg-gold/10 px-3 py-1.5 text-xs text-gold-light transition-colors hover:border-gold hover:bg-gold/20 cursor-pointer"
                    >
                      {m.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/contact/?intent=international#enquiry"
                className="group flex w-full items-center justify-center gap-2.5 bg-gold px-5 sm:px-6 py-4 text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-espresso-deep transition-[background-color,color] hover:bg-gold-light text-center leading-snug"
              >
                <span>Become Our International Trade Partner</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
