import React, { useMemo, useState } from 'react';
import { Bus, Crosshair, Navigation, ZoomIn, ZoomOut } from 'lucide-react';
import {
  BusLine,
  DirectionIndex,
  LanguageMode,
  LiveVehicle,
} from '../types/transit';
import { formatNum, TRANSLATIONS } from '../i18n/translations';
import { BiText } from './BiText';

interface RouteMapProps {
  line: BusLine;
  directionIndex: DirectionIndex;
  selectedStopId: string;
  destinationStopId?: string | null;
  onSelectStop: (stopId: string) => void;
  vehicles: LiveVehicle[];
  lang: LanguageMode;
  highlightedVehicleId?: string | null;
  isDark?: boolean;
}

export const RouteMap: React.FC<RouteMapProps> = ({
  line,
  directionIndex,
  selectedStopId,
  destinationStopId,
  onSelectStop,
  vehicles,
  lang,
  highlightedVehicleId,
  isDark = false,
}) => {
  const [zoom, setZoom] = useState<number>(1);
  const [filterDirOnly, setFilterDirOnly] = useState<boolean>(false);

  const polylinePoints = useMemo(
    () => line.stops.map((s) => `${s.mapX},${s.mapY}`).join(' '),
    [line.stops]
  );

  const visibleVehicles = useMemo(() => {
    if (!filterDirOnly) return vehicles;
    return vehicles.filter((v) => v.directionIndex === directionIndex);
  }, [vehicles, filterDirOnly, directionIndex]);

  const interpolateVehicleCoords = (stopProgress: number) => {
    const stops = line.stops;
    if (stops.length === 0) return { x: 50, y: 50, angle: 0 };
    const idx = Math.min(stops.length - 2, Math.max(0, Math.floor(stopProgress)));
    const frac = Math.min(1, Math.max(0, stopProgress - idx));
    const a = stops[idx];
    const b = stops[idx + 1] || a;
    const x = a.mapX + (b.mapX - a.mapX) * frac;
    const y = a.mapY + (b.mapY - a.mapY) * frac;
    const angle = (Math.atan2(b.mapY - a.mapY, b.mapX - a.mapX) * 180) / Math.PI;
    return { x, y, angle };
  };

  const isLine322 = line.id === 'ratp-322';
  const isLine105 = line.id === 'idfm-105';

  return (
    <div className="relative w-full h-full min-h-[360px] lg:min-h-[540px] bg-[#EEF2F6] dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 overflow-hidden flex flex-col transition-colors">
      {/* Top overlay toolbar */}
      <div className="relative z-10 flex items-center justify-between gap-3 px-4 py-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg font-display font-bold text-sm tracking-tight shrink-0"
            style={{ backgroundColor: line.color, color: line.textColor }}
          >
            {formatNum(line.number, lang)}
          </span>
          <div className="min-w-0">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400 truncate">
              {line.operator} {line.fareZone ? `· ${formatNum(line.fareZone, lang)}` : ''}
            </div>
            <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
              {line.directions[directionIndex]}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setFilterDirOnly((v) => !v)}
            className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 border ${
              filterDirOnly
                ? 'bg-slate-900 dark:bg-emerald-600 text-white border-slate-900 dark:border-emerald-600'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            {filterDirOnly
              ? 'Sens actif uniquement'
              : `${lang === 'adlam' ? '𞤄𞤵𞤧𞤵𞥅𞤶𞤭 𞤳𞤢𞤤𞤢' : 'Tous les bus'} (${formatNum(
                  vehicles.length,
                  lang
                )})`}
          </button>

          <div className="hidden sm:flex items-center border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 overflow-hidden">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))}
              aria-label="Dézoomer la carte"
              className="w-9 h-9 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Recentrer la carte"
              className="w-9 h-9 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 border-x border-slate-200 dark:border-slate-700 transition-colors"
            >
              <Crosshair className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
              aria-label="Zoomer la carte"
              className="w-9 h-9 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive SVG Geographic/Schematic Corridor Map */}
      <div className="relative flex-1 overflow-auto transit-scroll flex items-center justify-center p-3">
        <svg
          viewBox="0 0 108 100"
          className="w-full h-full max-h-[620px] select-none transition-transform duration-200 origin-center"
          style={{ transform: `scale(${zoom})` }}
          role="img"
          aria-label={`Carte interactive de la ligne ${line.number}`}
        >
          {/* Clean urban street grid */}
          <defs>
            <pattern id="urbanGrid" width="8" height="8" patternUnits="userSpaceOnUse">
              <path
                d="M 8 0 L 0 0 0 8"
                fill="none"
                stroke={isDark ? '#1E293B' : '#DCE3EC'}
                strokeWidth="0.22"
              />
            </pattern>
          </defs>
          <rect x="0" y="0" width="108" height="100" fill="url(#urbanGrid)" rx="3" />

          {/* Line 322 geographic landmarks: municipalities & Canal de l'Ourcq */}
          {isLine322 && (
            <g>
              {/* Soft city sector bands */}
              <rect x="4" y="57" width="40" height="39" rx="2" fill={isDark ? '#1E293B' : '#E3EBF3'} opacity="0.55" />
              <text x="6.5" y="93.5" fontSize="2.7" fontWeight="700" fill={isDark ? '#94A3B8' : '#64748B'} letterSpacing="0.06em">
                MONTREUIL
              </text>

              <rect x="40" y="33" width="25" height="27" rx="2" fill={isDark ? '#172554' : '#E6EEF0'} opacity={isDark ? '0.4' : '0.55'} />
              <text x="41.5" y="58.2" fontSize="2.5" fontWeight="700" fill={isDark ? '#94A3B8' : '#64748B'} letterSpacing="0.06em">
                ROMAINVILLE
              </text>

              <rect x="63" y="23" width="14" height="13" rx="2" fill={isDark ? '#1E293B' : '#EAECEF'} opacity="0.6" />
              <text x="64" y="34.5" fontSize="2.1" fontWeight="700" fill={isDark ? '#94A3B8' : '#64748B'} letterSpacing="0.05em">
                NOISY-LE-SEC
              </text>

              <rect x="73" y="4" width="31" height="21" rx="2" fill={isDark ? '#1E293B' : '#E3EBF3'} opacity="0.55" />
              <text x="89" y="22.8" fontSize="2.6" fontWeight="700" fill={isDark ? '#94A3B8' : '#64748B'} letterSpacing="0.06em">
                BOBIGNY
              </text>

              {/* Canal de l'Ourcq crossing near La Folie */}
              <path
                d="M 52 14 Q 68 23 85 33"
                fill="none"
                stroke={isDark ? '#1D4ED8' : '#93C5FD'}
                strokeWidth="1.9"
                strokeLinecap="round"
                opacity="0.7"
              />
              <text
                x="56"
                y="18.2"
                fontSize="2"
                fontWeight="600"
                fill={isDark ? '#60A5FA' : '#3B82F6'}
                transform="rotate(24 56 18.2)"
              >
                Canal de l’Ourcq
              </text>
            </g>
          )}

          {/* Line 105 geographic landmarks: Lilas -> Romainville -> Noisy-le-Sec -> Bondy -> Pavillons */}
          {isLine105 && (
            <g>
              <rect x="4" y="70" width="24" height="24" rx="2" fill={isDark ? '#1E293B' : '#E3EBF3'} opacity="0.55" />
              <text x="6" y="92" fontSize="2.3" fontWeight="700" fill={isDark ? '#94A3B8' : '#64748B'} letterSpacing="0.05em">
                LES LILAS
              </text>

              <rect x="28" y="61" width="19" height="19" rx="2" fill={isDark ? '#172554' : '#E6EEF0'} opacity={isDark ? '0.4' : '0.55'} />
              <text x="29.5" y="78" fontSize="2.2" fontWeight="700" fill={isDark ? '#94A3B8' : '#64748B'} letterSpacing="0.05em">
                ROMAINVILLE
              </text>

              <rect x="47" y="21" width="18" height="48" rx="2" fill={isDark ? '#1E293B' : '#EAECEF'} opacity="0.6" />
              <text x="48.5" y="67.5" fontSize="2.1" fontWeight="700" fill={isDark ? '#94A3B8' : '#64748B'} letterSpacing="0.04em">
                NOISY-LE-SEC
              </text>

              <rect x="65" y="13" width="23" height="20" rx="2" fill={isDark ? '#1E293B' : '#E3EBF3'} opacity="0.55" />
              <text x="77.5" y="31.5" fontSize="2.3" fontWeight="700" fill={isDark ? '#94A3B8' : '#64748B'} letterSpacing="0.05em">
                BONDY
              </text>

              <rect x="86" y="9" width="18" height="22" rx="2" fill={isDark ? '#172554' : '#E6EEF0'} opacity={isDark ? '0.4' : '0.55'} />
              <text x="87" y="12.5" fontSize="1.9" fontWeight="700" fill={isDark ? '#94A3B8' : '#64748B'} letterSpacing="0.04em">
                PAVILLONS
              </text>

              <path
                d="M 48 16 Q 66 20 88 26"
                fill="none"
                stroke={isDark ? '#1D4ED8' : '#93C5FD'}
                strokeWidth="1.9"
                strokeLinecap="round"
                opacity="0.7"
              />
              <text
                x="53"
                y="14.5"
                fontSize="2"
                fontWeight="600"
                fill={isDark ? '#60A5FA' : '#3B82F6'}
              >
                Canal de l’Ourcq
              </text>
            </g>
          )}

          {/* Route Halo + Main Colored Bus Line */}
          <polyline
            points={polylinePoints}
            fill="none"
            stroke={isDark ? '#0F172A' : '#FFFFFF'}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points={polylinePoints}
            fill="none"
            stroke={line.color}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Highlighted planned trip segment when destinationStopId is set */}
          {destinationStopId && (() => {
            const aIdx = line.stops.findIndex((s) => s.id === selectedStopId);
            const bIdx = line.stops.findIndex((s) => s.id === destinationStopId);
            if (aIdx === -1 || bIdx === -1 || aIdx === bIdx) return null;
            const start = Math.min(aIdx, bIdx);
            const end = Math.max(aIdx, bIdx);
            const segPoints = line.stops
              .slice(start, end + 1)
              .map((s) => `${s.mapX},${s.mapY}`)
              .join(' ');
            return (
              <polyline
                points={segPoints}
                fill="none"
                stroke="#00A859"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            );
          })()}

          {/* Stops */}
          {line.stops.map((stop, idx) => {
            const isSelected = stop.id === selectedStopId;
            const isDest = stop.id === destinationStopId;
            const isTerminal = idx === 0 || idx === line.stops.length - 1;
            const hasMetroOrTram = stop.connections?.some(
              (c) => c.type === 'metro' || c.type === 'tram'
            );

            // Alternate label placement cleanly so labels never overlap along the diagonal
            const labelLeft = idx % 2 === 0;
            const textAnchor = labelLeft ? 'end' : 'start';
            const dx = labelLeft ? -2.6 : 2.6;
            const dy = labelLeft ? -0.5 : 1.1;

            return (
              <g
                key={stop.id}
                onClick={() => onSelectStop(stop.id)}
                className="cursor-pointer group"
              >
                {/* Generous invisible hit area */}
                <circle cx={stop.mapX} cy={stop.mapY} r="3.4" fill="transparent" />

                {isSelected && (
                  <circle
                    cx={stop.mapX}
                    cy={stop.mapY}
                    r="2.9"
                    fill="#00A859"
                    opacity="0.22"
                  />
                )}

                {isDest && (
                  <circle
                    cx={stop.mapX}
                    cy={stop.mapY}
                    r="2.9"
                    fill={isDark ? '#E2E8F0' : '#0F172A'}
                    opacity="0.2"
                  />
                )}

                <circle
                  cx={stop.mapX}
                  cy={stop.mapY}
                  r={isSelected || isDest ? 1.85 : isTerminal ? 1.65 : 1.15}
                  fill={
                    isSelected
                      ? '#00A859'
                      : isDest
                      ? isDark
                        ? '#F8FAFC'
                        : '#0F172A'
                      : isDark
                      ? '#0F172A'
                      : '#FFFFFF'
                  }
                  stroke={
                    isSelected
                      ? isDark
                        ? '#34D399'
                        : '#064E3B'
                      : isDest
                      ? isDark
                        ? '#0F172A'
                        : '#FFFFFF'
                      : isTerminal
                      ? isDark
                        ? '#E2E8F0'
                        : '#0F172A'
                      : line.color
                  }
                  strokeWidth={isSelected || isDest ? 0.6 : 0.55}
                />

                {/* Stop label (always show terminals, selected, destination, interchange hubs, and spaced intermediates) */}
                {(isSelected ||
                  isDest ||
                  isTerminal ||
                  hasMetroOrTram ||
                  (line.stops.length > 22 ? idx % 3 === 0 : idx % 2 === 0) ||
                  line.stops.length <= 10) && (
                  <g transform={`translate(${stop.mapX + dx}, ${stop.mapY + dy})`}>
                    <text
                      textAnchor={textAnchor}
                      fontSize={isSelected || isDest ? '2.55' : isTerminal ? '2.4' : '2.05'}
                      fontWeight={isSelected || isDest || isTerminal ? '700' : '500'}
                      fill={
                        isSelected
                          ? isDark
                            ? '#34D399'
                            : '#007A40'
                          : isDest
                          ? isDark
                            ? '#F8FAFC'
                            : '#0F172A'
                          : isDark
                          ? '#E2E8F0'
                          : '#1E293B'
                      }
                      style={{
                        paintOrder: 'stroke',
                        stroke: isDark ? '#0F172A' : '#EEF2F6',
                        strokeWidth: '0.65px',
                        strokeLinejoin: 'round',
                      }}
                    >
                      {stop.name}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Live Moving Bus Vehicles */}
          {visibleVehicles.map((vehicle) => {
            const { x, y, angle } = interpolateVehicleCoords(vehicle.stopProgress);
            const adjustedAngle = vehicle.directionIndex === 0 ? angle : angle + 180;
            const isHighlighted = highlightedVehicleId === vehicle.id;

            return (
              <g
                key={vehicle.id}
                transform={`translate(${x}, ${y})`}
                className="transition-transform duration-700 ease-linear"
              >
                {isHighlighted && (
                  <circle cx="0" cy="0" r="4.2" fill="#00A859" opacity="0.22" />
                )}
                <circle
                  cx="0"
                  cy="0"
                  r={isHighlighted ? 2.6 : 2.15}
                  fill={
                    vehicle.directionIndex === directionIndex
                      ? '#00A859'
                      : isDark
                      ? '#334155'
                      : '#0F172A'
                  }
                  stroke={isDark ? '#0F172A' : '#FFFFFF'}
                  strokeWidth="0.6"
                />
                {/* Direction arrow inside vehicle marker */}
                <g transform={`rotate(${adjustedAngle})`}>
                  <path
                    d="M -0.75 -0.65 L 0.95 0 L -0.75 0.65 Z"
                    fill="#FFFFFF"
                  />
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom map legend bar */}
      <div className="px-4 py-2.5 bg-white/95 dark:bg-slate-900/95 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-200 tabular-nums">
            <Navigation className="w-3.5 h-3.5 text-[#00A859]" />
            <span>{formatNum(visibleVehicles.length, lang)}</span>
            <BiText text={TRANSLATIONS.busCountOnRoute} lang={lang} inline />
          </span>
          {visibleVehicles.length > 0 && (
            <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
              <Bus className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300" />
              <span>Sens opposé</span>
            </span>
          )}
        </div>

        <div className="text-slate-500 dark:text-slate-400 tabular-nums">
          {visibleVehicles.length === 0
            ? lang === 'adlam'
              ? '𞤐𞤮𞤳𞤳𞤵 𞤶𞤮𞥅𞤲𞤭-𞤶𞤮𞥅𞤲𞤭 𞤢𞤤𞤢𞥄 · 𞤚𞤢𞤪𞤼𞤭𞥅𞤦𞤵 𞤼𞤢𞤸𞤮'
              : 'Positions temps réel indisponibles · Horaires théoriques'
            : 'Cliquez sur un arrêt pour calculer l’arrivée exacte'}
        </div>
      </div>
    </div>
  );
};
