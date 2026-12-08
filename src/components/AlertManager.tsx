import React, { useState } from 'react';
import {
  Bell,
  BellRing,
  Check,
  Clock,
  Play,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  BusLine,
  DirectionIndex,
  LanguageMode,
  TransitAlertRule,
  TriggeredNotification,
} from '../types/transit';
import { formatNum, toAdlamDigits, TRANSLATIONS } from '../i18n/translations';
import { BiText } from './BiText';

interface AlertManagerProps {
  lines: BusLine[];
  defaultLineId: string;
  defaultStopId: string;
  defaultDir: DirectionIndex;
  alerts: TransitAlertRule[];
  notifications: TriggeredNotification[];
  pushPermission: NotificationPermission;
  onRequestPushPermission: () => void;
  onAddAlert: (rule: Omit<TransitAlertRule, 'id' | 'createdAt'>) => void;
  onToggleAlert: (id: string) => void;
  onDeleteAlert: (id: string) => void;
  onTestAlert: (line: BusLine, stopId: string, dir: DirectionIndex, leadMinutes: number) => void;
  onClearNotifications: () => void;
  lang: LanguageMode;
}

const LEAD_OPTIONS = [1, 2, 3, 5, 10, 15];

export const AlertManager: React.FC<AlertManagerProps> = ({
  lines,
  defaultLineId,
  defaultStopId,
  defaultDir,
  alerts,
  notifications,
  pushPermission,
  onRequestPushPermission,
  onAddAlert,
  onToggleAlert,
  onDeleteAlert,
  onTestAlert,
  onClearNotifications,
  lang,
}) => {
  const [lineId, setLineId] = useState<string>(defaultLineId);
  const [dir, setDir] = useState<DirectionIndex>(defaultDir);
  const selectedLine = lines.find((l) => l.id === lineId) || lines[0];

  const [stopId, setStopId] = useState<string>(() => {
    if (selectedLine?.stops.some((s) => s.id === defaultStopId)) return defaultStopId;
    return selectedLine?.stops[0]?.id || '';
  });

  const [leadMinutes, setLeadMinutes] = useState<number>(5);
  const [windowEnabled, setWindowEnabled] = useState<boolean>(false);
  const [windowStart, setWindowStart] = useState<string>('07:30');
  const [windowEnd, setWindowEnd] = useState<string>('09:30');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [browserPushEnabled, setBrowserPushEnabled] = useState<boolean>(true);

  const handleLineChange = (newLineId: string) => {
    setLineId(newLineId);
    const nextLine = lines.find((l) => l.id === newLineId);
    if (nextLine && nextLine.stops[0]) {
      setStopId(nextLine.stops[0].id);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLine) return;
    const stop = selectedLine.stops.find((s) => s.id === stopId) || selectedLine.stops[0];
    if (!stop) return;

    onAddAlert({
      lineId: selectedLine.id,
      lineNumber: selectedLine.number,
      lineColor: selectedLine.color,
      directionIndex: dir,
      directionName: selectedLine.directions[dir],
      stopId: stop.id,
      stopName: stop.name,
      leadMinutes,
      windowEnabled,
      windowStart,
      windowEnd,
      soundEnabled,
      browserPushEnabled,
      active: true,
    });
  };

  return (
    <div className="space-y-5">
      {/* Alert Builder Card */}
      <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-5 space-y-4 transition-colors">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              <BiText text={TRANSLATIONS.createAlert} lang={lang} inline />
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Déclenchement automatique à la seconde près avant l’arrivée de votre bus
            </p>
          </div>

          <button
            type="button"
            onClick={onRequestPushPermission}
            className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
              pushPermission === 'granted'
                ? 'bg-[#00A859]/10 dark:bg-emerald-950/60 text-[#007A40] dark:text-emerald-400 border border-[#00A859]/30 dark:border-emerald-700/50'
                : 'bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-500 text-white'
            }`}
          >
            {pushPermission === 'granted' ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <BiText text={TRANSLATIONS.pushEnabled} lang={lang} inline />
              </>
            ) : (
              <>
                <BellRing className="w-3.5 h-3.5" />
                <BiText text={TRANSLATIONS.enablePush} lang={lang} inline />
              </>
            )}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Ligne
              </label>
              <select
                value={selectedLine?.id || ''}
                onChange={(e) => handleLineChange(e.target.value)}
                className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold text-slate-900 dark:text-slate-100"
              >
                {lines.map((l) => (
                  <option key={l.id} value={l.id}>
                    {lang === 'adlam' ? '𞤄𞤵𞤧' : 'Bus'} {formatNum(l.number, lang)} · {l.directions[0]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                <BiText text={TRANSLATIONS.direction} lang={lang} inline />
              </label>
              <select
                value={dir}
                onChange={(e) => setDir(Number(e.target.value) as DirectionIndex)}
                className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold text-slate-900 dark:text-slate-100"
              >
                {selectedLine?.directions.map((d, idx) => (
                  <option key={d} value={idx}>
                    → {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                <BiText text={TRANSLATIONS.selectedStop} lang={lang} inline />
              </label>
              <select
                value={stopId}
                onChange={(e) => setStopId(e.target.value)}
                className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold text-slate-900 dark:text-slate-100"
              >
                {selectedLine?.stops.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Exact lead time buttons */}
          <div>
            <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 mb-2">
              <BiText text={TRANSLATIONS.notifyMeBefore} lang={lang} inline />
            </div>
            <div className="flex flex-wrap gap-2">
              {LEAD_OPTIONS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setLeadMinutes(m)}
                  className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-mono font-bold transition-colors tabular-nums ${
                    leadMinutes === m
                      ? 'bg-[#00A859] text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {formatNum(m, lang)} {lang === 'adlam' ? '𞤸𞤮𞤶' : 'min'}
                </button>
              ))}
            </div>
          </div>

          {/* Optional time window + sound */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer min-h-[40px]">
                <input
                  type="checkbox"
                  checked={windowEnabled}
                  onChange={(e) => setWindowEnabled(e.target.checked)}
                  className="w-4 h-4 accent-[#00A859] rounded"
                />
                <span>Plage horaire précise</span>
              </label>

              {windowEnabled && (
                <div className="inline-flex items-center gap-2 text-xs font-mono text-slate-700 dark:text-slate-200">
                  <input
                    type="time"
                    value={windowStart}
                    onChange={(e) => setWindowStart(e.target.value)}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                  <span>–</span>
                  <input
                    type="time"
                    value={windowEnd}
                    onChange={(e) => setWindowEnd(e.target.value)}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
              )}

              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer min-h-[40px]">
                <input
                  type="checkbox"
                  checked={soundEnabled}
                  onChange={(e) => setSoundEnabled(e.target.checked)}
                  className="w-4 h-4 accent-[#00A859] rounded"
                />
                {soundEnabled ? (
                  <Volume2 className="w-3.5 h-3.5 text-[#00A859]" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                )}
                <BiText text={TRANSLATIONS.soundAlert} lang={lang} inline />
              </label>
            </div>

            <div className="flex items-center gap-2">
              {selectedLine && (
                <button
                  type="button"
                  onClick={() => onTestAlert(selectedLine, stopId, dir, leadMinutes)}
                  className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5 text-[#00A859]" />
                  <BiText text={TRANSLATIONS.testNotification} lang={lang} inline />
                </button>
              )}

              <button
                type="submit"
                className="min-h-[42px] px-5 py-2 rounded-xl bg-[#00A859] hover:bg-[#00924D] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <Bell className="w-3.5 h-3.5" />
                <BiText text={TRANSLATIONS.save} lang={lang} inline />
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* Active Alert Rules */}
      <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-5 space-y-3 transition-colors">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            <BiText text={TRANSLATIONS.activeAlerts} lang={lang} inline /> (
            {formatNum(alerts.length, lang)})
          </h3>
        </div>

        {alerts.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400 py-4">
            Aucune alerte programmée pour le moment. Sélectionnez un arrêt et un délai ci-dessus.
          </p>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {alerts.map((rule) => {
              const matchedLine = lines.find((l) => l.id === rule.lineId);
              const badgeText =
                matchedLine?.textColor ||
                (['#640082', '#00643C', '#FF1400', '#6E6E00', '#0055C8', '#F04E3B'].includes(
                  rule.lineColor
                )
                  ? '#FFFFFF'
                  : '#0B2530');
              return (
                <div
                  key={rule.id}
                  className="py-3 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="px-2 py-1 rounded-lg font-display font-bold text-xs tabular-nums shrink-0"
                      style={{ backgroundColor: rule.lineColor, color: badgeText }}
                    >
                      {formatNum(rule.lineNumber, lang)}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {rule.stopName} → {rule.directionName}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2 tabular-nums">
                        <span className="font-semibold text-[#007A40] dark:text-emerald-400">
                          {formatNum(rule.leadMinutes, lang)}{' '}
                          {lang === 'adlam' ? '𞤸𞤮𞤶 𞤢𞤣𞤮' : 'min avant'}
                        </span>
                        {rule.windowEnabled && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>
                              {formatNum(rule.windowStart, lang)}–{formatNum(rule.windowEnd, lang)}
                            </span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span>{rule.soundEnabled ? 'Son actif' : 'Silencieux'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleAlert(rule.id)}
                      className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                        rule.active
                          ? 'bg-[#00A859]/12 dark:bg-emerald-950/60 text-[#007A40] dark:text-emerald-400'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {rule.active ? 'Active' : 'En pause'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteAlert(rule.id)}
                      aria-label="Supprimer cette alerte"
                      className="min-h-[36px] min-w-[36px] rounded-lg text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 flex items-center justify-center transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Triggered Notification History */}
      <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-5 space-y-3 transition-colors">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            <BiText text={TRANSLATIONS.recentNotifications} lang={lang} inline />
          </h3>
          {notifications.length > 0 && (
            <button
              type="button"
              onClick={onClearNotifications}
              className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
            >
              Effacer
            </button>
          )}
        </div>

        {notifications.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400 py-3">
            Les notifications déclenchées apparaîtront ici avec leur traduction en Français et en Poular ADLaM.
          </p>
        ) : (
          <div className="space-y-2.5">
            {notifications.map((n) => {
              const badgeText =
                lines.find((l) => l.number === n.lineNumber)?.textColor ||
                (['#640082', '#00643C', '#FF1400', '#6E6E00', '#0055C8', '#F04E3B'].includes(
                  n.lineColor
                )
                  ? '#FFFFFF'
                  : '#0B2530');
              return (
                <div
                  key={n.id}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/70 flex items-start justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      <span
                        className="px-1.5 py-0.5 rounded font-bold text-[11px]"
                        style={{ backgroundColor: n.lineColor, color: badgeText }}
                      >
                        {formatNum(n.lineNumber, lang)}
                      </span>
                      <Clock className="w-3 h-3" />
                      <span>
                        {formatNum(
                          new Date(n.timestamp).toLocaleTimeString('fr-FR', {
                            hour: '2-digit',
                            minute: '2-digit',
                            second: '2-digit',
                          }),
                          lang
                        )}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{n.messageFr}</p>
                    <p dir="rtl" lang="ff-Adlm" className="font-adlam text-sm text-[#007A40] dark:text-emerald-400">
                      {toAdlamDigits(n.messageAdlam)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
