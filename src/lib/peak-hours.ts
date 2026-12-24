export const KARACHI_TIME_ZONE = "Asia/Karachi";
export const KARACHI_UTILITY = "K-Electric";
export const PEAK_GUARD_WATTS = 80;

export type PeakSeasonId = "nov-mar" | "apr-oct";

export type PeakSeason = {
  id: PeakSeasonId;
  /** Full month range label, e.g. "November – March". */
  label: string;
  /** Short month range label, e.g. "Nov–Mar". */
  shortLabel: string;
  /** Months (1–12) covered by this schedule. */
  months: readonly number[];
  /** Minutes from midnight in Asia/Karachi. */
  startMinutes: number;
  endMinutes: number;
  startLabel: string;
  endLabel: string;
  durationHours: number;
};

/**
 * K-Electric (Karachi) Time-of-Use peak hours.
 *
 * November – March: 6:00 PM – 10:00 PM
 * April – October:   6:30 PM – 10:30 PM
 *
 * Times are Pakistan Standard Time (UTC+5, Asia/Karachi).
 */
export const PEAK_SEASONS: readonly PeakSeason[] = [
  {
    id: "nov-mar",
    label: "November – March",
    shortLabel: "Nov–Mar",
    months: [11, 12, 1, 2, 3],
    startMinutes: 18 * 60,
    endMinutes: 22 * 60,
    startLabel: "6:00 PM",
    endLabel: "10:00 PM",
    durationHours: 4,
  },
  {
    id: "apr-oct",
    label: "April – October",
    shortLabel: "Apr–Oct",
    months: [4, 5, 6, 7, 8, 9, 10],
    startMinutes: 18 * 60 + 30,
    endMinutes: 22 * 60 + 30,
    startLabel: "6:30 PM",
    endLabel: "10:30 PM",
    durationHours: 4,
  },
];

export const PEAK_HOURS_NOTE =
  "During these 4 hours, electricity units are charged at a higher rate for eligible Time-of-Use (ToU) connections.";

export const PEAK_HOURS_SOURCE_LABEL = "Karachi · K-Electric";

/** The season that applies to a given month (1 = January … 12 = December). */
export function getPeakSeasonForMonth(month: number): PeakSeason {
  return month >= 4 && month <= 10 ? PEAK_SEASONS[1] : PEAK_SEASONS[0];
}

export function formatPeakWindow(season: PeakSeason): string {
  return `${season.startLabel} – ${season.endLabel}`;
}

export type KarachiTimeParts = {
  year: number;
  /** 1–12 */
  month: number;
  day: number;
  /** 0–23 */
  hour: number;
  minute: number;
};

const karachiPartsFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: KARACHI_TIME_ZONE,
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "numeric",
  minute: "numeric",
  hourCycle: "h23",
});

/** Wall-clock date and time in Karachi, regardless of the server's time zone. */
export function getKarachiTimeParts(date: Date = new Date()): KarachiTimeParts {
  const parts = karachiPartsFormatter.formatToParts(date);
  const read = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value ?? 0);

  return {
    year: read("year"),
    month: read("month"),
    day: read("day"),
    // Some ICU builds emit "24" at midnight even with h23.
    hour: read("hour") % 24,
    minute: read("minute"),
  };
}

export type KarachiPeakInfo = {
  season: PeakSeason;
  parts: KarachiTimeParts;
  minutesSinceMidnight: number;
  isPeak: boolean;
};

/** Current peak-window state in Karachi. */
export function getKarachiPeakInfo(now: Date = new Date()): KarachiPeakInfo {
  const parts = getKarachiTimeParts(now);
  const season = getPeakSeasonForMonth(parts.month);
  const minutesSinceMidnight = parts.hour * 60 + parts.minute;
  const isPeak =
    minutesSinceMidnight >= season.startMinutes &&
    minutesSinceMidnight < season.endMinutes;

  return {
    season,
    parts,
    minutesSinceMidnight,
    isPeak,
  };
}
