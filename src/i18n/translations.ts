import { LanguageMode } from '../types/transit';

export interface BilingualText {
  fr: string;
  adlam: string;
}

export const TRANSLATIONS = {
  appName: {
    fr: 'keekeeje',
    adlam: '𞤳𞤫𞥅𞤳𞤫𞥅𞤶𞤫',
  },
  tagline: {
    fr: 'Bus en temps réel · Montreuil – Bobigny',
    adlam: '𞤄𞤵𞤧𞤵𞥅𞤶𞤭 𞤸𞤢𞤲𞤣𞤫 𞤲𞤭𞥅 · 𞤃𞤮𞤲𞤼𞤫𞤪𞤮𞤴 – 𞤄𞤮𞤦𞤭𞤻𞤭',
  },
  navLive: {
    fr: 'Temps réel',
    adlam: '𞤖𞤢𞤲𞤣𞤫 𞤲𞤭𞥅',
  },
  navRoute: {
    fr: 'Itinéraire',
    adlam: '𞤂𞤢𞥄𞤱𞤮𞤤 𞤲𞤺𞤮𞤤',
  },
  navTimetable: {
    fr: 'Horaires',
    adlam: '𞤏𞤢𞤳𞤼𞤵𞥅𞤶𞤭',
  },
  navAlerts: {
    fr: 'Alertes',
    adlam: '𞤚𞤭𞤲𞤲𞤮𞤪𞤯𞤫',
  },
  addLineCta: {
    fr: 'Ajouter ligne',
    adlam: '𞤄𞤫𞤴𞤣𞤵 𞤤𞤢𞥄𞤱𞤮𞤤',
  },
  direction: {
    fr: 'Direction',
    adlam: '𞤖𞤵𞥅𞤪𞤢𞤲𞤣𞤫',
  },
  flipDirection: {
    fr: 'Inverser le sens',
    adlam: '𞤏𞤢𞤴𞤤𞤵 𞤸𞤵𞥅𞤪𞤢𞤲𞤣𞤫',
  },
  selectedStop: {
    fr: 'Arrêt sélectionné',
    adlam: '𞤁𞤢𞤪𞤮𞤪𞤣𞤫 𞤧𞤵𞤩𞤢𞥄𞤲𞤣𞤫',
  },
  nearbyStops: {
    fr: 'Arrêts de la ligne',
    adlam: '𞤁𞤢𞤪𞤮𞤪𞤯𞤫 𞤤𞤢𞥄𞤱𞤮𞤤 𞤲𞤺𞤮𞤤',
  },
  nextDepartures: {
    fr: 'Prochains passages',
    adlam: '𞤄𞤵𞤧𞤵𞥅𞤶𞤭 𞤺𞤢𞤪𞤮𞥅𞤶𞤭',
  },
  minutesShort: {
    fr: 'min',
    adlam: '𞤸𞤮𞤶',
  },
  approaching: {
    fr: "À l'approche",
    adlam: '𞤐𞤺𞤮 𞤩𞤢𞤣𞤭𞥅',
  },
  atStop: {
    fr: 'À quai',
    adlam: '𞤐𞤺𞤮 𞤶𞤮𞤼𞤼𞤭𞥅',
  },
  liveSignal: {
    fr: 'Temps réel GPS',
    adlam: '𞤔𞤮𞥅𞤲𞤭-𞤶𞤮𞥅𞤲𞤭 GPS',
  },
  startGo: {
    fr: 'Démarrer GO',
    adlam: '𞤆𞤵𞤯𞤯𞤮 GO',
  },
  stopGo: {
    fr: 'Arrêter GO',
    adlam: '𞤁𞤢𞤪𞤲𞤵 GO',
  },
  goActiveTitle: {
    fr: 'Accompagnement GO actif',
    adlam: '𞤒𞤢𞥄𞤣𞤵 GO 𞤭𞤲𞤢 𞤺𞤮𞤤𞤤𞤢',
  },
  leaveIn: {
    fr: 'Partez dans',
    adlam: '𞤁𞤭𞤤𞤤𞤵 𞤲𞤣𞤫𞤪',
  },
  walkTime: {
    fr: 'à pied',
    adlam: '𞤫 𞤳𞤮𞤴𞤯𞤫',
  },
  destinationStop: {
    fr: 'Arrêt de descente',
    adlam: '𞤁𞤢𞤪𞤮𞤪𞤣𞤫 𞤶𞤭𞤨𞤨𞤮𞤪𞤣𞤫',
  },
  stopsRemaining: {
    fr: 'arrêts restants',
    adlam: '𞤣𞤢𞤪𞤮𞤪𞤯𞤫 𞤸𞤫𞤣𞤣𞤭𞥅𞤯𞤫',
  },
  createAlert: {
    fr: 'Créer une alerte précise',
    adlam: '𞤚𞤢𞤺𞤵 𞤼𞤭𞤲𞤲𞤮𞤪𞤫 𞤤𞤢𞥄𞤩𞤵𞤲𞤣𞤫',
  },
  notifyMeBefore: {
    fr: 'M’avertir avant le passage',
    adlam: '𞤚𞤭𞤲𞤲𞤮𞤪 𞤢𞤥 𞤢𞤣𞤮 𞤦𞤵𞤧 𞤢𞤪𞤣𞤫',
  },
  testNotification: {
    fr: 'Tester la notification',
    adlam: '𞤐𞤣𞤢𞥄𞤪𞤼𞤵 𞤼𞤭𞤲𞤲𞤮𞤪𞤫',
  },
  enablePush: {
    fr: 'Activer alertes navigateur',
    adlam: '𞤖𞤵𞤩𞤲𞤵 𞤼𞤭𞤲𞤲𞤮𞤪𞤯𞤫 𞤲𞤺𞤢𞥄𞤪𞤭',
  },
  pushEnabled: {
    fr: 'Alertes navigateur actives',
    adlam: '𞤚𞤭𞤲𞤲𞤮𞤪𞤯𞤫 𞤭𞤲𞤢 𞤳𞤵𞤩𞤭',
  },
  soundAlert: {
    fr: 'Signal sonore',
    adlam: '𞤖𞤮𞥅𞤤𞤮 𞤼𞤭𞤲𞤲𞤮𞤪𞤫',
  },
  schedulePeriod: {
    fr: 'Période',
    adlam: '𞤔𞤢𞤥𞤢𞥄𞤲𞤵',
  },
  dayType: {
    fr: 'Jour',
    adlam: '𞤙𞤢𞤤𞤲𞤣𞤫',
  },
  firstDeparture: {
    fr: 'Premier départ',
    adlam: '𞤁𞤭𞤤𞤤𞤵𞤺𞤮𞤤 𞤢𞤪𞤢𞤲𞤮𞤤',
  },
  lastDeparture: {
    fr: 'Dernier départ',
    adlam: '𞤁𞤭𞤤𞤤𞤵𞤺𞤮𞤤 𞤧𞤢𞤳𞤳𞤭𞤼𞤮𞤤',
  },
  headwayTitle: {
    fr: 'Fréquence de passage',
    adlam: '𞤇𞤫𞤴𞤣𞤢𞤪𞤭 𞤶𞤢𞤸𞤵𞤺𞤮𞤤',
  },
  connections: {
    fr: 'Correspondances',
    adlam: '𞤔𞤮𞤳𞤳𞤮𞤲𞤣𞤭𞤪𞤮𞥅𞤶𞤭',
  },
  accessibleUFR: {
    fr: 'Accessible UFR',
    adlam: '𞤐𞤢𞥄𞤼𞤵𞤺𞤮𞤤 UFR',
  },
  notAccessibleUFR: {
    fr: 'Arrêt non accessible aux UFR',
    adlam: '𞤁𞤢𞤪𞤮𞤪𞤣𞤫 𞤢𞤤𞤢𞥄 𞤤𞤢𞥄𞤱𞤮𞤤 UFR',
  },
  searchStopPlaceholder: {
    fr: 'Rechercher un arrêt ou une ligne…',
    adlam: '𞤁𞤢𞤩𞥆𞤭𞤼 𞤣𞤢𞤪𞤮𞤪𞤣𞤫 𞤱𞤢𞤤𞥆𞤢 𞤤𞤢𞥄𞤱𞤮𞤤…',
  },
  save: {
    fr: 'Enregistrer',
    adlam: '𞤃𞤮𞥅𞤬𞤼𞤵',
  },
  cancel: {
    fr: 'Annuler',
    adlam: '𞤄𞤮𞤪𞤼𞤵',
  },
  activeAlerts: {
    fr: 'Alertes programmées',
    adlam: '𞤚𞤭𞤲𞤲𞤮𞤪𞤯𞤫 𞤲𞤣𞤢𞤪𞤢𞥄𞤯𞤫',
  },
  recentNotifications: {
    fr: 'Historique des notifications',
    adlam: '𞤚𞤭𞤲𞤲𞤮𞤪𞤯𞤫 𞤩𞤫𞤲𞤲𞤵𞤯𞤫',
  },
  allLines: {
    fr: 'Toutes les lignes',
    adlam: '𞤂𞤢𞥄𞤦𞤭 𞤳𞤢𞤤𞤢',
  },
  busCountOnRoute: {
    fr: 'bus en circulation',
    adlam: '𞤦𞤵𞤧𞤵𞥅𞤶𞤭 𞤭𞤲𞤢 𞤶𞤢𞤸𞤢',
  },
  whereGoing: {
    fr: 'Où allez-vous ?',
    adlam: '𞤖𞤮𞤼𞤮 𞤲𞤶𞤢𞤸𞤢𞤼𞤢𞥄 ?',
  },
  departureStop: {
    fr: 'Arrêt de départ',
    adlam: '𞤁𞤢𞤪𞤮𞤪𞤣𞤫 𞤣𞤭𞤤𞤤𞤵𞤺𞤮𞤤',
  },
  destinationSearch: {
    fr: 'Arrêt de destination',
    adlam: '𞤁𞤢𞤪𞤮𞤪𞤣𞤫 𞤶𞤮𞤼𞤼𞤮𞤪𞤣𞤫',
  },
  swapStops: {
    fr: 'Inverser départ et destination',
    adlam: '𞤏𞤢𞤴𞤤𞤵 𞤣𞤭𞤤𞤤𞤵𞤺𞤮𞤤 𞤫 𞤶𞤮𞤼𞤼𞤮𞤪𞤣𞤫',
  },
  estimatedArrival: {
    fr: 'Arrivée estimée',
    adlam: '𞤔𞤮𞤼𞤼𞤢𞤤 𞤲𞤺𞤢𞤤',
  },
  directTrip: {
    fr: 'Trajet direct',
    adlam: '𞤂𞤢𞥄𞤱𞤮𞤤 𞤺𞤮𞥅𞤼𞤮𞤤',
  },
  transferTrip: {
    fr: '1 correspondance',
    adlam: '𞤔𞤮𞤳𞤳𞤮𞤲𞤣𞤭𞤪𞤮 1',
  },
} as const;

export function pickText(
  item: BilingualText,
  lang: LanguageMode
): { primary: string; secondary?: string; isPrimaryAdlam: boolean } {
  if (lang === 'fr') {
    return { primary: item.fr, isPrimaryAdlam: false };
  }
  if (lang === 'adlam') {
    return { primary: toAdlamDigits(item.adlam), isPrimaryAdlam: true };
  }
  return { primary: item.fr, secondary: item.adlam, isPrimaryAdlam: false };
}

const ADLAM_DIGITS = ['𞥐', '𞥑', '𞥒', '𞥓', '𞥔', '𞥕', '𞥖', '𞥗', '𞥘', '𞥙'];

export function toAdlamDigits(value: string | number): string {
  return String(value).replace(/[0-9]/g, (d) => ADLAM_DIGITS[Number(d)] ?? d);
}

export function formatNum(value: string | number, lang: LanguageMode): string {
  return lang === 'adlam' ? toAdlamDigits(value) : String(value);
}
