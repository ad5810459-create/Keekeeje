import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpDown,
  Bell,
  Bus,
  Clock,
  Flag,
  MapPin,
  Navigation,
  Radio,
  Search,
  X,
} from 'lucide-react';
import {
  BusLine,
  BusStop,
  DayCategory,
  DirectionIndex,
  LanguageMode,
  LiveDeparture,
  SeasonPeriod,
} from '../types/transit';
import { getLiveDeparturesForStop } from '../data/line322';
import {
  fetchIdfmDepartures,
  IdfmVisitPayload,
  mergeLiveAndScheduledDepartures,
} from '../services/idfmClient';
import { formatNum, TRANSLATIONS } from '../i18n/translations';
import { BiText } from './BiText';

interface TripPlannerProps {
  lines: BusLine[];
  now: Date;
  season: SeasonPeriod;
  dayCat: DayCategory;
  useParisTime: boolean;
  lang: LanguageMode;
  onSelectTripOnMap: (
    line: BusLine,
    dir: DirectionIndex,
    originStopId: string,
    destinationStopId: string
  ) => void;
  onStartGoTrip: (
    line: BusLine,
    dir: DirectionIndex,
    originStopId: string,
    destinationStopId: string,
    departure: LiveDeparture
  ) => void;
  onOpenAlertForTrip: (
    line: BusLine,
    originStopId: string,
    dir: DirectionIndex
  ) => void;
}

interface StopCatalogItem {
  key: string;
  name: string;
  city: string;
  lineNumbers: string[];
  lineColors: { number: string; color: string; textColor: string }[];
  occurrences: { line: BusLine; stop: BusStop; index: number }[];
}

interface TripOption {
  id: string;
  type: 'direct' | 'transfer';
  totalDurationMin: number;
  stopsCount: number;
  firstLeg: {
    line: BusLine;
    directionIndex: DirectionIndex;
    originStop: BusStop;
    endStop: BusStop;
    stopsCount: number;
    durationMin: number;
    departures: LiveDeparture[];
  };
  secondLeg?: {
    line: BusLine;
    directionIndex: DirectionIndex;
    originStop: BusStop;
    endStop: BusStop;
    stopsCount: number;
    durationMin: number;
    waitMinutes: number;
    departureClock: string;
  };
  arrivalClock: string;
}

function addMinutesToClock(hhmm: string, deltaMin: number): string {
  const [h, m] = hhmm.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return '--:--';
  const total = ((h * 60 + m + Math.round(deltaMin)) % 1440 + 1440) % 1440;
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(
    total % 60
  ).padStart(2, '0')}`;
}

export const TripPlanner: React.FC<TripPlannerProps> = ({
  lines,
  now,
  season,
  dayCat,
  useParisTime,
  lang,
  onSelectTripOnMap,
  onStartGoTrip,
  onOpenAlertForTrip,
}) => {
  const [originName, setOriginName] = useState<string>('');
  const [destName, setDestName] = useState<string>('');
  const [originQuery, setOriginQuery] = useState<string>('');
  const [destQuery, setDestQuery] = useState<string>('');
  const [focusedField, setFocusedField] = useState<'origin' | 'dest' | null>(null);
  const [timeMode, setTimeMode] = useState<'now' | 'custom'>('now');
  const [customTimeStr, setCustomTimeStr] = useState<string>('08:00');
  const [expandedTripId, setExpandedTripId] = useState<string | null>(null);
  const [liveByLegKey, setLiveByLegKey] = useState<Record<string, IdfmVisitPayload[]>>({});

  const effectiveSearchDate = useMemo(() => {
    if (timeMode === 'now') return now;
    const [hh, mm] = customTimeStr.split(':').map(Number);
    if (Number.isNaN(hh) || Number.isNaN(mm)) return now;
    const d = new Date(now);
    // Construct a Date whose Europe/Paris representation or local hours match customTimeStr cleanly
    d.setHours(hh, mm, 0, 0);
    return d;
  }, [timeMode, customTimeStr, now]);

  const effectiveUseParisTime = timeMode === 'now' ? useParisTime : false;

  // Build unified catalog of unique stop names across all lines
  const stopCatalog = useMemo<StopCatalogItem[]>(() => {
    const map = new Map<string, StopCatalogItem>();
    lines.forEach((line) => {
      line.stops.forEach((stop, index) => {
        const key = stop.name.trim().toLowerCase();
        const existing = map.get(key);
        if (existing) {
          if (!existing.lineNumbers.includes(line.number)) {
            existing.lineNumbers.push(line.number);
            existing.lineColors.push({
              number: line.number,
              color: line.color,
              textColor: line.textColor,
            });
          }
          existing.occurrences.push({ line, stop, index });
        } else {
          map.set(key, {
            key,
            name: stop.name,
            city: stop.city,
            lineNumbers: [line.number],
            lineColors: [
              {
                number: line.number,
                color: line.color,
                textColor: line.textColor,
              },
            ],
            occurrences: [{ line, stop, index }],
          });
        }
      });
    });
    return Array.from(map.values());
  }, [lines]);

  const filterStops = (query: string, excludeName?: string) => {
    const q = query.trim().toLowerCase();
    return stopCatalog
      .filter((item) => {
        if (excludeName && item.name.toLowerCase() === excludeName.toLowerCase()) {
          return false;
        }
        if (!q) return true;
        return (
          item.name.toLowerCase().includes(q) ||
          item.city.toLowerCase().includes(q) ||
          item.lineNumbers.some((n) => n.toLowerCase().includes(q))
        );
      })
      .slice(0, 8);
  };

  const originSuggestions = useMemo(
    () => filterStops(originQuery, destName),
    [originQuery, destName, stopCatalog]
  );

  const destSuggestions = useMemo(
    () => filterStops(destQuery, originName),
    [destQuery, originName, stopCatalog]
  );

  // Compute direct & 1-transfer itineraries
  const tripOptions = useMemo<TripOption[]>(() => {
    if (!originName || !destName) return [];
    const origItem = stopCatalog.find(
      (s) => s.name.toLowerCase() === originName.toLowerCase()
    );
    const destItem = stopCatalog.find(
      (s) => s.name.toLowerCase() === destName.toLowerCase()
    );
    if (!origItem || !destItem || origItem.key === destItem.key) return [];

    const results: TripOption[] = [];

    // 1. Direct routes
    origItem.occurrences.forEach((origOcc) => {
      const destOcc = destItem.occurrences.find(
        (d) => d.line.id === origOcc.line.id && d.index !== origOcc.index
      );
      if (!destOcc) return;

      const dir: DirectionIndex = destOcc.index > origOcc.index ? 0 : 1;
      const stopsCount = Math.abs(destOcc.index - origOcc.index);
      const durationMin = Math.max(
        2,
        Math.abs(destOcc.stop.minutesFromStart - origOcc.stop.minutesFromStart)
      );
      const scheduledDepartures = getLiveDeparturesForStop(
        origOcc.line,
        origOcc.stop.id,
        dir,
        effectiveSearchDate,
        season,
        dayCat,
        4,
        effectiveUseParisTime
      );
      const legKey = `${origOcc.line.id}|${origOcc.stop.id}|${dir}`;
      const departures =
        timeMode === 'now'
          ? mergeLiveAndScheduledDepartures(
              liveByLegKey[legKey],
              scheduledDepartures,
              origOcc.line.id,
              origOcc.stop.id,
              dir,
              now,
              4
            )
          : scheduledDepartures;

      const nextClock = departures[0]?.clockTime || '--:--';
      results.push({
        id: `direct-${origOcc.line.id}-${dir}`,
        type: 'direct',
        totalDurationMin: durationMin,
        stopsCount,
        firstLeg: {
          line: origOcc.line,
          directionIndex: dir,
          originStop: origOcc.stop,
          endStop: destOcc.stop,
          stopsCount,
          durationMin,
          departures,
        },
        arrivalClock: addMinutesToClock(nextClock, durationMin),
      });
    });

    // 2. 1-transfer routes when user has multiple lines sharing a stop
    if (results.length === 0 && lines.length > 1) {
      origItem.occurrences.forEach((origOcc) => {
        destItem.occurrences.forEach((destOcc) => {
          if (origOcc.line.id === destOcc.line.id) return;
          // Find shared transfer stop name between origOcc.line and destOcc.line
          for (const midStop1 of origOcc.line.stops) {
            const midStop2 = destOcc.line.stops.find(
              (s) => s.name.toLowerCase() === midStop1.name.toLowerCase()
            );
            if (!midStop2) continue;
            const midIdx1 = origOcc.line.stops.findIndex((s) => s.id === midStop1.id);
            const midIdx2 = destOcc.line.stops.findIndex((s) => s.id === midStop2.id);
            if (midIdx1 === origOcc.index || midIdx2 === destOcc.index) continue;

            const dir1: DirectionIndex = midIdx1 > origOcc.index ? 0 : 1;
            const dir2: DirectionIndex = destOcc.index > midIdx2 ? 0 : 1;

            const leg1Duration = Math.max(
              2,
              Math.abs(midStop1.minutesFromStart - origOcc.stop.minutesFromStart)
            );
            const leg2Duration = Math.max(
              2,
              Math.abs(destOcc.stop.minutesFromStart - midStop2.minutesFromStart)
            );

            const scheduledDeps1 = getLiveDeparturesForStop(
              origOcc.line,
              origOcc.stop.id,
              dir1,
              effectiveSearchDate,
              season,
              dayCat,
              3,
              effectiveUseParisTime
            );
            const legKey1 = `${origOcc.line.id}|${origOcc.stop.id}|${dir1}`;
            const deps1 =
              timeMode === 'now'
                ? mergeLiveAndScheduledDepartures(
                    liveByLegKey[legKey1],
                    scheduledDeps1,
                    origOcc.line.id,
                    origOcc.stop.id,
                    dir1,
                    now,
                    3
                  )
                : scheduledDeps1;
            const firstDep = deps1[0];
            if (!firstDep) continue;

            const transferArrivalDate = new Date(
              effectiveSearchDate.getTime() + (firstDep.minutesUntil + leg1Duration + 2) * 60000
            );
            const deps2 = getLiveDeparturesForStop(
              destOcc.line,
              midStop2.id,
              dir2,
              transferArrivalDate,
              season,
              dayCat,
              1,
              effectiveUseParisTime
            );
            const secondDep = deps2[0];
            if (!secondDep) continue;

            const waitMinutes = Math.max(2, Math.round(secondDep.minutesUntil));
            const totalDurationMin = leg1Duration + waitMinutes + leg2Duration;

            results.push({
              id: `transfer-${origOcc.line.id}-${destOcc.line.id}-${midStop1.id}`,
              type: 'transfer',
              totalDurationMin,
              stopsCount:
                Math.abs(midIdx1 - origOcc.index) + Math.abs(destOcc.index - midIdx2),
              firstLeg: {
                line: origOcc.line,
                directionIndex: dir1,
                originStop: origOcc.stop,
                endStop: midStop1,
                stopsCount: Math.abs(midIdx1 - origOcc.index),
                durationMin: leg1Duration,
                departures: deps1,
              },
              secondLeg: {
                line: destOcc.line,
                directionIndex: dir2,
                originStop: midStop2,
                endStop: destOcc.stop,
                stopsCount: Math.abs(destOcc.index - midIdx2),
                durationMin: leg2Duration,
                waitMinutes,
                departureClock: secondDep.clockTime,
              },
              arrivalClock: addMinutesToClock(secondDep.clockTime, leg2Duration),
            });
            break;
          }
        });
      });
    }

    return results.sort((a, b) => a.totalDurationMin - b.totalDurationMin);
  }, [
    originName,
    destName,
    stopCatalog,
    lines.length,
    effectiveSearchDate,
    season,
    dayCat,
    effectiveUseParisTime,
    timeMode,
    liveByLegKey,
    now,
  ]);

  // Fetch live IDFM departures for searched origin leg(s) every 45s when visible in 'now' mode
  useEffect(() => {
    if (timeMode !== 'now' || !originName || !destName || tripOptions.length === 0) return;
    let cancelled = false;

    const legs = tripOptions.map((o) => o.firstLeg);
    const load = async () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') {
        return;
      }
      const updates = await Promise.all(
        legs.map(async (leg) => {
          const res = await fetchIdfmDepartures(leg.line, leg.originStop.id, leg.directionIndex);
          return {
            key: `${leg.line.id}|${leg.originStop.id}|${leg.directionIndex}`,
            res,
          };
        })
      );
      if (cancelled) return;
      setLiveByLegKey((prev) => {
        const next = { ...prev };
        for (const { key, res } of updates) {
          if (!res.configured) continue;
          if (res.errorStatus === 429 && prev[key] && prev[key].length > 0) {
            continue;
          }
          next[key] = res.departures;
        }
        return next;
      });
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        void load();
      }
    };

    void load();
    const timer = window.setInterval(() => {
      void load();
    }, 45_000);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [timeMode, originName, destName, tripOptions.length]);

  const handleSelectOrigin = (name: string) => {
    setOriginName(name);
    setOriginQuery(name);
    setFocusedField(null);
  };

  const handleSelectDest = (name: string) => {
    setDestName(name);
    setDestQuery(name);
    setFocusedField(null);
  };

  const handleSwap = () => {
    const prevOrig = originName || originQuery;
    const prevDest = destName || destQuery;
    setOriginName(prevDest);
    setOriginQuery(prevDest);
    setDestName(prevOrig);
    setDestQuery(prevOrig);
  };

  const handleClear = () => {
    setOriginName('');
    setOriginQuery('');
    setDestName('');
    setDestQuery('');
    setFocusedField(null);
  };

  return (
    <section
      aria-label="Recherche de trajet départ et destination"
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-4 space-y-3 transition-colors"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display font-bold text-sm text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Search className="w-4 h-4 text-[#00A859]" />
          <BiText text={TRANSLATIONS.whereGoing} lang={lang} inline />
        </h2>
        <div className="flex items-center gap-2">
          <div className="flex items-center p-0.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-[11px] font-semibold">
            <button
              type="button"
              onClick={() => setTimeMode('now')}
              className={`px-2 py-1 rounded-md transition-colors ${
                timeMode === 'now'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Maintenant
            </button>
            <button
              type="button"
              onClick={() => setTimeMode('custom')}
              className={`px-2 py-1 rounded-md transition-colors ${
                timeMode === 'custom'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Heure précise
            </button>
          </div>
          {timeMode === 'custom' && (
            <input
              type="time"
              value={customTimeStr}
              onChange={(e) => setCustomTimeStr(e.target.value)}
              aria-label="Heure de départ souhaitée"
              className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-semibold text-slate-900 dark:text-slate-100"
            />
          )}
          {(originName || destName || originQuery || destQuery) && (
            <button
              type="button"
              onClick={handleClear}
              className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 inline-flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" />
              <span>Effacer</span>
            </button>
          )}
        </div>
      </div>

      {/* Origin & Destination Dual Inputs + Swap Button */}
      <div className="relative flex items-center gap-2">
        <div className="flex-1 space-y-2">
          {/* Departure Input */}
          <div className="relative">
            <MapPin className="w-4 h-4 text-[#00A859] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={originQuery}
              onFocus={() => setFocusedField('origin')}
              onBlur={() => window.setTimeout(() => setFocusedField(null), 160)}
              onChange={(e) => {
                setOriginQuery(e.target.value);
                setOriginName('');
                setFocusedField('origin');
              }}
              placeholder={
                lang === 'adlam'
                  ? TRANSLATIONS.departureStop.adlam
                  : TRANSLATIONS.departureStop.fr
              }
              className="w-full min-h-[42px] pl-9 pr-8 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-[#00A859]"
            />
            {originQuery && (
              <button
                type="button"
                onClick={() => {
                  setOriginQuery('');
                  setOriginName('');
                }}
                aria-label="Effacer le départ"
                className="w-7 h-7 rounded-lg hover:bg-slate-200/70 dark:hover:bg-slate-700 flex items-center justify-center text-slate-400 absolute right-1.5 top-1/2 -translate-y-1/2"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {focusedField === 'origin' && originSuggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-1 z-30 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-lg max-h-60 overflow-y-auto transit-scroll divide-y divide-slate-100 dark:divide-slate-700">
                {originSuggestions.map((item) => (
                  <button
                    key={`orig-${item.key}`}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      handleSelectOrigin(item.name);
                    }}
                    className="w-full px-3 py-2.5 text-left hover:bg-slate-50 dark:hover:bg-slate-700/70 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {item.name}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{item.city}</div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      {item.lineColors.map((lc) => (
                        <span
                          key={lc.number}
                          className="px-1.5 py-0.5 rounded text-[11px] font-bold"
                          style={{ backgroundColor: lc.color, color: lc.textColor }}
                        >
                          {formatNum(lc.number, lang)}
                        </span>
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Destination Input */}
          <div className="relative">
            <Flag className="w-4 h-4 text-slate-700 dark:text-slate-300 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={destQuery}
              onFocus={() => setFocusedField('dest')}
              onBlur={() => window.setTimeout(() => setFocusedField(null), 160)}
              onChange={(e) => {
                setDestQuery(e.target.value);
                setDestName('');
                setFocusedField('dest');
              }}
              placeholder={
                lang === 'adlam'
                  ? TRANSLATIONS.destinationSearch.adlam
                  : TRANSLATIONS.destinationSearch.fr
              }
              className="w-full min-h-[42px] pl-9 pr-8 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-[#00A859]"
            />
            {destQuery && (
              <button
                type="button"
                onClick={() => {
                  setDestQuery('');
                  setDestName('');
                }}
                aria-label="Effacer la destination"
                className="w-7 h-7 rounded-lg hover:bg-slate-200/70 dark:hover:bg-slate-700 flex items-center justify-center text-slate-400 absolute right-1.5 top-1/2 -translate-y-1/2"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {focusedField === 'dest' && destSuggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-1 z-30 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-lg max-h-60 overflow-y-auto transit-scroll divide-y divide-slate-100 dark:divide-slate-700">
                {destSuggestions.map((item) => (
                  <button
                    key={`dest-${item.key}`}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      handleSelectDest(item.name);
                    }}
                    className="w-full px-3 py-2.5 text-left hover:bg-slate-50 dark:hover:bg-slate-700/70 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {item.name}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{item.city}</div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      {item.lineColors.map((lc) => (
                        <span
                          key={lc.number}
                          className="px-1.5 py-0.5 rounded text-[11px] font-bold"
                          style={{ backgroundColor: lc.color, color: lc.textColor }}
                        >
                          {formatNum(lc.number, lang)}
                        </span>
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleSwap}
          title="Inverser départ et destination"
          aria-label="Inverser départ et destination"
          className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 transition-colors shrink-0"
        >
          <ArrowUpDown className="w-4 h-4" />
        </button>
      </div>

      {/* Matching Trip Results */}
      {originName && destName && (
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
          {tripOptions.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400 py-2">
              Aucun itinéraire trouvé entre <strong className="text-slate-700 dark:text-slate-200">{originName}</strong> et{' '}
              <strong className="text-slate-700 dark:text-slate-200">{destName}</strong>. Vérifiez que ces deux arrêts sont reliés ou ajoutez une ligne de correspondance.
            </p>
          ) : (
            tripOptions.map((opt) => {
              const nextDep = opt.firstLeg.departures[0];
              const minsUntil = nextDep
                ? Math.max(0, Math.round(nextDep.minutesUntil))
                : null;

              return (
                <div
                  key={opt.id}
                  onClick={() =>
                    onSelectTripOnMap(
                      opt.firstLeg.line,
                      opt.firstLeg.directionIndex,
                      opt.firstLeg.originStop.id,
                      opt.firstLeg.endStop.id
                    )
                  }
                  className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700/90 hover:border-slate-900 dark:hover:border-emerald-500 bg-white dark:bg-slate-800/60 transition-colors cursor-pointer space-y-3"
                >
                  {/* Top summary bar (no collision on narrow mobile screens) */}
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <div className="font-display font-bold text-base text-slate-900 dark:text-slate-100 tabular-nums">
                      {nextDep
                        ? `${lang === 'adlam' ? '𞤁𞤭𞤤𞤤𞤵 𞤲𞤺𞤢𞤤' : 'Partez à'} ${formatNum(
                            nextDep.clockTime,
                            lang
                          )}`
                        : 'Hors service'}
                    </div>
                    <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 tabular-nums">
                      {nextDep && (
                        <>
                          {lang === 'adlam' ? '𞤔𞤮𞤼𞤼𞤢𞤤' : 'Arrivée à'}{' '}
                          <strong className="text-slate-900 dark:text-slate-100">
                            {formatNum(opt.arrivalClock, lang)}
                          </strong>
                          <span aria-hidden="true"> · </span>
                        </>
                      )}
                      <span className="text-[#007A40] dark:text-emerald-400 font-bold">
                        {formatNum(opt.totalDurationMin, lang)}{' '}
                        {lang === 'adlam' ? '𞤸𞤮𞤶' : 'min'}
                      </span>
                    </div>
                  </div>

                  {/* Transit-style horizontal countdown tiles with large bold numbers */}
                  {opt.firstLeg.departures.length > 0 && (
                    <div className="grid grid-cols-3 gap-2.5">
                      {opt.firstLeg.departures.slice(0, 3).map((d, idx) => {
                        const waitMin = Math.max(0, Math.round(d.minutesUntil));
                        const isFirst = idx === 0;
                        const isFar = waitMin > 120;
                        const isPlanned = !d.isLiveGPS;
                        return (
                          <div
                            key={d.id}
                            className={`relative rounded-2xl px-2 py-3.5 sm:py-4 flex flex-col items-center justify-center text-center min-h-[108px] sm:min-h-[118px] border ${
                              isFirst
                                ? 'border-transparent shadow-sm'
                                : 'bg-slate-100 dark:bg-slate-800/95 border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white'
                            }`}
                            style={
                              isFirst
                                ? {
                                    backgroundColor: opt.firstLeg.line.color,
                                    color: opt.firstLeg.line.textColor,
                                  }
                                : undefined
                            }
                          >
                            {timeMode === 'now' && d.isLiveGPS && (
                              <Radio
                                className="w-3.5 h-3.5 opacity-75 absolute top-2 right-2 pointer-events-none"
                                aria-label="Temps réel IDFM"
                              />
                            )}

                            {timeMode === 'now' ? (
                              isFar ? (
                                <>
                                  <div className="font-display font-black text-2xl sm:text-[28px] leading-none tracking-tight tabular-nums">
                                    {formatNum(d.clockTime, lang)}
                                  </div>
                                  <div
                                    className="mt-2 px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider leading-none"
                                    style={
                                      isFirst
                                        ? {
                                            backgroundColor: 'rgba(0,0,0,0.14)',
                                            color: opt.firstLeg.line.textColor,
                                          }
                                        : {
                                            backgroundColor: opt.firstLeg.line.color,
                                            color: opt.firstLeg.line.textColor,
                                          }
                                    }
                                  >
                                    {lang === 'adlam' ? '𞤆𞤤𞤢𞤲𞤭𞤬𞤭𞤴𞤫' : 'Planifié'}
                                  </div>
                                </>
                              ) : (
                                <>
                                  <div
                                    className={`font-display font-black leading-none tracking-tight tabular-nums ${
                                      waitMin === 0
                                        ? 'text-xl sm:text-2xl'
                                        : 'text-4xl sm:text-[44px]'
                                    }`}
                                  >
                                    {waitMin === 0
                                      ? lang === 'adlam'
                                        ? '𞤐𞤺𞤮 𞤶𞤮𞤼𞤼𞤭𞥅'
                                        : 'À quai'
                                      : formatNum(waitMin, lang)}
                                  </div>
                                  <div className="text-xs font-semibold opacity-80 leading-tight mt-1 tabular-nums">
                                    {waitMin === 0
                                      ? formatNum(d.clockTime, lang)
                                      : lang === 'adlam'
                                      ? '𞤸𞤮𞤶'
                                      : 'minutes'}
                                  </div>
                                  {isPlanned && (
                                    <div
                                      className="mt-1.5 px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider leading-none"
                                      style={
                                        isFirst
                                          ? {
                                              backgroundColor: 'rgba(0,0,0,0.14)',
                                              color: opt.firstLeg.line.textColor,
                                            }
                                          : {
                                              backgroundColor: opt.firstLeg.line.color,
                                              color: opt.firstLeg.line.textColor,
                                            }
                                      }
                                    >
                                      {lang === 'adlam' ? '𞤆𞤤𞤢𞤲𞤭𞤬𞤭𞤴𞤫' : 'Planifié'}
                                    </div>
                                  )}
                                </>
                              )
                            ) : (
                              <>
                                <div className="font-display font-black text-2xl sm:text-[28px] leading-none tracking-tight tabular-nums">
                                  {formatNum(d.clockTime, lang)}
                                </div>
                                <div className="text-[11px] font-semibold opacity-80 leading-tight mt-1.5 tabular-nums">
                                  {lang === 'adlam' ? '𞤇𞤫𞤴𞤣.' : 'Fréq.'}{' '}
                                  {formatNum(d.headwayRangeText, lang)}
                                </div>
                              </>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Line & Direction + Origin -> Destination Thermometer */}
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-700/80 p-3.5 space-y-2.5">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <Bus className="w-5 h-5 text-slate-500 dark:text-slate-400 shrink-0" />
                        <span
                          className="px-3 py-1 rounded-xl font-display font-black text-2xl sm:text-3xl leading-none tracking-tight tabular-nums shrink-0"
                          style={{
                            backgroundColor: opt.firstLeg.line.color,
                            color: opt.firstLeg.line.textColor,
                          }}
                        >
                          {formatNum(opt.firstLeg.line.number, lang)}
                        </span>
                        {opt.secondLeg && (
                          <>
                            <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                            <span
                              className="px-2.5 py-1 rounded-xl font-display font-black text-xl sm:text-2xl leading-none tracking-tight tabular-nums shrink-0"
                              style={{
                                backgroundColor: opt.secondLeg.line.color,
                                color: opt.secondLeg.line.textColor,
                              }}
                            >
                              {formatNum(opt.secondLeg.line.number, lang)}
                            </span>
                          </>
                        )}
                      </div>
                      <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 truncate">
                        → {opt.firstLeg.line.directions[opt.firstLeg.directionIndex]}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {opt.firstLeg.originStop.name}
                        </span>
                        <span className="font-mono font-bold text-slate-900 dark:text-slate-100 tabular-nums shrink-0">
                          {nextDep?.clockTime ? formatNum(nextDep.clockTime, lang) : '--:--'}
                        </span>
                      </div>

                      {opt.type === 'direct' && (
                        <div className="pl-2 border-l-2 border-slate-300 dark:border-slate-600 ml-1 py-0.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setExpandedTripId((prev) => (prev === opt.id ? null : opt.id));
                            }}
                            className="text-[11px] font-semibold text-[#007A40] dark:text-emerald-400 hover:underline"
                          >
                            {expandedTripId === opt.id
                              ? lang === 'adlam'
                                ? '𞤅𞤵𞥅𞤯𞤵 𞤣𞤢𞤪𞤮𞤪𞤯𞤫 𞤯𞤫𞥅'
                                : 'Masquer les arrêts'
                              : opt.stopsCount > 1
                              ? lang === 'adlam'
                                ? `𞤁𞤢𞤪𞤮𞤪𞤯𞤫 ${formatNum(opt.stopsCount - 1, lang)} 𞤺𞤮𞤯𞤯𞤫…`
                                : `Encore ${opt.stopsCount - 1} arrêts avant…`
                              : lang === 'adlam'
                              ? '𞤁𞤢𞤪𞤮𞤪𞤣𞤫 𞤪𞤫𞤬𞤭𞤲𞤣𞤫'
                              : 'Arrêt suivant'}
                          </button>

                          {expandedTripId === opt.id && nextDep && (
                            <div className="mt-1.5 space-y-1">
                              {(() => {
                                const lineStops = opt.firstLeg.line.stops;
                                const aIdx = lineStops.findIndex(
                                  (s) => s.id === opt.firstLeg.originStop.id
                                );
                                const bIdx = lineStops.findIndex(
                                  (s) => s.id === opt.firstLeg.endStop.id
                                );
                                if (aIdx === -1 || bIdx === -1) return null;
                                const step = aIdx < bIdx ? 1 : -1;
                                const middleStops: BusStop[] = [];
                                for (
                                  let k = aIdx + step;
                                  step > 0 ? k < bIdx : k > bIdx;
                                  k += step
                                ) {
                                  middleStops.push(lineStops[k]);
                                }
                                const origMin = opt.firstLeg.originStop.minutesFromStart;
                                return middleStops.map((st) => {
                                  const delta = Math.abs(st.minutesFromStart - origMin);
                                  const stopClock = addMinutesToClock(nextDep.clockTime, delta);
                                  return (
                                    <div
                                      key={st.id}
                                      className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-400"
                                    >
                                      <span className="truncate">{st.name}</span>
                                      <span className="font-mono tabular-nums shrink-0 pl-2">
                                        {formatNum(stopClock, lang)}
                                      </span>
                                    </div>
                                  );
                                });
                              })()}
                            </div>
                          )}
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {opt.secondLeg
                            ? opt.secondLeg.endStop.name
                            : opt.firstLeg.endStop.name}
                        </span>
                        <span className="font-mono font-bold text-slate-900 dark:text-slate-100 tabular-nums shrink-0">
                          {formatNum(opt.arrivalClock, lang)}
                        </span>
                      </div>
                    </div>

                    <div className="pt-1 flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                      <span>
                        {formatNum(opt.stopsCount, lang)}{' '}
                        {lang === 'adlam' ? '𞤣𞤢𞤪𞤮𞤪𞤯𞤫' : 'arrêts'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {opt.type === 'direct' ? (
                          <BiText text={TRANSLATIONS.directTrip} lang={lang} inline />
                        ) : (
                          <BiText text={TRANSLATIONS.transferTrip} lang={lang} inline />
                        )}
                      </span>
                      {nextDep?.isLiveGPS && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-[#007A40] dark:text-emerald-400 font-semibold">
                            <Radio className="w-3 h-3" />
                            {lang === 'adlam' ? '𞤔𞤮𞥅𞤲𞤭-𞤶𞤮𞥅𞤲𞤭' : 'Temps réel'}
                          </span>
                        </>
                      )}
                    </div>

                    {opt.secondLeg && (
                      <div className="text-xs text-slate-600 dark:text-slate-400">
                        {lang === 'adlam' ? '𞤔𞤮𞤳𞤳𞤮𞤲𞤣𞤭𞤪𞤮 𞤼𞤮' : 'Correspondance à'}{' '}
                        <strong className="text-slate-800 dark:text-slate-200">{opt.firstLeg.endStop.name}</strong> ({lang === 'adlam' ? '𞤸𞤮𞤶' : 'attente ~'}
                        {formatNum(opt.secondLeg.waitMinutes, lang)} {lang === 'adlam' ? '' : 'min '}· 𞤄𞤵𞤧{' '}
                        {formatNum(opt.secondLeg.line.number, lang)} ·{' '}
                        {formatNum(opt.secondLeg.departureClock, lang)})
                      </div>
                    )}
                  </div>

                  {/* Quick GO & Alert buttons for this searched journey */}
                  {nextDep && (
                    <div
                      className="flex items-center gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          onStartGoTrip(
                            opt.firstLeg.line,
                            opt.firstLeg.directionIndex,
                            opt.firstLeg.originStop.id,
                            opt.firstLeg.endStop.id,
                            nextDep
                          )
                        }
                        className="flex-1 min-h-[42px] px-3 py-2 rounded-xl bg-[#00A859] hover:bg-[#00924D] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        <BiText text={TRANSLATIONS.startGo} lang={lang} inline />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenAlertForTrip(
                            opt.firstLeg.line,
                            opt.firstLeg.originStop.id,
                            opt.firstLeg.directionIndex
                          )
                        }
                        className="min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                      >
                        <Bell className="w-3.5 h-3.5 text-[#00A859]" />
                        <BiText text={TRANSLATIONS.navAlerts} lang={lang} inline />
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}
    </section>
  );
};
