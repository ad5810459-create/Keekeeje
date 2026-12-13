import React from 'react';
import { Footprints, Navigation, X } from 'lucide-react';
import {
  ActiveGoTrip,
  BusLine,
  LanguageMode,
  LiveDeparture,
} from '../types/transit';
import { formatNum, TRANSLATIONS } from '../i18n/translations';
import { BiText } from './BiText';

interface GoModeBannerProps {
  trip: ActiveGoTrip;
  line: BusLine;
  liveDeparture?: LiveDeparture;
  onChangeDestination: (stopId: string) => void;
  onStopGo: () => void;
  lang: LanguageMode;
}

export const GoModeBanner: React.FC<GoModeBannerProps> = ({
  trip,
  line,
  liveDeparture,
  onChangeDestination,
  onStopGo,
  lang,
}) => {
  const boardingIdx = line.stops.findIndex((s) => s.id === trip.boardingStopId);
  const boardingStop = line.stops[boardingIdx] || line.stops[0];

  const destinationStops =
    trip.directionIndex === 0
      ? line.stops.slice(Math.max(0, boardingIdx + 1))
      : [...line.stops.slice(0, Math.max(1, boardingIdx))].reverse();

  const destIdx = line.stops.findIndex((s) => s.id === trip.destinationStopId);
  const stopsCount = Math.max(1, Math.abs(destIdx - boardingIdx));

  const busEtaMin = liveDeparture ? Math.max(0, Math.round(liveDeparture.minutesUntil)) : 0;
  const leaveInMin = Math.max(0, busEtaMin - trip.walkMinutes);

  const rideDurationMin =
    boardingStop && line.stops[destIdx]
      ? Math.max(2, Math.abs(line.stops[destIdx].minutesFromStart - boardingStop.minutesFromStart))
      : stopsCount * 2;

  return (
    <div className="rounded-2xl bg-[#007A40] text-white p-4 shadow-sm border border-[#006434] dark:border-emerald-600/60">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
            <Navigation className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-emerald-100">
              <BiText text={TRANSLATIONS.goActiveTitle} lang={lang} inline />
            </div>
            <div className="font-display font-bold text-base truncate">
              {lang === 'adlam' ? '𞤂𞤢𞥄𞤱𞤮𞤤' : 'Ligne'} {formatNum(line.number, lang)} →{' '}
              {line.directions[trip.directionIndex]}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onStopGo}
          className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
        >
          <X className="w-3.5 h-3.5" />
          <BiText text={TRANSLATIONS.stopGo} lang={lang} inline />
        </button>
      </div>

      {/* Live departure & walking cue */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 bg-black/15 rounded-xl p-3">
        <div>
          <div className="text-[11px] text-emerald-100">
            <BiText text={TRANSLATIONS.leaveIn} lang={lang} inline />
          </div>
          <div className="mt-0.5 font-mono text-2xl font-bold tabular-nums">
            {leaveInMin === 0
              ? lang === 'adlam'
                ? '𞤖𞤢𞤲𞤣𞤫 𞤲𞤭𞥅'
                : 'Maintenant'
              : `${formatNum(leaveInMin, lang)} ${lang === 'adlam' ? '𞤸𞤮𞤶' : 'min'}`}
          </div>
          <div className="text-[11px] text-emerald-100 inline-flex items-center gap-1">
            <Footprints className="w-3 h-3" />
            <span>
              {formatNum(trip.walkMinutes, lang)} {lang === 'adlam' ? '𞤸𞤮𞤶' : 'min'}{' '}
              {lang === 'adlam' ? TRANSLATIONS.walkTime.adlam : TRANSLATIONS.walkTime.fr} →{' '}
              {boardingStop?.name}
            </span>
          </div>
        </div>

        <div>
          <div className="text-[11px] text-emerald-100">
            {lang === 'adlam' ? '𞤀𞤪𞤺𞤮𞤤 𞤼𞤮 𞤣𞤢𞤪𞤮𞤪𞤣𞤫' : 'Passage à l’arrêt'}
          </div>
          <div className="mt-0.5 font-mono text-2xl font-bold tabular-nums">
            {busEtaMin <= 0
              ? lang === 'adlam'
                ? '𞤐𞤺𞤮 𞤶𞤮𞤼𞤼𞤭𞥅'
                : 'À quai'
              : `${formatNum(busEtaMin, lang)} ${lang === 'adlam' ? '𞤸𞤮𞤶' : 'min'}`}
          </div>
          <div className="text-[11px] text-emerald-100 tabular-nums">
            {lang === 'adlam' ? '𞤄𞤵𞤧' : 'Bus'}{' '}
            {formatNum(liveDeparture?.vehicleId || trip.vehicleId, lang)} ·{' '}
            {liveDeparture?.clockTime ? formatNum(liveDeparture.clockTime, lang) : '--:--'}
            {!liveDeparture?.isLiveGPS && (
              <span className="ml-1.5 px-1.5 py-0.5 rounded bg-white/15 text-[10px] font-semibold">
                {lang === 'adlam' ? '𞤚𞤢𞤪𞤼𞤭𞥅𞤦𞤵' : 'Théorique'}
              </span>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="go-destination-select"
            className="block text-[11px] text-emerald-100 mb-1"
          >
            <BiText text={TRANSLATIONS.destinationStop} lang={lang} inline />
          </label>
          <select
            id="go-destination-select"
            value={trip.destinationStopId}
            onChange={(e) => onChangeDestination(e.target.value)}
            className="w-full min-h-[38px] px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs font-semibold focus:outline-none"
          >
            {destinationStops.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <div className="mt-1 text-[11px] text-emerald-100 tabular-nums">
            {formatNum(stopsCount, lang)}{' '}
            {lang === 'adlam'
              ? TRANSLATIONS.stopsRemaining.adlam
              : TRANSLATIONS.stopsRemaining.fr}{' '}
            (~{formatNum(rideDurationMin, lang)} {lang === 'adlam' ? '𞤸𞤮𞤶' : 'min'})
          </div>
        </div>
      </div>
    </div>
  );
};
