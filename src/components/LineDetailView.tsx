import React, { useMemo } from 'react';
import {
  Accessibility,
  ArrowLeftRight,
  Bus,
  Radio,
} from 'lucide-react';
import {
  BusLine,
  DirectionIndex,
  LanguageMode,
  LiveDeparture,
  LiveVehicle,
} from '../types/transit';
import { formatNum, TRANSLATIONS } from '../i18n/translations';
import { BiText } from './BiText';

interface LineDetailViewProps {
  line: BusLine;
  directionIndex: DirectionIndex;
  onFlipDirection: () => void;
  selectedStopId: string;
  onSelectStop: (stopId: string) => void;
  vehicles: LiveVehicle[];
  departures: LiveDeparture[];
  lang: LanguageMode;
}

export const LineDetailView: React.FC<LineDetailViewProps> = ({
  line,
  directionIndex,
  onFlipDirection,
  selectedStopId,
  onSelectStop,
  vehicles,
  departures,
  lang,
}) => {

  // Ordered stops in current direction
  const orderedStops = useMemo(() => {
    const arr = line.stops.map((s, originalIdx) => ({ ...s, originalIdx }));
    return directionIndex === 0 ? arr : [...arr].reverse();
  }, [line.stops, directionIndex]);

  // Vehicles heading in current direction
  const dirVehicles = useMemo(
    () => vehicles.filter((v) => v.directionIndex === directionIndex),
    [vehicles, directionIndex]
  );

  const selectedOrderedIdx = orderedStops.findIndex((s) => s.id === selectedStopId);
  const selectedStopObj =
    orderedStops[selectedOrderedIdx] || orderedStops[0];
  const totalRouteDuration =
    line.stops[line.stops.length - 1]?.minutesFromStart || 32;

  const getDirOffset = (stopMinFromStart: number) =>
    directionIndex === 0
      ? stopMinFromStart
      : Math.max(0, totalRouteDuration - stopMinFromStart);

  const formatOffsetClock = (baseHHMM: string, deltaMin: number) => {
    const [h, m] = baseHHMM.split(':').map(Number);
    if (Number.isNaN(h) || Number.isNaN(m)) return '--:--';
    const total = ((h * 60 + m + Math.round(deltaMin)) % 1440 + 1440) % 1440;
    return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(
      total % 60
    ).padStart(2, '0')}`;
  };

  return (
    <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3.5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg font-display font-bold text-sm tabular-nums shrink-0"
            style={{ backgroundColor: line.color, color: line.textColor }}
          >
            {formatNum(line.number, lang)}
          </span>
          <div className="min-w-0">
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
              {line.directions[directionIndex]}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {formatNum(orderedStops.length, lang)}{' '}
              {lang === 'adlam' ? '𞤣𞤢𞤪𞤮𞤪𞤯𞤫' : 'arrêts'} ·{' '}
              {formatNum(dirVehicles.length, lang)}{' '}
              {lang === 'adlam' ? '𞤦𞤵𞤧 𞤫 𞤤𞤢𞥄𞤱𞤮𞤤' : 'bus en ligne'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onFlipDirection}
            className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <BiText text={TRANSLATIONS.flipDirection} lang={lang} inline />
          </button>
        </div>
      </div>

      <div className="p-4">
        {/* Next departures summary bar */}
        <div className="mb-4 pb-3 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            <BiText text={TRANSLATIONS.nextDepartures} lang={lang} inline />
          </span>
          <div className="flex flex-wrap items-center gap-3 text-xs tabular-nums">
            {departures.slice(0, 4).map((dep, idx) => (
              <span
                key={dep.id}
                className={`inline-flex items-center gap-1 font-mono ${
                  idx === 0
                    ? 'font-bold text-[#007A40] dark:text-emerald-400'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {dep.isLiveGPS && (
                  <Radio
                    className="w-3 h-3 text-[#00A859] dark:text-emerald-400 shrink-0"
                    aria-label="Temps réel IDFM"
                  />
                )}
                <span>
                  {dep.secondsUntil <= 45
                    ? lang === 'adlam'
                      ? '𞤐𞤺𞤮 𞤶𞤮𞤼𞤼𞤭𞥅'
                      : 'À quai'
                    : `${formatNum(Math.max(1, Math.round(dep.minutesUntil)), lang)} ${
                        lang === 'adlam' ? '𞤸𞤮𞤶' : 'min'
                      }`}
                </span>
                <span className="text-slate-400 dark:text-slate-500">
                  ({formatNum(dep.clockTime, lang)})
                </span>
              </span>
            ))}
          </div>
        </div>

          {/* Vertical Transit Stop Thermometer */}
          <div className="relative space-y-0">
            {orderedStops.map((stop, idx) => {
              const isSelected = stop.id === selectedStopId;
              const isLast = idx === orderedStops.length - 1;
              const isPassedRelative =
                selectedOrderedIdx !== -1 && idx < selectedOrderedIdx;

              // Check if a live bus is currently between this stop and the next one
              const busHere = dirVehicles.filter((v) => {
                if (directionIndex === 0) {
                  return Math.floor(v.stopProgress) === stop.originalIdx;
                } else {
                  return Math.ceil(v.stopProgress) === stop.originalIdx;
                }
              });

              return (
                <div key={stop.id} className="relative">
                  <button
                    type="button"
                    onClick={() => onSelectStop(stop.id)}
                    className={`w-full text-left flex items-start gap-3.5 px-2.5 py-2.5 rounded-xl transition-colors ${
                      isSelected
                        ? 'bg-[#00A859]/8 dark:bg-emerald-500/15'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    {/* Vertical Line + Stop Node */}
                    <div className="relative flex flex-col items-center pt-1 w-6 shrink-0 self-stretch">
                      <span
                        className={`relative z-10 w-3.5 h-3.5 rounded-full border-2 transition-transform ${
                          isSelected
                            ? 'bg-[#00A859] border-[#064E3B] dark:border-emerald-300 scale-110'
                            : idx === 0 || isLast
                            ? 'bg-white dark:bg-slate-900 border-slate-900 dark:border-slate-200'
                            : 'bg-white dark:bg-slate-900'
                        }`}
                        style={
                          !isSelected && idx !== 0 && !isLast
                            ? { borderColor: line.color }
                            : undefined
                        }
                      />
                      {!isLast && (
                        <span
                          className={`w-1 flex-1 my-0.5 rounded-full ${
                            isPassedRelative ? 'bg-slate-300 dark:bg-slate-700' : ''
                          }`}
                          style={
                            !isPassedRelative ? { backgroundColor: line.color } : undefined
                          }
                        />
                      )}
                    </div>

                    {/* Stop info */}
                    <div className="flex-1 min-w-0 pb-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-sm font-semibold truncate ${
                            isSelected
                              ? 'text-[#007A40] dark:text-emerald-400'
                              : 'text-slate-900 dark:text-slate-100'
                          }`}
                        >
                          {stop.name}
                        </span>
                        <span className="text-xs font-mono tabular-nums shrink-0 flex items-center gap-2">
                          {departures[0] && selectedStopObj && (
                            <span
                              className={
                                isSelected
                                  ? 'font-bold text-[#007A40] dark:text-emerald-400'
                                  : isPassedRelative
                                  ? 'text-slate-400 dark:text-slate-600'
                                  : 'font-semibold text-slate-700 dark:text-slate-300'
                              }
                            >
                              {formatNum(
                                formatOffsetClock(
                                  departures[0].clockTime,
                                  getDirOffset(stop.minutesFromStart) -
                                    getDirOffset(selectedStopObj.minutesFromStart)
                                ),
                                lang
                              )}
                            </span>
                          )}
                          <span className="text-slate-400 dark:text-slate-500">
                            +{formatNum(getDirOffset(stop.minutesFromStart), lang)}
                            {lang === 'adlam' ? '𞤸' : 'm'}
                          </span>
                        </span>
                      </div>

                      {/* Metadata row (unboxed, clean separators) */}
                      <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                        <span>{stop.city}</span>
                        {stop.landmark && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{stop.landmark}</span>
                          </>
                        )}
                        {!stop.accessibleUFR && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400 font-medium">
                              <Accessibility className="w-3 h-3" />
                              Non UFR
                            </span>
                          </>
                        )}
                      </div>

                      {/* Official connections (M9, M11, M5, T1, Bus) */}
                      {stop.connections && stop.connections.length > 0 && (
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                          {stop.connections.map((conn) => (
                            <span
                              key={`${stop.id}-${conn.code}`}
                              className="inline-flex items-center justify-center px-1.5 py-0.5 rounded text-[11px] font-bold leading-none tabular-nums"
                              style={{
                                backgroundColor: conn.color,
                                color: conn.textColor || '#FFFFFF',
                              }}
                            >
                              {formatNum(conn.code, lang)}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </button>

                  {/* Live Bus position along the route */}
                  {busHere.length > 0 && !isLast && (
                    <div className="ml-11 my-1 px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs inline-flex items-center gap-2 tabular-nums">
                      <Bus className="w-3.5 h-3.5 text-[#34D399]" />
                      <span className="font-semibold">
                        {lang === 'adlam' ? '𞤄𞤵𞤧' : 'Bus'} {formatNum(busHere[0].id, lang)}
                      </span>
                      <span aria-hidden="true" className="opacity-40">·</span>
                      <span className="text-emerald-300">
                        {lang === 'adlam' ? '𞤁𞤢𞤪𞤮𞤪𞤣𞤫 𞤪𞤫𞤬𞤭𞤲𞤣𞤫' : 'Prochain arrêt'} ~
                        {formatNum(busHere[0].etaNextStopMin, lang)}{' '}
                        {lang === 'adlam' ? '𞤸𞤮𞤶' : 'min'}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
    </section>
  );
};
