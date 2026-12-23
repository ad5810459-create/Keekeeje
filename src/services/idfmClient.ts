import {
  BusLine,
  DirectionIndex,
  LiveDeparture,
} from '../types/transit';

export interface IdfmVisitPayload {
  id: string;
  clockTime: string;
  aimedClockTime?: string;
  epochMs: number;
  isRealTime: boolean;
  vehicleAtStop: boolean;
  destinationName: string;
  directionName: string;
  vehicleId: string;
  departureStatus: 'onTime' | 'delayed' | 'early' | 'cancelled' | 'scheduled';
}

export interface IdfmStopResponse {
  configured: boolean;
  live: boolean;
  fetchedAt?: number;
  errorStatus?: number;
  departures: IdfmVisitPayload[];
}

export async function fetchIdfmDepartures(
  line: BusLine,
  stopId: string,
  directionIndex: DirectionIndex
): Promise<IdfmStopResponse> {
  const stop = line.stops.find((s) => s.id === stopId) || line.stops[0];
  if (!stop) {
    return { configured: false, live: false, departures: [] };
  }

  const oppositeDir: DirectionIndex = directionIndex === 0 ? 1 : 0;
  const params = new URLSearchParams({
    lineNumber: line.number,
    stopId: stop.id,
    stopName: stop.name,
    directionIndex: String(directionIndex),
    directionName: line.directions[directionIndex] || '',
    oppositeDirectionName: line.directions[oppositeDir] || '',
  });

  try {
    const res = await fetch(`/api/idfm/departures?${params.toString()}`);
    if (!res.ok) {
      return { configured: true, live: false, departures: [] };
    }
    return (await res.json()) as IdfmStopResponse;
  } catch {
    return { configured: false, live: false, departures: [] };
  }
}

function clockToApproxMinutes(hhmm: string, isNightLine = false): number {
  const [h, m] = hhmm.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return -1;
  const threshold = isNightLine ? 6 : 4;
  return (h < threshold ? h + 24 : h) * 60 + m;
}

/**
 * Merges live IDFM SIRI Lite visits with fallback scheduled departures,
 * updating remaining seconds smoothly against `now`.
 */
export function mergeLiveAndScheduledDepartures(
  liveVisits: IdfmVisitPayload[] | undefined,
  scheduledDepartures: LiveDeparture[],
  lineId: string,
  stopId: string,
  directionIndex: DirectionIndex,
  now: Date,
  count = 4
): LiveDeparture[] {
  if (!liveVisits || liveVisits.length === 0) {
    return scheduledDepartures;
  }

  const nowMs = now.getTime();
  const baseHeadway = scheduledDepartures[0]?.headwayMinutes ?? 18;
  const baseHeadwayRange = scheduledDepartures[0]?.headwayRangeText ?? "18'";

  const liveList: LiveDeparture[] = liveVisits
    .filter((v) => v.vehicleAtStop || v.epochMs >= nowMs - 45_000)
    .map((v) => {
      const secUntil = Math.max(0, Math.round((v.epochMs - nowMs) / 1000));
      return {
        id: v.id,
        lineId,
        directionIndex,
        stopId,
        clockTime: v.clockTime,
        aimedClockTime: v.aimedClockTime,
        epochMs: v.epochMs,
        minutesUntil: secUntil / 60,
        secondsUntil: v.vehicleAtStop && secUntil <= 45 ? Math.min(secUntil, 20) : secUntil,
        isLiveGPS: v.isRealTime,
        vehicleAtStop: v.vehicleAtStop,
        departureStatus: v.departureStatus,
        vehicleId: v.vehicleId,
        headwayMinutes: baseHeadway,
        headwayRangeText: baseHeadwayRange,
      };
    })
    .sort((a, b) => (a.epochMs ?? 0) - (b.epochMs ?? 0));

  if (liveList.length === 0) {
    return scheduledDepartures;
  }

  const merged: LiveDeparture[] = [...liveList];

  const isNightLine = /-n\d+/i.test(lineId);
  // Fill remaining slots with non-overlapping fallback departures (e.g. next service start)
  for (const sched of scheduledDepartures) {
    if (merged.length >= count) break;
    const schedMin = clockToApproxMinutes(sched.clockTime, isNightLine);
    const overlaps = liveList.some((lv) => {
      const lvMin = clockToApproxMinutes(lv.clockTime, isNightLine);
      return lvMin !== -1 && schedMin !== -1 && Math.abs(lvMin - schedMin) <= 9;
    });
    if (!overlaps) {
      merged.push(sched);
    }
  }

  return merged.slice(0, count);
}
