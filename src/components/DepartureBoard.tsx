import React from 'react';
import {
  ArrowLeftRight,
  Bell,
  Clock,
  Navigation,
  Radio,
  Trash2,
} from 'lucide-react';
import {
  BusLine,
  DirectionIndex,
  LanguageMode,
  LiveDeparture,
} from '../types/transit';
import { formatNum, TRANSLATIONS } from '../i18n/translations';
import { BiText } from './BiText';

interface DepartureBoardProps {
  lines: BusLine[];
  selectedLineId: string;
  onSelectLine: (lineId: string) => void;
  directionsByLine: Record<string, DirectionIndex>;
  onFlipDirection: (lineId: string) => void;
  selectedStopByLine: Record<string, string>;
  onSelectStopForLine: (lineId: string, stopId: string) => void;
  departuresByLine: Record<string, LiveDeparture[]>;
  onStartGo: (line: BusLine, departure: LiveDeparture) => void;
  onOpenAlertForLine: (line: BusLine, stopId: string, dir: DirectionIndex) => void;
  onDeleteCustomLine?: (lineId: string) => void;
  activeGoLineId?: string | null;
  lang: LanguageMode;
}

function formatCountdownBadge(dep: LiveDeparture, lang: LanguageMode) {
  if (dep.secondsUntil <= 45) {
    return {
      main: lang === 'adlam' ? '𞤐𞤺𞤮 𞤶𞤮𞤼𞤼𞤭𞥅' : 'À quai',
      unit: '',
      isImminent: true,
    };
  }
  const mins = Math.max(1, Math.round(dep.minutesUntil));
  return {
    main: formatNum(mins, lang),
    unit: lang === 'adlam' ? '𞤸𞤮𞤶' : 'minutes',
    isImminent: mins <= 3,
  };
}

export const DepartureBoard: React.FC<DepartureBoardProps> = ({
  lines,
  selectedLineId,
  onSelectLine,
  directionsByLine,
  onFlipDirection,
  selectedStopByLine,
  onSelectStopForLine,
  departuresByLine,
  onStartGo,
  onOpenAlertForLine,
  onDeleteCustomLine,
  activeGoLineId,
  lang,
}) => {
  return (
    <div className="space-y-3">
      {lines.map((line) => {
        const isSelected = line.id === selectedLineId;
        const dir: DirectionIndex = directionsByLine[line.id] ?? 0;
        const stopId = selectedStopByLine[line.id] || line.stops[0]?.id;
        const stopObj = line.stops.find((s) => s.id === stopId) || line.stops[0];
        const departures = departuresByLine[line.id] || [];
        const nextDep = departures[0];
        const followingDeps = departures.slice(1, 3);
        const countdown = nextDep ? formatCountdownBadge(nextDep, lang) : null;

        // Filter stops available for boarding (cannot board at the final terminal of that direction)
        const boardableStops =
          dir === 0
            ? line.stops.slice(0, Math.max(1, line.stops.length - 1))
            : [...line.stops.slice(1)].reverse();

        return (
          <article
            key={line.id}
            onClick={() => onSelectLine(line.id)}
            className={`rounded-2xl transition-all cursor-pointer overflow-hidden border ${
              isSelected
                ? 'border-slate-900 dark:border-emerald-400 shadow-sm bg-white dark:bg-slate-900'
                : 'border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
            }`}
          >
            {/* Transit-inspired colored header strip */}
            <div
              className="px-4 py-3.5 flex items-center justify-between gap-3"
              style={{ backgroundColor: line.color, color: line.textColor }}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="font-display font-black text-4xl sm:text-[42px] leading-none tracking-tight tabular-nums shrink-0">
                  {formatNum(line.number, lang)}
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-wider opacity-80 flex items-center gap-1.5">
                    <BiText text={TRANSLATIONS.direction} lang={lang} inline />
                    <span aria-hidden="true">·</span>
                    <span>{line.operator}</span>
                  </div>
                  <div className="font-display font-bold text-base sm:text-lg leading-tight truncate">
                    {line.directions[dir]}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onFlipDirection(line.id);
                  }}
                  title="Inverser la direction"
                  aria-label="Inverser la direction"
                  className="min-h-[40px] min-w-[40px] px-2.5 rounded-xl bg-black/10 hover:bg-black/20 flex items-center justify-center transition-colors"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                </button>

                {line.isCustom && onDeleteCustomLine && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteCustomLine(line.id);
                    }}
                    title="Supprimer cette ligne personnalisée"
                    aria-label="Supprimer la ligne"
                    className="min-h-[40px] min-w-[40px] rounded-xl bg-black/10 hover:bg-red-600 hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* White/Dark body with stop picker + large Transit real-time countdown */}
            <div className="p-4 flex items-center justify-between gap-4">
              <div className="min-w-0 flex-1 space-y-2">
                <div onClick={(e) => e.stopPropagation()}>
                  <label
                    htmlFor={`stop-select-${line.id}`}
                    className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1"
                  >
                    <BiText text={TRANSLATIONS.selectedStop} lang={lang} inline />
                  </label>
                  <select
                    id={`stop-select-${line.id}`}
                    value={stopObj?.id || ''}
                    onChange={(e) => onSelectStopForLine(line.id, e.target.value)}
                    className="w-full min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#00A859]"
                  >
                    {boardableStops.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.city})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Metadata row: real-time departure times */}
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  {nextDep && (
                    <span className="inline-flex items-center gap-1 font-medium text-slate-800 dark:text-slate-200 tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-[#00A859] dark:text-emerald-400" />
                      {formatNum(nextDep.clockTime, lang)}
                    </span>
                  )}
                  {followingDeps.length > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {lang === 'adlam' ? '𞤈𞤫𞤬𞤭 :' : 'Puis'}{' '}
                        {followingDeps.map((d) => formatNum(d.clockTime, lang)).join(', ')}
                      </span>
                    </>
                  )}
                  {nextDep?.isLiveGPS ? (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-[#007A40] dark:text-emerald-400 font-semibold">
                        <Radio className="w-3 h-3" />
                        {lang === 'adlam' ? '𞤔𞤮𞥅𞤲𞤭-𞤶𞤮𞥅𞤲𞤭' : 'Temps réel'}
                      </span>
                    </>
                  ) : nextDep ? (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-semibold">
                        {lang === 'adlam' ? '𞤚𞤢𞤪𞤼𞤭𞥅𞤦𞤵' : 'Théorique'}
                      </span>
                    </>
                  ) : null}
                </div>
              </div>

              {/* Right-aligned large Transit real-time countdown */}
              <div className="text-right shrink-0 pl-2">
                {countdown ? (
                  <div>
                    <div className="inline-flex items-center justify-end gap-1.5">
                      {nextDep?.isLiveGPS && (
                        <Radio
                          className="w-3.5 h-3.5 text-[#00A859] dark:text-emerald-400 shrink-0"
                          aria-label="Temps réel Île-de-France"
                        />
                      )}
                      <span
                        className={`font-display font-black leading-none tracking-tight tabular-nums ${
                          countdown.unit
                            ? 'text-4xl sm:text-5xl text-slate-950 dark:text-white'
                            : 'text-2xl text-[#00A859] dark:text-emerald-400'
                        }`}
                      >
                        {countdown.main}
                      </span>
                    </div>
                    {countdown.unit && (
                      <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">
                        {countdown.unit}
                      </div>
                    )}
                  </div>
                ) : (
                  <span className="text-xs text-slate-400 dark:text-slate-500">Fin de service</span>
                )}
              </div>
            </div>

            {/* Action bar: GO & Precise Alert */}
            {nextDep && (
              <div
                className="px-4 pb-3.5 pt-1 flex items-center gap-2 border-t border-slate-100 dark:border-slate-800"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => onStartGo(line, nextDep)}
                  className={`flex-1 min-h-[42px] px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
                    activeGoLineId === line.id
                      ? 'bg-[#007A40] text-white'
                      : 'bg-[#00A859] hover:bg-[#00924D] text-white'
                  }`}
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <BiText text={TRANSLATIONS.startGo} lang={lang} inline />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenAlertForLine(line, stopObj.id, dir)}
                  className="min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                >
                  <Bell className="w-3.5 h-3.5 text-[#00A859] dark:text-emerald-400" />
                  <BiText text={TRANSLATIONS.navAlerts} lang={lang} inline />
                </button>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
};
