import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Bell,
  Clock,
  Globe,
  ListTree,
  Map as MapIcon,
  Moon,
  Plus,
  Radio,
  Search,
  Sun,
  X,
} from 'lucide-react';
import {
  ActiveGoTrip,
  BusLine,
  DayCategory,
  DirectionIndex,
  LanguageMode,
  LiveDeparture,
  SeasonPeriod,
  TransitAlertRule,
  TriggeredNotification,
} from './types/transit';
import {
  detectDayCategory,
  detectSeasonPeriod,
  getLiveDeparturesForStop,
  getParisClockParts,
  getVerifiedLiveVehiclesOnLine,
  LINE_322,
} from './data/line322';
import { LINE_105 } from './data/line105';
import { EXTRA_LINES, LINE_122, LINE_124, LINE_127, LINE_76 } from './data/extraLines';
import {
  LINE_102,
  LINE_115,
  LINE_116,
  LINE_121,
  LINE_129,
  LINE_202,
  LINE_215,
  LINE_301,
  LINE_318,
  LINE_N16,
  LINE_N34,
  LINE_TITUS_1,
  MONTREUIL_LINES,
} from './data/montreuilLines';
import { formatNum, toAdlamDigits, TRANSLATIONS } from './i18n/translations';
import {
  playTransitChime,
  requestBrowserNotificationPermission,
  sendBrowserNotification,
} from './utils/audioAlert';
import { BiText } from './components/BiText';
import { RouteMap } from './components/RouteMap';
import { DepartureBoard } from './components/DepartureBoard';
import { LineDetailView } from './components/LineDetailView';
import { GoModeBanner } from './components/GoModeBanner';
import { AlertManager } from './components/AlertManager';
import { AddLineModal } from './components/AddLineModal';
import { TripPlanner } from './components/TripPlanner';
import {
  fetchIdfmDepartures,
  IdfmVisitPayload,
  mergeLiveAndScheduledDepartures,
} from './services/idfmClient';

type AppView = 'live' | 'route' | 'alerts';

const STORAGE_LINES_KEY = 'keekeeje_custom_lines_v1';
const STORAGE_ALERTS_KEY = 'keekeeje_alert_rules_v1';
const STORAGE_LANG_KEY = 'keekeeje_lang_mode_v1';
const STORAGE_THEME_KEY = 'keekeeje_theme_v1';
const BUILTIN_NUMBERS = new Set([
  '322',
  '105',
  '76',
  '122',
  '124',
  '127',
  '102',
  '115',
  '116',
  '121',
  '129',
  '202',
  '215',
  '301',
  '318',
  'Titus 1',
  'N16',
  'N34',
]);

export default function App() {
  const [now, setNow] = useState<Date>(() => new Date());
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return Boolean(
        typeof window !== 'undefined' &&
          window.matchMedia &&
          window.matchMedia('(prefers-color-scheme: dark)').matches
      );
    } catch {
      return false;
    }
  });
  const [hasExplicitTheme, setHasExplicitTheme] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME_KEY);
      return saved === 'dark' || saved === 'light';
    } catch {
      return false;
    }
  });
  const [lang, setLang] = useState<LanguageMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === 'fr' || saved === 'adlam' || saved === 'both') return saved;
    } catch {
      // ignore
    }
    return 'both';
  });

  const [activeView, setActiveView] = useState<AppView>('live');
  const [mobilePane, setMobilePane] = useState<'list' | 'map'>('list');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [useParisTime, setUseParisTime] = useState<boolean>(true);

  const [customLines, setCustomLines] = useState<BusLine[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_LINES_KEY);
      return raw ? (JSON.parse(raw) as BusLine[]) : [];
    } catch {
      return [];
    }
  });

  const allLines = useMemo(
    () => [
      LINE_322,
      LINE_105,
      ...EXTRA_LINES,
      ...MONTREUIL_LINES,
      ...customLines.filter((l) => !BUILTIN_NUMBERS.has(l.number)),
    ],
    [customLines]
  );

  const [selectedLineId, setSelectedLineId] = useState<string>(LINE_322.id);
  const [directionsByLine, setDirectionsByLine] = useState<Record<string, DirectionIndex>>({
    [LINE_322.id]: 0,
    [LINE_105.id]: 0,
    [LINE_76.id]: 0,
    [LINE_122.id]: 0,
    [LINE_124.id]: 0,
    [LINE_127.id]: 0,
    [LINE_102.id]: 0,
    [LINE_115.id]: 0,
    [LINE_116.id]: 0,
    [LINE_121.id]: 0,
    [LINE_129.id]: 0,
    [LINE_202.id]: 0,
    [LINE_215.id]: 0,
    [LINE_301.id]: 0,
    [LINE_318.id]: 0,
    [LINE_TITUS_1.id]: 0,
    [LINE_N16.id]: 0,
    [LINE_N34.id]: 0,
  });
  const [selectedStopByLine, setSelectedStopByLine] = useState<Record<string, string>>({
    [LINE_322.id]: '322-romainville-carnot',
    [LINE_105.id]: '105-romainville-carnot',
    [LINE_76.id]: '76-gallieni',
    [LINE_122.id]: '122-mairie-de-montreuil',
    [LINE_124.id]: '124-val-de-fontenay-rer',
    [LINE_127.id]: '127-croix-de-chavaux',
    [LINE_102.id]: '102-croix-de-chavaux-metro',
    [LINE_115.id]: '115-mairie-de-montreuil-pasteur',
    [LINE_116.id]: '116-montreuil-boissiere-acacia',
    [LINE_121.id]: '121-mairie-de-montreuil',
    [LINE_129.id]: '129-place-francois-mitterrand',
    [LINE_202.id]: '202-porte-de-montreuil',
    [LINE_215.id]: '215-place-de-la-porte-de-montreuil',
    [LINE_301.id]: '301-montreuil-hopital',
    [LINE_318.id]: '318-les-laitieres',
    [LINE_TITUS_1.id]: 'titus-1-la-boissiere',
    [LINE_N16.id]: 'n16-croix-de-chavaux-rouget-de-lisle',
    [LINE_N34.id]: 'n34-croix-de-chavaux-rouget-de-lisle',
  });
  const [plannedDestinationStopId, setPlannedDestinationStopId] = useState<string | null>(null);

  const season: SeasonPeriod = useMemo(() => detectSeasonPeriod(now), [now]);
  const dayCat: DayCategory = useMemo(() => detectDayCategory(now), [now]);

  const [activeGoTrip, setActiveGoTrip] = useState<ActiveGoTrip | null>(null);

  const [alerts, setAlerts] = useState<TransitAlertRule[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_ALERTS_KEY);
      if (raw) return JSON.parse(raw) as TransitAlertRule[];
    } catch {
      // ignore
    }
    return [
      {
        id: 'default-322-carnot',
        lineId: LINE_322.id,
        lineNumber: '322',
        lineColor: LINE_322.color,
        directionIndex: 0,
        directionName: LINE_322.directions[0],
        stopId: '322-romainville-carnot',
        stopName: 'Romainville – Carnot',
        leadMinutes: 5,
        windowEnabled: false,
        windowStart: '07:30',
        windowEnd: '09:30',
        soundEnabled: true,
        browserPushEnabled: true,
        active: true,
        createdAt: Date.now(),
      },
    ];
  });

  const [notifications, setNotifications] = useState<TriggeredNotification[]>([]);
  const [activeToast, setActiveToast] = useState<TriggeredNotification | null>(null);
  const [pushPermission, setPushPermission] = useState<NotificationPermission>(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      return Notification.permission;
    }
    return 'default';
  });
  const [liveIdfmByKey, setLiveIdfmByKey] = useState<Record<string, IdfmVisitPayload[]>>({});

  // Live 1-second real-time ticker
  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Persist custom lines, alerts, and language choice
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LINES_KEY, JSON.stringify(customLines));
    } catch {
      // ignore
    }
  }, [customLines]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ALERTS_KEY, JSON.stringify(alerts));
    } catch {
      // ignore
    }
  }, [alerts]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  // Apply dark mode class & follow system preference when no explicit user choice is saved
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    if (hasExplicitTheme) {
      try {
        localStorage.setItem(STORAGE_THEME_KEY, isDark ? 'dark' : 'light');
      } catch {
        // ignore
      }
    }
  }, [isDark, hasExplicitTheme]);

  useEffect(() => {
    if (hasExplicitTheme || typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => setIsDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [hasExplicitTheme]);

  const handleToggleDark = () => {
    setHasExplicitTheme(true);
    setIsDark((prev) => !prev);
  };

  const selectedLine = useMemo(
    () => allLines.find((l) => l.id === selectedLineId) || LINE_322,
    [allLines, selectedLineId]
  );

  const selectedDir: DirectionIndex = directionsByLine[selectedLine.id] ?? 0;
  const selectedStopId: string =
    selectedStopByLine[selectedLine.id] || selectedLine.stops[0]?.id || '';

  // Poll live IDFM PRIM departures ONLY for the stop & direction currently viewed
  // (zero background polling of other lines/stops; pauses automatically when hidden)
  useEffect(() => {
    if (activeView !== 'live' && !activeGoTrip) return;
    let cancelled = false;

    const refreshCurrentStop = async () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') {
        return;
      }

      const targets: Array<{ line: BusLine; dir: DirectionIndex; stopId: string }> = [];
      if (activeView === 'live' && selectedStopId) {
        targets.push({ line: selectedLine, dir: selectedDir, stopId: selectedStopId });
      }
      if (activeGoTrip) {
        const goLine = allLines.find((l) => l.id === activeGoTrip.lineId);
        if (goLine && activeGoTrip.boardingStopId) {
          targets.push({
            line: goLine,
            dir: activeGoTrip.directionIndex,
            stopId: activeGoTrip.boardingStopId,
          });
        }
      }

      const seenKeys = new Set<string>();
      const uniqueTargets = targets.filter((t) => {
        const key = `${t.line.id}|${t.stopId}|${t.dir}`;
        if (seenKeys.has(key)) return false;
        seenKeys.add(key);
        return true;
      });
      if (uniqueTargets.length === 0) return;

      const entries = await Promise.all(
        uniqueTargets.map(async ({ line, dir, stopId }) => {
          const res = await fetchIdfmDepartures(line, stopId, dir);
          return { key: `${line.id}|${stopId}|${dir}`, res };
        })
      );

      if (cancelled) return;
      setLiveIdfmByKey((prev) => {
        const next = { ...prev };
        for (const { key, res } of entries) {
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
        void refreshCurrentStop();
      }
    };

    void refreshCurrentStop();
    const activePoll = window.setInterval(() => {
      void refreshCurrentStop();
    }, 45_000);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelled = true;
      window.clearInterval(activePoll);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [activeView, activeGoTrip, allLines, selectedLine, selectedDir, selectedStopId]);

  // Compute live IDFM PRIM departures merged with service fallback
  const departuresByLine = useMemo(() => {
    const map: Record<string, LiveDeparture[]> = {};
    allLines.forEach((line) => {
      const dir = directionsByLine[line.id] ?? 0;
      const stopId = selectedStopByLine[line.id] || line.stops[0]?.id;
      if (stopId) {
        const scheduled = getLiveDeparturesForStop(
          line,
          stopId,
          dir,
          now,
          season,
          dayCat,
          4,
          useParisTime
        );
        const liveKey = `${line.id}|${stopId}|${dir}`;
        map[line.id] = mergeLiveAndScheduledDepartures(
          liveIdfmByKey[liveKey],
          scheduled,
          line.id,
          stopId,
          dir,
          now,
          4
        );
      }
    });
    return map;
  }, [
    allLines,
    directionsByLine,
    selectedStopByLine,
    now,
    season,
    dayCat,
    useParisTime,
    liveIdfmByKey,
  ]);

  // Compute map vehicle markers strictly from verified real-time IDFM departures (no phantom buses)
  const liveVehicles = useMemo(() => {
    const oppDir: DirectionIndex = selectedDir === 0 ? 1 : 0;
    const oppLiveKey = `${selectedLine.id}|${selectedStopId}|${oppDir}`;
    const oppScheduled = selectedStopId
      ? getLiveDeparturesForStop(
          selectedLine,
          selectedStopId,
          oppDir,
          now,
          season,
          dayCat,
          4,
          useParisTime
        )
      : [];
    const oppDeps = selectedStopId
      ? mergeLiveAndScheduledDepartures(
          liveIdfmByKey[oppLiveKey],
          oppScheduled,
          selectedLine.id,
          selectedStopId,
          oppDir,
          now,
          4
        )
      : [];

    return getVerifiedLiveVehiclesOnLine(selectedLine, {
      [selectedDir]: departuresByLine[selectedLine.id] || [],
      [oppDir]: oppDeps,
    });
  }, [
    selectedLine,
    selectedDir,
    selectedStopId,
    departuresByLine,
    liveIdfmByKey,
    now,
    season,
    dayCat,
    useParisTime,
  ]);

  // Filter lines & stops by search query
  const filteredLines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allLines;
    return allLines.filter(
      (l) =>
        l.number.toLowerCase().includes(q) ||
        l.name.toLowerCase().includes(q) ||
        l.stops.some(
          (s) => s.name.toLowerCase().includes(q) || s.city.toLowerCase().includes(q)
        )
    );
  }, [allLines, searchQuery]);

  // Fire a notification (chime + toast + history + browser push)
  const fireNotification = useCallback(
    (
      payload: Omit<TriggeredNotification, 'id' | 'timestamp' | 'read'>,
      playSound: boolean,
      usePush: boolean
    ) => {
      const item: TriggeredNotification = {
        ...payload,
        id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: Date.now(),
        read: false,
      };
      setNotifications((prev) => [item, ...prev].slice(0, 30));
      setActiveToast(item);

      if (playSound) {
        playTransitChime();
      }
      if (usePush) {
        sendBrowserNotification(
          `keekeeje · Bus ${item.lineNumber}`,
          `${item.messageFr} (${item.clockTime})`
        );
      }
    },
    []
  );

  // Auto-dismiss active toast after 8 seconds
  useEffect(() => {
    if (!activeToast) return;
    const t = window.setTimeout(() => setActiveToast(null), 8000);
    return () => window.clearTimeout(t);
  }, [activeToast]);

  // Precise real-time Alert Evaluator (runs every second against live countdowns)
  useEffect(() => {
    const paris = getParisClockParts(now);
    const activeH = useParisTime ? paris.hours : now.getHours();
    const activeM = useParisTime ? paris.minutes : now.getMinutes();
    const hhmm = `${String(activeH).padStart(2, '0')}:${String(activeM).padStart(2, '0')}`;

    alerts.forEach((rule) => {
      if (!rule.active) return;

      if (rule.windowEnabled) {
        if (hhmm < rule.windowStart || hhmm > rule.windowEnd) return;
      }

      const line = allLines.find((l) => l.id === rule.lineId);
      if (!line) return;

      const scheduledDeps = getLiveDeparturesForStop(
        line,
        rule.stopId,
        rule.directionIndex,
        now,
        season,
        dayCat,
        2,
        useParisTime
      );
      const liveKey = `${line.id}|${rule.stopId}|${rule.directionIndex}`;
      const deps = mergeLiveAndScheduledDepartures(
        liveIdfmByKey[liveKey],
        scheduledDeps,
        line.id,
        rule.stopId,
        rule.directionIndex,
        now,
        2
      );

      const next = deps[0];
      if (!next) return;

      const targetSec = rule.leadMinutes * 60;
      const triggerKey = `${next.id}-${rule.leadMinutes}`;

      if (
        next.secondsUntil <= targetSec &&
        next.secondsUntil >= Math.max(0, targetSec - 8) &&
        rule.lastTriggeredKey !== triggerKey
      ) {
        setAlerts((prev) =>
          prev.map((a) =>
            a.id === rule.id ? { ...a, lastTriggeredKey: triggerKey } : a
          )
        );

        fireNotification(
          {
            ruleId: rule.id,
            lineNumber: rule.lineNumber,
            lineColor: rule.lineColor,
            stopName: rule.stopName,
            directionName: rule.directionName,
            minutesUntil: rule.leadMinutes,
            clockTime: next.clockTime,
            messageFr: `Bus ${rule.lineNumber} vers ${rule.directionName} dans ${rule.leadMinutes} min à ${rule.stopName}.`,
            messageAdlam: `𞤄𞤵𞤧 ${toAdlamDigits(rule.lineNumber)} 𞤸𞤵𞥅𞤪𞤵𞤲𞤣𞤫 ${rule.directionName} 𞤭𞤲𞤢 𞤢𞤪𞤢 𞤲𞤣𞤫𞤪 𞤸𞤮𞤶 ${toAdlamDigits(rule.leadMinutes)} 𞤼𞤮 ${rule.stopName}.`,
          },
          rule.soundEnabled,
          rule.browserPushEnabled
        );
      }
    });
  }, [now, alerts, allLines, season, dayCat, useParisTime, liveIdfmByKey, fireNotification]);

  const handleFlipDirection = (lineId: string) => {
    setDirectionsByLine((prev) => {
      const current = prev[lineId] ?? 0;
      return { ...prev, [lineId]: current === 0 ? 1 : 0 };
    });
  };

  const handleSelectStopForLine = (lineId: string, stopId: string) => {
    setSelectedStopByLine((prev) => ({ ...prev, [lineId]: stopId }));
    setSelectedLineId(lineId);
  };

  const handleStartGo = (line: BusLine, departure: LiveDeparture) => {
    const dir: DirectionIndex = directionsByLine[line.id] ?? 0;
    const boardingIdx = line.stops.findIndex((s) => s.id === departure.stopId);
    const defaultDest =
      dir === 0
        ? line.stops[line.stops.length - 1]?.id
        : line.stops[0]?.id;

    setActiveGoTrip({
      lineId: line.id,
      directionIndex: dir,
      boardingStopId: departure.stopId,
      destinationStopId:
        boardingIdx !== -1 && defaultDest ? defaultDest : departure.stopId,
      vehicleId: departure.vehicleId,
      startedAt: Date.now(),
      walkMinutes: 2,
    });
    setSelectedLineId(line.id);
  };

  const handleOpenAlertForLine = (
    line: BusLine,
    stopId: string,
    dir: DirectionIndex
  ) => {
    setSelectedLineId(line.id);
    setDirectionsByLine((prev) => ({ ...prev, [line.id]: dir }));
    setSelectedStopByLine((prev) => ({ ...prev, [line.id]: stopId }));
    setActiveView('alerts');
  };

  const handleAddLine = (line: BusLine) => {
    setCustomLines((prev) => [...prev, line]);
    setSelectedLineId(line.id);
    setDirectionsByLine((prev) => ({ ...prev, [line.id]: 0 }));
    if (line.stops[0]) {
      setSelectedStopByLine((prev) => ({ ...prev, [line.id]: line.stops[0].id }));
    }
    setActiveView('live');
  };

  const handleDeleteCustomLine = (lineId: string) => {
    setCustomLines((prev) => prev.filter((l) => l.id !== lineId));
    if (selectedLineId === lineId) {
      setSelectedLineId(LINE_322.id);
    }
  };

  const handleTestAlert = (
    line: BusLine,
    stopId: string,
    dir: DirectionIndex,
    leadMinutes: number
  ) => {
    const stop = line.stops.find((s) => s.id === stopId) || line.stops[0];
    const scheduled = getLiveDeparturesForStop(
      line,
      stop.id,
      dir,
      now,
      season,
      dayCat,
      1,
      useParisTime
    );
    const liveKey = `${line.id}|${stop.id}|${dir}`;
    const next = mergeLiveAndScheduledDepartures(
      liveIdfmByKey[liveKey],
      scheduled,
      line.id,
      stop.id,
      dir,
      now,
      1
    )[0];
    const clockTime = next?.clockTime || '14:15';
    const eta = next ? Math.max(1, Math.round(next.minutesUntil)) : leadMinutes;

    fireNotification(
      {
        lineNumber: line.number,
        lineColor: line.color,
        stopName: stop.name,
        directionName: line.directions[dir],
        minutesUntil: eta,
        clockTime,
        messageFr: `Test alerte · Bus ${line.number} → ${line.directions[dir]} dans ${eta} min à ${stop.name}.`,
        messageAdlam: `𞤐𞤣𞤢𞥄𞤪𞤼𞤵 · 𞤄𞤵𞤧 ${toAdlamDigits(line.number)} → ${line.directions[dir]} 𞤲𞤣𞤫𞤪 𞤸𞤮𞤶 ${toAdlamDigits(eta)} 𞤼𞤮 ${stop.name}.`,
      },
      true,
      true
    );
  };

  const unreadAlertsCount = alerts.filter((a) => a.active).length;

  const activeGoLine = activeGoTrip
    ? allLines.find((l) => l.id === activeGoTrip.lineId)
    : undefined;
  const activeGoDeparture =
    activeGoTrip && activeGoLine
      ? mergeLiveAndScheduledDepartures(
          liveIdfmByKey[
            `${activeGoLine.id}|${activeGoTrip.boardingStopId}|${activeGoTrip.directionIndex}`
          ],
          getLiveDeparturesForStop(
            activeGoLine,
            activeGoTrip.boardingStopId,
            activeGoTrip.directionIndex,
            now,
            season,
            dayCat,
            1,
            useParisTime
          ),
          activeGoLine.id,
          activeGoTrip.boardingStopId,
          activeGoTrip.directionIndex,
          now,
          1
        )[0]
      : undefined;

  const parisClock = getParisClockParts(now);
  const displayedClock = useParisTime
    ? parisClock.formattedTime
    : now.toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });

  return (
    <div
      dir={lang === 'adlam' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#F6F8FA] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col pb-20 lg:pb-0 transition-colors"
    >
      {/* Top Bar Contract: 3 clean single-row zones */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Brand logo + wordmark */}
          <button
            type="button"
            onClick={() => setActiveView('live')}
            className="font-display font-extrabold text-xl tracking-tight text-[#007A40] dark:text-emerald-400 whitespace-nowrap shrink-0 inline-flex items-center gap-2.5"
          >
            <img
              src="/assets/aistudio/media_1796487838988_052c9af4_26d393c7.png"
              alt="Logo keekeeje"
              className="w-8 h-8 rounded-lg object-cover shrink-0"
            />
            <span>
              {lang === 'adlam' ? TRANSLATIONS.appName.adlam : TRANSLATIONS.appName.fr}
            </span>
          </button>

          {/* Zone 2: 3 single-line navigation links */}
          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600 dark:text-slate-400"
          >
            {(
              [
                { key: 'live', label: TRANSLATIONS.navLive },
                { key: 'route', label: TRANSLATIONS.navRoute },
                { key: 'alerts', label: TRANSLATIONS.navAlerts },
              ] as const
            ).map((item) => {
              const isActive = activeView === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveView(item.key)}
                  className={`py-1.5 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    isActive
                      ? 'text-slate-950 dark:text-white border-[#00A859] dark:border-emerald-400'
                      : 'border-transparent hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {lang === 'adlam' ? item.label.adlam : item.label.fr}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(true)}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-[#00A859] hover:bg-[#00924D] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>
                {lang === 'adlam'
                  ? TRANSLATIONS.addLineCta.adlam
                  : TRANSLATIONS.addLineCta.fr}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Workspace Toolbar: Bilingual Title, Search, Language Switcher, Theme Toggle, Live Clock */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 min-w-0">
            <h1 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-slate-100 tracking-tight">
              <BiText text={TRANSLATIONS.tagline} lang={lang} inline />
            </h1>
            <span className="hidden sm:inline text-xs text-slate-400 dark:text-slate-600" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              onClick={() => setUseParisTime((v) => !v)}
              title="Basculer entre l’heure de Paris (RATP) et l’heure de votre appareil"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-800 dark:text-slate-200 hover:text-[#007A40] dark:hover:text-emerald-400 tabular-nums transition-colors"
            >
              <Clock className="w-3.5 h-3.5 text-[#00A859] dark:text-emerald-400" />
              <span>
                {useParisTime ? 'Paris' : 'Appareil'} {formatNum(displayedClock, lang)}
              </span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
            {/* Search input */}
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === 'adlam'
                    ? TRANSLATIONS.searchStopPlaceholder.adlam
                    : TRANSLATIONS.searchStopPlaceholder.fr
                }
                className="w-full min-h-[40px] pl-9 pr-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#00A859]"
              />
            </div>

            {/* Language Mode Toggle: FR + ADLaM / FR / ADLaM */}
            <div
              className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-xl shrink-0"
              role="group"
              aria-label="Sélecteur de langue"
            >
              <Globe className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 mx-1.5 hidden sm:block" />
              {(
                [
                  { id: 'both', label: 'FR + 𞤀𞤁𞤂𞤀𞤃' },
                  { id: 'fr', label: 'FR' },
                  { id: 'adlam', label: '𞤆𞤵𞤤𞤢𞤪' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLang(opt.id)}
                  className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    lang === opt.id
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Dark Mode Toggle */}
            <button
              type="button"
              onClick={handleToggleDark}
              aria-pressed={isDark}
              aria-label={isDark ? 'Passer en mode jour' : 'Passer en mode nuit'}
              title={isDark ? 'Mode jour' : 'Mode nuit'}
              className="min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700 text-slate-700 dark:text-amber-300 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors shrink-0 border border-slate-200/70 dark:border-slate-700"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              <span className="hidden sm:inline">
                {lang === 'adlam'
                  ? isDark
                    ? '𞤙𞤢𞤤𞤢𞥄𞤲𞤺𞤵'
                    : '𞤔𞤢𞤥𞤥𞤢'
                  : isDark
                  ? 'Jour'
                  : 'Nuit'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Live Toast Notification Banner */}
      {activeToast && (
        <div className="fixed top-16 right-4 left-4 sm:left-auto sm:w-[420px] z-50 rounded-2xl bg-slate-900 text-white p-4 shadow-xl border border-slate-700 flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div
              className="px-2.5 py-1 rounded-lg font-display font-bold text-sm shrink-0"
              style={{
                backgroundColor: activeToast.lineColor,
                color:
                  allLines.find((l) => l.number === activeToast.lineNumber)?.textColor ||
                  (['#640082', '#00643C', '#FF1400', '#6E6E00', '#0055C8', '#F04E3B'].includes(
                    activeToast.lineColor
                  )
                    ? '#FFFFFF'
                    : '#0B2530'),
              }}
            >
              {formatNum(activeToast.lineNumber, lang)}
            </div>
            <div className="space-y-1 min-w-0">
              <div className="text-xs font-semibold text-emerald-300 tabular-nums">
                Alerte Keekeeje · {formatNum(activeToast.clockTime, lang)}
              </div>
              <p className="text-sm font-medium leading-snug">{activeToast.messageFr}</p>
              <p dir="rtl" lang="ff-Adlm" className="font-adlam text-sm text-emerald-200">
                {toAdlamDigits(activeToast.messageAdlam)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setActiveToast(null)}
            aria-label="Fermer la notification"
            className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-5 space-y-5">
        {/* Active GO Mode Banner */}
        {activeGoTrip && activeGoLine && (
          <GoModeBanner
            trip={activeGoTrip}
            line={activeGoLine}
            liveDeparture={activeGoDeparture}
            onChangeDestination={(stopId) =>
              setActiveGoTrip((prev) => (prev ? { ...prev, destinationStopId: stopId } : null))
            }
            onStopGo={() => setActiveGoTrip(null)}
            lang={lang}
          />
        )}

        {/* Mobile List vs Map Toggle (only on Live view on small screens) */}
        {activeView === 'live' && (
          <div className="flex lg:hidden items-center p-1 bg-slate-200/70 dark:bg-slate-800 rounded-xl">
            <button
              type="button"
              onClick={() => setMobilePane('list')}
              className={`flex-1 min-h-[40px] rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
                mobilePane === 'list'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <ListTree className="w-4 h-4" />
              <span>Passages & Arrêts</span>
            </button>
            <button
              type="button"
              onClick={() => setMobilePane('map')}
              className={`flex-1 min-h-[40px] rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
                mobilePane === 'map'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <MapIcon className="w-4 h-4" />
              <span>Carte temps réel</span>
            </button>
          </div>
        )}

        {activeView === 'alerts' ? (
          <div className="max-w-4xl mx-auto">
            <AlertManager
              lines={allLines}
              defaultLineId={selectedLine.id}
              defaultStopId={selectedStopId}
              defaultDir={selectedDir}
              alerts={alerts}
              notifications={notifications}
              pushPermission={pushPermission}
              onRequestPushPermission={async () => {
                const perm = await requestBrowserNotificationPermission();
                setPushPermission(perm);
              }}
              onAddAlert={(rule) =>
                setAlerts((prev) => [
                  { ...rule, id: `alert-${Date.now()}`, createdAt: Date.now() },
                  ...prev,
                ])
              }
              onToggleAlert={(id) =>
                setAlerts((prev) =>
                  prev.map((a) => (a.id === id ? { ...a, active: !a.active } : a))
                )
              }
              onDeleteAlert={(id) =>
                setAlerts((prev) => prev.filter((a) => a.id !== id))
              }
              onTestAlert={handleTestAlert}
              onClearNotifications={() => setNotifications([])}
              lang={lang}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left Column: Transit Departure Cards or Route/Timetable Detail */}
            <div
              className={`lg:col-span-5 space-y-5 ${
                activeView === 'live' && mobilePane === 'map' ? 'hidden lg:block' : 'block'
              }`}
            >
              {activeView === 'live' && (
                <TripPlanner
                  lines={allLines}
                  now={now}
                  season={season}
                  dayCat={dayCat}
                  useParisTime={useParisTime}
                  lang={lang}
                  onSelectTripOnMap={(line, dir, originStopId, destinationStopId) => {
                    setSelectedLineId(line.id);
                    setDirectionsByLine((prev) => ({ ...prev, [line.id]: dir }));
                    setSelectedStopByLine((prev) => ({ ...prev, [line.id]: originStopId }));
                    setPlannedDestinationStopId(destinationStopId);
                  }}
                  onStartGoTrip={(line, dir, originStopId, destinationStopId, departure) => {
                    setSelectedLineId(line.id);
                    setDirectionsByLine((prev) => ({ ...prev, [line.id]: dir }));
                    setSelectedStopByLine((prev) => ({ ...prev, [line.id]: originStopId }));
                    setPlannedDestinationStopId(destinationStopId);
                    setActiveGoTrip({
                      lineId: line.id,
                      directionIndex: dir,
                      boardingStopId: originStopId,
                      destinationStopId,
                      vehicleId: departure.vehicleId,
                      startedAt: Date.now(),
                      walkMinutes: 2,
                    });
                  }}
                  onOpenAlertForTrip={handleOpenAlertForLine}
                />
              )}

              {activeView === 'live' && (
                <DepartureBoard
                  lines={filteredLines}
                  selectedLineId={selectedLine.id}
                  onSelectLine={(id) => setSelectedLineId(id)}
                  directionsByLine={directionsByLine}
                  onFlipDirection={handleFlipDirection}
                  selectedStopByLine={selectedStopByLine}
                  onSelectStopForLine={(lineId, stopId) => {
                    setPlannedDestinationStopId(null);
                    handleSelectStopForLine(lineId, stopId);
                  }}
                  departuresByLine={departuresByLine}
                  onStartGo={handleStartGo}
                  onOpenAlertForLine={handleOpenAlertForLine}
                  onDeleteCustomLine={handleDeleteCustomLine}
                  activeGoLineId={activeGoTrip?.lineId}
                  lang={lang}
                />
              )}

              {activeView === 'route' && (
                <>
                  <TripPlanner
                    lines={allLines}
                    now={now}
                    season={season}
                    dayCat={dayCat}
                    useParisTime={useParisTime}
                    lang={lang}
                    onSelectTripOnMap={(line, dir, originStopId, destinationStopId) => {
                      setSelectedLineId(line.id);
                      setDirectionsByLine((prev) => ({ ...prev, [line.id]: dir }));
                      setSelectedStopByLine((prev) => ({ ...prev, [line.id]: originStopId }));
                      setPlannedDestinationStopId(destinationStopId);
                    }}
                    onStartGoTrip={(line, dir, originStopId, destinationStopId, departure) => {
                      setSelectedLineId(line.id);
                      setDirectionsByLine((prev) => ({ ...prev, [line.id]: dir }));
                      setSelectedStopByLine((prev) => ({ ...prev, [line.id]: originStopId }));
                      setPlannedDestinationStopId(destinationStopId);
                      setActiveGoTrip({
                        lineId: line.id,
                        directionIndex: dir,
                        boardingStopId: originStopId,
                        destinationStopId,
                        vehicleId: departure.vehicleId,
                        startedAt: Date.now(),
                        walkMinutes: 2,
                      });
                    }}
                    onOpenAlertForTrip={handleOpenAlertForLine}
                  />
                  <LineDetailView
                    key={`${selectedLine.id}-${activeView}`}
                    line={selectedLine}
                    directionIndex={selectedDir}
                    onFlipDirection={() => handleFlipDirection(selectedLine.id)}
                    selectedStopId={selectedStopId}
                    onSelectStop={(stopId) => handleSelectStopForLine(selectedLine.id, stopId)}
                    vehicles={liveVehicles}
                    departures={departuresByLine[selectedLine.id] || []}
                    lang={lang}
                  />
                </>
              )}

              {activeView === 'live' && (
                <LineDetailView
                  key={`${selectedLine.id}-live-stops`}
                  line={selectedLine}
                  directionIndex={selectedDir}
                  onFlipDirection={() => handleFlipDirection(selectedLine.id)}
                  selectedStopId={selectedStopId}
                  onSelectStop={(stopId) => handleSelectStopForLine(selectedLine.id, stopId)}
                  vehicles={liveVehicles}
                  departures={departuresByLine[selectedLine.id] || []}
                  lang={lang}
                />
              )}
            </div>

            {/* Right Column: Live Interactive Transit Map */}
            <div
              className={`lg:col-span-7 lg:sticky lg:top-[76px] ${
                activeView === 'live' && mobilePane === 'list' ? 'hidden lg:block' : 'block'
              }`}
            >
              <RouteMap
                line={selectedLine}
                directionIndex={selectedDir}
                selectedStopId={selectedStopId}
                destinationStopId={activeGoTrip?.destinationStopId ?? plannedDestinationStopId}
                onSelectStop={(stopId) => handleSelectStopForLine(selectedLine.id, stopId)}
                vehicles={liveVehicles}
                lang={lang}
                isDark={isDark}
                highlightedVehicleId={activeGoTrip?.vehicleId}
              />
            </div>
          </div>
        )}
      </main>

      {/* Mobile Fixed Bottom Thumb Navigation Bar (<= 15% viewport height) */}
      <nav
        aria-label="Navigation mobile"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 grid grid-cols-3 h-16"
      >
        {(
          [
            { key: 'live', icon: Radio, label: TRANSLATIONS.navLive },
            { key: 'route', icon: ListTree, label: TRANSLATIONS.navRoute },
            { key: 'alerts', icon: Bell, label: TRANSLATIONS.navAlerts },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setActiveView(item.key)}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors ${
                isActive
                  ? 'text-[#007A40] dark:text-emerald-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {item.key === 'alerts' && unreadAlertsCount > 0 && (
                  <span className="absolute -top-1 -right-2 px-1 min-w-[14px] h-[14px] rounded-full bg-[#00A859] text-white text-[9px] font-bold flex items-center justify-center">
                    {formatNum(unreadAlertsCount, lang)}
                  </span>
                )}
              </div>
              <span className="truncate max-w-[78px]">
                {lang === 'adlam' ? item.label.adlam : item.label.fr}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Intuitive Add Bus Line Modal */}
      <AddLineModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddLine={handleAddLine}
        existingNumbers={allLines.map((l) => l.number)}
        lang={lang}
      />
    </div>
  );
}
