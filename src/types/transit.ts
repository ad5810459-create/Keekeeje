export type LanguageMode = 'both' | 'fr' | 'adlam';

export type SeasonPeriod = 'sept_juin' | 'juillet' | 'aout' | 'vacances';

export type DayCategory = 'lun_jeu' | 'vendredi' | 'samedi' | 'dimanche';

export type DirectionIndex = 0 | 1;

export interface ConnectionBadge {
  type: 'metro' | 'tram' | 'bus' | 'rer';
  code: string;
  color: string;
  textColor?: string;
}

export interface BusStop {
  id: string;
  name: string;
  city: string;
  /** Position along route 0..100 for schematic & geographic rendering */
  mapX: number;
  mapY: number;
  /** Minutes from Direction 0 origin terminal */
  minutesFromStart: number;
  /** UFR wheelchair accessibility */
  accessibleUFR: boolean;
  /** Optional accessibility note */
  accessibilityNote?: string;
  connections?: ConnectionBadge[];
  landmark?: string;
}

export interface HeadwaySlot {
  labelFr: string;
  labelAdlam: string;
  startHour: number;
  endHour: number;
  headways: Record<DayCategory, { min: number; max: number } | null>;
}

export interface FirstLastDeparture {
  first: string;
  firstCarnot?: string;
  last: string;
  lastNote?: string;
}

export interface LineSchedule {
  seasons: Record<
    SeasonPeriod,
    {
      labelFr: string;
      labelAdlam: string;
      firstLastByDir: [
        Partial<Record<DayCategory, FirstLastDeparture>>,
        Partial<Record<DayCategory, FirstLastDeparture>>
      ];
      headwaysByDir: [HeadwaySlot[], HeadwaySlot[]];
    }
  >;
}

export interface BusLine {
  id: string;
  number: string;
  name: string;
  operator: string;
  fareZone?: string;
  color: string;
  textColor: string;
  directions: [string, string];
  stops: BusStop[];
  /** Custom simple schedule for user-added lines, or full RATP schedule */
  schedule?: LineSchedule;
  customFrequency?: {
    firstDeparture: string;
    lastDeparture: string;
    peakMinutes: number;
    offPeakMinutes: number;
    weekendMinutes: number;
  };
  isCustom?: boolean;
}

export interface LiveDeparture {
  id: string;
  lineId: string;
  directionIndex: DirectionIndex;
  stopId: string;
  /** Exact scheduled or live clock string e.g. "05:30" */
  clockTime: string;
  /** Original scheduled clock string when live real-time differs */
  aimedClockTime?: string;
  /** Absolute departure epoch ms when sourced from live IDFM feed */
  epochMs?: number;
  /** Exact minutes remaining */
  minutesUntil: number;
  secondsUntil: number;
  isLiveGPS: boolean;
  vehicleAtStop?: boolean;
  departureStatus?: 'onTime' | 'delayed' | 'early' | 'cancelled' | 'scheduled';
  isCarnotEarlyDeparture?: boolean;
  vehicleId: string;
  headwayMinutes: number;
  headwayRangeText: string;
}

export interface LiveVehicle {
  id: string;
  lineId: string;
  directionIndex: DirectionIndex;
  /** Continuous progress index in stops array [0 .. stops.length - 1] */
  stopProgress: number;
  nextStopId: string;
  etaNextStopMin: number;
}

export interface TransitAlertRule {
  id: string;
  lineId: string;
  lineNumber: string;
  lineColor: string;
  directionIndex: DirectionIndex;
  directionName: string;
  stopId: string;
  stopName: string;
  /** Trigger when bus is N minutes away */
  leadMinutes: number;
  /** Optional active time window */
  windowEnabled: boolean;
  windowStart: string;
  windowEnd: string;
  soundEnabled: boolean;
  browserPushEnabled: boolean;
  active: boolean;
  lastTriggeredKey?: string;
  createdAt: number;
}

export interface TriggeredNotification {
  id: string;
  ruleId?: string;
  lineNumber: string;
  lineColor: string;
  stopName: string;
  directionName: string;
  minutesUntil: number;
  clockTime: string;
  messageFr: string;
  messageAdlam: string;
  timestamp: number;
  read: boolean;
}

export interface ActiveGoTrip {
  lineId: string;
  directionIndex: DirectionIndex;
  boardingStopId: string;
  destinationStopId: string;
  vehicleId: string;
  startedAt: number;
  walkMinutes: number;
}
