import {
  BusLine,
  DayCategory,
  DirectionIndex,
  HeadwaySlot,
  LiveDeparture,
  LiveVehicle,
  SeasonPeriod,
} from '../types/transit';

export const LINE_322: BusLine = {
  id: 'ratp-322',
  number: '322',
  name: 'Mairie de Montreuil ↔ Bobigny – Pablo Picasso',
  operator: 'RATP',
  fareZone: 'Zone 3',
  color: '#62B5CE',
  textColor: '#0B2530',
  directions: ['Bobigny – Pablo Picasso', 'Mairie de Montreuil'],
  stops: [
    {
      id: '322-mairie-montreuil',
      name: 'Mairie de Montreuil',
      city: 'Montreuil',
      mapX: 18,
      mapY: 88,
      minutesFromStart: 0,
      accessibleUFR: true,
      landmark: 'Hôtel de Ville · Rue Franklin',
      connections: [
        { type: 'metro', code: 'M9', color: '#B6BD00', textColor: '#111827' },
        { type: 'bus', code: '102', color: '#E17000', textColor: '#FFFFFF' },
        { type: 'bus', code: '115', color: '#0064B0', textColor: '#FFFFFF' },
        { type: 'bus', code: '121', color: '#00A88F', textColor: '#FFFFFF' },
        { type: 'bus', code: '122', color: '#6E491E', textColor: '#FFFFFF' },
        { type: 'bus', code: '129', color: '#D52B1E', textColor: '#FFFFFF' },
        { type: 'bus', code: '202', color: '#827A00', textColor: '#FFFFFF' },
      ],
    },
    {
      id: '322-place-mitterrand',
      name: 'Place François Mitterrand',
      city: 'Montreuil',
      mapX: 22,
      mapY: 83,
      minutesFromStart: 1,
      accessibleUFR: false,
      accessibilityNote: 'Arrêt non accessible aux UFR (direction Montreuil)',
      landmark: 'Bd Paul Vaillant-Couturier',
    },
    {
      id: '322-victor-beausse',
      name: 'Victor Beausse',
      city: 'Montreuil',
      mapX: 25,
      mapY: 78,
      minutesFromStart: 2,
      accessibleUFR: true,
      landmark: 'Lycée Jean Jaurès',
    },
    {
      id: '322-berlioz',
      name: 'Berlioz',
      city: 'Montreuil',
      mapX: 27,
      mapY: 73,
      minutesFromStart: 3,
      accessibleUFR: true,
      landmark: 'Bd Henri Barbusse · A3',
    },
    {
      id: '322-alexandre-dumas',
      name: 'Alexandre Dumas',
      city: 'Montreuil',
      mapX: 30,
      mapY: 68,
      minutesFromStart: 5,
      accessibleUFR: false,
      accessibilityNote: 'Arrêt non accessible aux UFR',
      landmark: 'Bd Édouard Branly',
    },
    {
      id: '322-benfleet',
      name: 'Benfleet',
      city: 'Montreuil',
      mapX: 33,
      mapY: 64,
      minutesFromStart: 6,
      accessibleUFR: true,
      landmark: 'Rue Benfleet',
    },
    {
      id: '322-trois-communes',
      name: 'Trois Communes',
      city: 'Montreuil',
      mapX: 37,
      mapY: 59,
      minutesFromStart: 8,
      accessibleUFR: false,
      accessibilityNote: 'Arrêt non accessible aux UFR',
      landmark: 'Carrefour Montreuil · Romainville · Noisy',
    },
    {
      id: '322-fort-de-noisy',
      name: 'Fort de Noisy',
      city: 'Romainville',
      mapX: 43,
      mapY: 54,
      minutesFromStart: 10,
      accessibleUFR: false,
      accessibilityNote: 'Arrêt non accessible aux UFR',
      landmark: 'Fort de Noisy · Av. P. Kerautret',
    },
    {
      id: '322-romainville-carnot',
      name: 'Romainville – Carnot',
      city: 'Romainville',
      mapX: 49,
      mapY: 48,
      minutesFromStart: 13,
      accessibleUFR: true,
      landmark: 'Place Carnot · Église St-Germain',
      connections: [
        { type: 'metro', code: 'M11', color: '#704B1C', textColor: '#FFFFFF' },
        { type: 'bus', code: '105', color: '#0064B0', textColor: '#FFFFFF' },
        { type: 'bus', code: '129', color: '#D52B1E', textColor: '#FFFFFF' },
        { type: 'bus', code: '318', color: '#00A88F', textColor: '#FFFFFF' },
      ],
    },
    {
      id: '322-rue-du-parc',
      name: 'Rue du Parc',
      city: 'Romainville',
      mapX: 54,
      mapY: 43,
      minutesFromStart: 15,
      accessibleUFR: true,
      landmark: 'Parc Communal',
    },
    {
      id: '322-jura',
      name: 'Jura',
      city: 'Romainville',
      mapX: 58,
      mapY: 39,
      minutesFromStart: 16,
      accessibleUFR: true,
      landmark: 'Rue de la République',
    },
    {
      id: '322-vaillant-couturier',
      name: 'Rue du Parc – Vaillant-Couturier',
      city: 'Romainville',
      mapX: 62,
      mapY: 35,
      minutesFromStart: 18,
      accessibleUFR: true,
    },
    {
      id: '322-avenue-bobigny',
      name: 'Avenue de Bobigny',
      city: 'Noisy-le-Sec',
      mapX: 66,
      mapY: 31,
      minutesFromStart: 20,
      accessibleUFR: true,
      landmark: 'Parc · Noisy-le-Sec',
    },
    {
      id: '322-la-folie',
      name: 'La Folie',
      city: 'Noisy-le-Sec',
      mapX: 71,
      mapY: 26,
      minutesFromStart: 22,
      accessibleUFR: true,
      landmark: 'Canal de l’Ourcq',
    },
    {
      id: '322-jean-jaures',
      name: 'Jean Jaurès',
      city: 'Bobigny',
      mapX: 75,
      mapY: 22,
      minutesFromStart: 24,
      accessibleUFR: true,
      landmark: 'Avenue du Président · Cimetière',
    },
    {
      id: '322-karl-marx',
      name: 'Karl Marx',
      city: 'Bobigny',
      mapX: 79,
      mapY: 18,
      minutesFromStart: 25,
      accessibleUFR: true,
      landmark: 'Av. du Président Salvador Allende',
    },
    {
      id: '322-archives',
      name: 'Archives Départementales',
      city: 'Bobigny',
      mapX: 83,
      mapY: 15,
      minutesFromStart: 27,
      accessibleUFR: true,
      landmark: 'Préfecture · Palais de Justice',
    },
    {
      id: '322-centre-commercial',
      name: 'Centre Commercial',
      city: 'Bobigny',
      mapX: 87,
      mapY: 12,
      minutesFromStart: 28,
      accessibleUFR: true,
      landmark: 'Bobigny 2 · Marché',
    },
    {
      id: '322-bobigny-picasso',
      name: 'Bobigny – Pablo Picasso',
      city: 'Bobigny',
      mapX: 91,
      mapY: 9,
      minutesFromStart: 30,
      accessibleUFR: true,
      landmark: 'Terminus · Hôtel de Ville',
      connections: [
        { type: 'metro', code: 'M5', color: '#FF7E2E', textColor: '#111827' },
        { type: 'tram', code: 'T1', color: '#0064B0', textColor: '#FFFFFF' },
        { type: 'bus', code: '146', color: '#00A88F', textColor: '#FFFFFF' },
        { type: 'bus', code: '148', color: '#E17000', textColor: '#FFFFFF' },
        { type: 'bus', code: '234', color: '#6E491E', textColor: '#FFFFFF' },
        { type: 'bus', code: '251', color: '#D52B1E', textColor: '#FFFFFF' },
        { type: 'bus', code: '301', color: '#B6BD00', textColor: '#111827' },
        { type: 'bus', code: '303', color: '#827A00', textColor: '#FFFFFF' },
      ],
    },
  ],
  schedule: {
    seasons: {
      sept_juin: {
        labelFr: 'Septembre à Juin',
        labelAdlam: '𞤅𞤫𞤨𞤼𞤢𞤥𞤦𞤢𞤪 – 𞤔𞤵𞥅𞤴𞤫𞤲',
        firstLastByDir: [
          {
            lun_jeu: {
              first: '05:30',
              firstCarnot: '05:16',
              last: '00:38',
              lastNote: '00:46 en vacances scolaires',
            },
            vendredi: { first: '05:30', firstCarnot: '05:16', last: '01:38' },
            samedi: { first: '05:30', firstCarnot: '05:16', last: '01:38' },
            dimanche: { first: '06:45', firstCarnot: '06:33', last: '00:38' },
          },
          {
            lun_jeu: { first: '05:40', firstCarnot: '05:12', last: '01:01' },
            vendredi: { first: '05:40', firstCarnot: '05:12', last: '02:01' },
            samedi: { first: '05:40', firstCarnot: '05:12', last: '02:02' },
            dimanche: { first: '06:45', firstCarnot: '06:32', last: '01:02' },
          },
        ],
        headwaysByDir: [
          [
            {
              labelFr: 'avant 07:00',
              labelAdlam: '𞤢𞤣𞤮 07:00',
              startHour: 5,
              endHour: 7,
              headways: {
                lun_jeu: { min: 22, max: 24 },
                vendredi: { min: 22, max: 24 },
                samedi: { min: 23, max: 23 },
                dimanche: null,
              },
            },
            {
              labelFr: '07:00 à 10:00',
              labelAdlam: '07:00 – 10:00',
              startHour: 7,
              endHour: 10,
              headways: {
                lun_jeu: { min: 16, max: 17 },
                vendredi: { min: 16, max: 17 },
                samedi: { min: 24, max: 25 },
                dimanche: { min: 30, max: 30 },
              },
            },
            {
              labelFr: '10:00 à 16:00',
              labelAdlam: '10:00 – 16:00',
              startHour: 10,
              endHour: 16,
              headways: {
                lun_jeu: { min: 16, max: 17 },
                vendredi: { min: 16, max: 17 },
                samedi: { min: 21, max: 26 },
                dimanche: { min: 23, max: 31 },
              },
            },
            {
              labelFr: '16:00 à 19:00',
              labelAdlam: '16:00 – 19:00',
              startHour: 16,
              endHour: 19,
              headways: {
                lun_jeu: { min: 16, max: 18 },
                vendredi: { min: 16, max: 18 },
                samedi: { min: 21, max: 21 },
                dimanche: { min: 22, max: 22 },
              },
            },
            {
              labelFr: '19:00 à 21:00',
              labelAdlam: '19:00 – 21:00',
              startHour: 19,
              endHour: 21,
              headways: {
                lun_jeu: { min: 18, max: 19 },
                vendredi: { min: 18, max: 19 },
                samedi: { min: 21, max: 22 },
                dimanche: { min: 23, max: 23 },
              },
            },
            {
              labelFr: 'après 21:00',
              labelAdlam: '𞤩𞤢𞥄𞤱𞤮 21:00',
              startHour: 21,
              endHour: 26,
              headways: {
                lun_jeu: { min: 21, max: 24 },
                vendredi: { min: 22, max: 30 },
                samedi: { min: 20, max: 26 },
                dimanche: { min: 23, max: 24 },
              },
            },
          ],
          [
            {
              labelFr: 'avant 07:00',
              labelAdlam: '𞤢𞤣𞤮 07:00',
              startHour: 5,
              endHour: 7,
              headways: {
                lun_jeu: { min: 20, max: 20 },
                vendredi: { min: 20, max: 20 },
                samedi: { min: 25, max: 25 },
                dimanche: null,
              },
            },
            {
              labelFr: '07:00 à 10:00',
              labelAdlam: '07:00 – 10:00',
              startHour: 7,
              endHour: 10,
              headways: {
                lun_jeu: { min: 16, max: 17 },
                vendredi: { min: 16, max: 17 },
                samedi: { min: 25, max: 25 },
                dimanche: { min: 30, max: 30 },
              },
            },
            {
              labelFr: '10:00 à 16:00',
              labelAdlam: '10:00 – 16:00',
              startHour: 10,
              endHour: 16,
              headways: {
                lun_jeu: { min: 16, max: 17 },
                vendredi: { min: 16, max: 17 },
                samedi: { min: 23, max: 25 },
                dimanche: { min: 23, max: 31 },
              },
            },
            {
              labelFr: '16:00 à 19:00',
              labelAdlam: '16:00 – 19:00',
              startHour: 16,
              endHour: 19,
              headways: {
                lun_jeu: { min: 17, max: 19 },
                vendredi: { min: 17, max: 19 },
                samedi: { min: 20, max: 20 },
                dimanche: { min: 21, max: 22 },
              },
            },
            {
              labelFr: '19:00 à 21:00',
              labelAdlam: '19:00 – 21:00',
              startHour: 19,
              endHour: 21,
              headways: {
                lun_jeu: { min: 19, max: 20 },
                vendredi: { min: 19, max: 20 },
                samedi: { min: 20, max: 20 },
                dimanche: { min: 22, max: 23 },
              },
            },
            {
              labelFr: 'après 21:00',
              labelAdlam: '𞤩𞤢𞥄𞤱𞤮 21:00',
              startHour: 21,
              endHour: 26,
              headways: {
                lun_jeu: { min: 21, max: 24 },
                vendredi: { min: 22, max: 30 },
                samedi: { min: 20, max: 26 },
                dimanche: { min: 22, max: 24 },
              },
            },
          ],
        ],
      },
      juillet: {
        labelFr: 'Juillet',
        labelAdlam: '𞤔𞤵𞥅𞤴𞤫𞤼',
        firstLastByDir: [
          {
            lun_jeu: { first: '05:30', firstCarnot: '05:16', last: '00:38' },
            vendredi: { first: '05:30', firstCarnot: '05:16', last: '01:38' },
            samedi: { first: '05:30', firstCarnot: '05:16', last: '01:38' },
            dimanche: { first: '06:45', firstCarnot: '06:33', last: '00:38' },
          },
          {
            lun_jeu: { first: '05:45', firstCarnot: '05:15', last: '00:59' },
            vendredi: { first: '05:45', firstCarnot: '05:12', last: '01:59' },
            samedi: { first: '05:40', firstCarnot: '05:12', last: '02:00' },
            dimanche: { first: '06:45', firstCarnot: '06:33', last: '00:59' },
          },
        ],
        headwaysByDir: [
          [
            {
              labelFr: 'avant 07:00',
              labelAdlam: '𞤢𞤣𞤮 07:00',
              startHour: 5,
              endHour: 7,
              headways: {
                lun_jeu: { min: 25, max: 25 },
                vendredi: { min: 25, max: 25 },
                samedi: { min: 20, max: 20 },
                dimanche: null,
              },
            },
            {
              labelFr: '07:00 à 10:00',
              labelAdlam: '07:00 – 10:00',
              startHour: 7,
              endHour: 10,
              headways: {
                lun_jeu: { min: 19, max: 19 },
                vendredi: { min: 19, max: 19 },
                samedi: { min: 19, max: 20 },
                dimanche: { min: 27, max: 28 },
              },
            },
            {
              labelFr: '10:00 à 16:00',
              labelAdlam: '10:00 – 16:00',
              startHour: 10,
              endHour: 16,
              headways: {
                lun_jeu: { min: 22, max: 23 },
                vendredi: { min: 22, max: 23 },
                samedi: { min: 19, max: 21 },
                dimanche: { min: 27, max: 30 },
              },
            },
            {
              labelFr: '16:00 à 19:00',
              labelAdlam: '16:00 – 19:00',
              startHour: 16,
              endHour: 19,
              headways: {
                lun_jeu: { min: 16, max: 16 },
                vendredi: { min: 16, max: 16 },
                samedi: { min: 18, max: 20 },
                dimanche: { min: 24, max: 24 },
              },
            },
            {
              labelFr: '19:00 à 21:00',
              labelAdlam: '19:00 – 21:00',
              startHour: 19,
              endHour: 21,
              headways: {
                lun_jeu: { min: 17, max: 20 },
                vendredi: { min: 17, max: 20 },
                samedi: { min: 20, max: 21 },
                dimanche: { min: 23, max: 24 },
              },
            },
            {
              labelFr: 'après 21:00',
              labelAdlam: '𞤩𞤢𞥄𞤱𞤮 21:00',
              startHour: 21,
              endHour: 26,
              headways: {
                lun_jeu: { min: 21, max: 24 },
                vendredi: { min: 21, max: 24 },
                samedi: { min: 21, max: 24 },
                dimanche: { min: 24, max: 24 },
              },
            },
          ],
          [
            {
              labelFr: 'avant 07:00',
              labelAdlam: '𞤢𞤣𞤮 07:00',
              startHour: 5,
              endHour: 7,
              headways: {
                lun_jeu: { min: 19, max: 20 },
                vendredi: { min: 19, max: 20 },
                samedi: { min: 20, max: 20 },
                dimanche: null,
              },
            },
            {
              labelFr: '07:00 à 10:00',
              labelAdlam: '07:00 – 10:00',
              startHour: 7,
              endHour: 10,
              headways: {
                lun_jeu: { min: 19, max: 20 },
                vendredi: { min: 19, max: 20 },
                samedi: { min: 19, max: 19 },
                dimanche: { min: 27, max: 28 },
              },
            },
            {
              labelFr: '10:00 à 16:00',
              labelAdlam: '10:00 – 16:00',
              startHour: 10,
              endHour: 16,
              headways: {
                lun_jeu: { min: 21, max: 23 },
                vendredi: { min: 21, max: 23 },
                samedi: { min: 20, max: 21 },
                dimanche: { min: 27, max: 30 },
              },
            },
            {
              labelFr: '16:00 à 19:00',
              labelAdlam: '16:00 – 19:00',
              startHour: 16,
              endHour: 19,
              headways: {
                lun_jeu: { min: 16, max: 16 },
                vendredi: { min: 16, max: 16 },
                samedi: { min: 18, max: 20 },
                dimanche: { min: 23, max: 24 },
              },
            },
            {
              labelFr: '19:00 à 21:00',
              labelAdlam: '19:00 – 21:00',
              startHour: 19,
              endHour: 21,
              headways: {
                lun_jeu: { min: 16, max: 17 },
                vendredi: { min: 16, max: 17 },
                samedi: { min: 22, max: 22 },
                dimanche: { min: 24, max: 24 },
              },
            },
            {
              labelFr: 'après 21:00',
              labelAdlam: '𞤩𞤢𞥄𞤱𞤮 21:00',
              startHour: 21,
              endHour: 26,
              headways: {
                lun_jeu: { min: 20, max: 24 },
                vendredi: { min: 20, max: 24 },
                samedi: { min: 20, max: 24 },
                dimanche: { min: 23, max: 24 },
              },
            },
          ],
        ],
      },
      aout: {
        labelFr: 'Août',
        labelAdlam: '𞤓𞥅𞤼',
        firstLastByDir: [
          {
            lun_jeu: { first: '05:30', firstCarnot: '05:16', last: '00:38' },
            vendredi: { first: '05:30', firstCarnot: '05:16', last: '01:38' },
            samedi: { first: '05:30', firstCarnot: '05:16', last: '01:38' },
            dimanche: { first: '06:45', firstCarnot: '06:33', last: '00:38' },
          },
          {
            lun_jeu: { first: '05:40', firstCarnot: '05:12', last: '01:00' },
            vendredi: { first: '05:40', firstCarnot: '05:12', last: '02:00' },
            samedi: { first: '05:40', firstCarnot: '05:12', last: '02:00' },
            dimanche: { first: '06:45', firstCarnot: '06:33', last: '00:59' },
          },
        ],
        headwaysByDir: [
          [
            {
              labelFr: 'avant 07:00',
              labelAdlam: '𞤢𞤣𞤮 07:00',
              startHour: 5,
              endHour: 7,
              headways: {
                lun_jeu: { min: 21, max: 21 },
                vendredi: { min: 21, max: 21 },
                samedi: { min: 20, max: 20 },
                dimanche: null,
              },
            },
            {
              labelFr: '07:00 à 10:00',
              labelAdlam: '07:00 – 10:00',
              startHour: 7,
              endHour: 10,
              headways: {
                lun_jeu: { min: 21, max: 22 },
                vendredi: { min: 21, max: 22 },
                samedi: { min: 19, max: 20 },
                dimanche: { min: 27, max: 28 },
              },
            },
            {
              labelFr: '10:00 à 16:00',
              labelAdlam: '10:00 – 16:00',
              startHour: 10,
              endHour: 16,
              headways: {
                lun_jeu: { min: 21, max: 22 },
                vendredi: { min: 21, max: 22 },
                samedi: { min: 19, max: 21 },
                dimanche: { min: 27, max: 30 },
              },
            },
            {
              labelFr: '16:00 à 19:00',
              labelAdlam: '16:00 – 19:00',
              startHour: 16,
              endHour: 19,
              headways: {
                lun_jeu: { min: 21, max: 22 },
                vendredi: { min: 21, max: 22 },
                samedi: { min: 18, max: 20 },
                dimanche: { min: 24, max: 24 },
              },
            },
            {
              labelFr: '19:00 à 21:00',
              labelAdlam: '19:00 – 21:00',
              startHour: 19,
              endHour: 21,
              headways: {
                lun_jeu: { min: 21, max: 22 },
                vendredi: { min: 21, max: 22 },
                samedi: { min: 20, max: 21 },
                dimanche: { min: 23, max: 24 },
              },
            },
            {
              labelFr: 'après 21:00',
              labelAdlam: '𞤩𞤢𞥄𞤱𞤮 21:00',
              startHour: 21,
              endHour: 26,
              headways: {
                lun_jeu: { min: 22, max: 24 },
                vendredi: { min: 21, max: 22 },
                samedi: { min: 21, max: 24 },
                dimanche: { min: 24, max: 24 },
              },
            },
          ],
          [
            {
              labelFr: 'avant 07:00',
              labelAdlam: '𞤢𞤣𞤮 07:00',
              startHour: 5,
              endHour: 7,
              headways: {
                lun_jeu: { min: 21, max: 21 },
                vendredi: { min: 21, max: 21 },
                samedi: { min: 20, max: 20 },
                dimanche: null,
              },
            },
            {
              labelFr: '07:00 à 10:00',
              labelAdlam: '07:00 – 10:00',
              startHour: 7,
              endHour: 10,
              headways: {
                lun_jeu: { min: 21, max: 22 },
                vendredi: { min: 21, max: 22 },
                samedi: { min: 19, max: 19 },
                dimanche: { min: 27, max: 28 },
              },
            },
            {
              labelFr: '10:00 à 16:00',
              labelAdlam: '10:00 – 16:00',
              startHour: 10,
              endHour: 16,
              headways: {
                lun_jeu: { min: 21, max: 23 },
                vendredi: { min: 21, max: 23 },
                samedi: { min: 20, max: 21 },
                dimanche: { min: 27, max: 30 },
              },
            },
            {
              labelFr: '16:00 à 19:00',
              labelAdlam: '16:00 – 19:00',
              startHour: 16,
              endHour: 19,
              headways: {
                lun_jeu: { min: 21, max: 22 },
                vendredi: { min: 21, max: 22 },
                samedi: { min: 18, max: 20 },
                dimanche: { min: 23, max: 24 },
              },
            },
            {
              labelFr: '19:00 à 21:00',
              labelAdlam: '19:00 – 21:00',
              startHour: 19,
              endHour: 21,
              headways: {
                lun_jeu: { min: 21, max: 21 },
                vendredi: { min: 21, max: 21 },
                samedi: { min: 22, max: 22 },
                dimanche: { min: 24, max: 24 },
              },
            },
            {
              labelFr: 'après 21:00',
              labelAdlam: '𞤩𞤢𞥄𞤱𞤮 21:00',
              startHour: 21,
              endHour: 26,
              headways: {
                lun_jeu: { min: 21, max: 22 },
                vendredi: { min: 21, max: 22 },
                samedi: { min: 20, max: 24 },
                dimanche: { min: 23, max: 24 },
              },
            },
          ],
        ],
      },
      vacances: {
        labelFr: 'Vacances scolaires',
        labelAdlam: '𞤊𞤮𞤱𞤼𞤫𞤪𞤫 𞤶𞤢𞤲𞤺𞤭𞤪𞤣𞤫',
        firstLastByDir: [
          {
            lun_jeu: { first: '05:30', firstCarnot: '05:16', last: '00:46' },
            vendredi: { first: '05:30', firstCarnot: '05:16', last: '01:38' },
            samedi: { first: '05:30', firstCarnot: '05:16', last: '01:38' },
            dimanche: { first: '06:45', firstCarnot: '06:33', last: '00:38' },
          },
          {
            lun_jeu: { first: '05:40', firstCarnot: '05:12', last: '01:01' },
            vendredi: { first: '05:40', firstCarnot: '05:12', last: '02:01' },
            samedi: { first: '05:40', firstCarnot: '05:12', last: '02:02' },
            dimanche: { first: '06:45', firstCarnot: '06:32', last: '01:02' },
          },
        ],
        headwaysByDir: [
          [
            {
              labelFr: 'avant 07:00',
              labelAdlam: '𞤢𞤣𞤮 07:00',
              startHour: 5,
              endHour: 7,
              headways: {
                lun_jeu: { min: 22, max: 24 },
                vendredi: { min: 22, max: 24 },
                samedi: { min: 23, max: 23 },
                dimanche: null,
              },
            },
            {
              labelFr: '07:00 à 10:00',
              labelAdlam: '07:00 – 10:00',
              startHour: 7,
              endHour: 10,
              headways: {
                lun_jeu: { min: 16, max: 17 },
                vendredi: { min: 16, max: 17 },
                samedi: { min: 24, max: 25 },
                dimanche: { min: 30, max: 30 },
              },
            },
            {
              labelFr: '10:00 à 16:00',
              labelAdlam: '10:00 – 16:00',
              startHour: 10,
              endHour: 16,
              headways: {
                lun_jeu: { min: 16, max: 17 },
                vendredi: { min: 16, max: 17 },
                samedi: { min: 21, max: 26 },
                dimanche: { min: 23, max: 31 },
              },
            },
            {
              labelFr: '16:00 à 19:00',
              labelAdlam: '16:00 – 19:00',
              startHour: 16,
              endHour: 19,
              headways: {
                lun_jeu: { min: 16, max: 18 },
                vendredi: { min: 16, max: 18 },
                samedi: { min: 21, max: 21 },
                dimanche: { min: 22, max: 22 },
              },
            },
            {
              labelFr: '19:00 à 21:00',
              labelAdlam: '19:00 – 21:00',
              startHour: 19,
              endHour: 21,
              headways: {
                lun_jeu: { min: 18, max: 19 },
                vendredi: { min: 18, max: 19 },
                samedi: { min: 21, max: 22 },
                dimanche: { min: 23, max: 23 },
              },
            },
            {
              labelFr: 'après 21:00',
              labelAdlam: '𞤩𞤢𞥄𞤱𞤮 21:00',
              startHour: 21,
              endHour: 26,
              headways: {
                lun_jeu: { min: 21, max: 24 },
                vendredi: { min: 22, max: 30 },
                samedi: { min: 20, max: 26 },
                dimanche: { min: 23, max: 24 },
              },
            },
          ],
          [
            {
              labelFr: 'avant 07:00',
              labelAdlam: '𞤢𞤣𞤮 07:00',
              startHour: 5,
              endHour: 7,
              headways: {
                lun_jeu: { min: 21, max: 22 },
                vendredi: { min: 20, max: 20 },
                samedi: { min: 25, max: 25 },
                dimanche: null,
              },
            },
            {
              labelFr: '07:00 à 10:00',
              labelAdlam: '07:00 – 10:00',
              startHour: 7,
              endHour: 10,
              headways: {
                lun_jeu: { min: 16, max: 17 },
                vendredi: { min: 16, max: 17 },
                samedi: { min: 25, max: 25 },
                dimanche: { min: 30, max: 30 },
              },
            },
            {
              labelFr: '10:00 à 16:00',
              labelAdlam: '10:00 – 16:00',
              startHour: 10,
              endHour: 16,
              headways: {
                lun_jeu: { min: 16, max: 17 },
                vendredi: { min: 16, max: 17 },
                samedi: { min: 23, max: 25 },
                dimanche: { min: 23, max: 31 },
              },
            },
            {
              labelFr: '16:00 à 19:00',
              labelAdlam: '16:00 – 19:00',
              startHour: 16,
              endHour: 19,
              headways: {
                lun_jeu: { min: 17, max: 19 },
                vendredi: { min: 17, max: 19 },
                samedi: { min: 20, max: 20 },
                dimanche: { min: 21, max: 22 },
              },
            },
            {
              labelFr: '19:00 à 21:00',
              labelAdlam: '19:00 – 21:00',
              startHour: 19,
              endHour: 21,
              headways: {
                lun_jeu: { min: 19, max: 20 },
                vendredi: { min: 19, max: 20 },
                samedi: { min: 20, max: 20 },
                dimanche: { min: 22, max: 23 },
              },
            },
            {
              labelFr: 'après 21:00',
              labelAdlam: '𞤩𞤢𞥄𞤱𞤮 21:00',
              startHour: 21,
              endHour: 26,
              headways: {
                lun_jeu: { min: 21, max: 24 },
                vendredi: { min: 22, max: 30 },
                samedi: { min: 20, max: 26 },
                dimanche: { min: 22, max: 24 },
              },
            },
          ],
        ],
      },
    },
  },
};

/** Optional quick templates when user clicks "+ Ajouter ligne" */
export const SUGGESTED_RATP_TEMPLATES: Omit<BusLine, 'id' | 'isCustom'>[] = [
  {
    number: '143',
    name: 'La Courneuve – Aubervilliers RER ↔ Rosny-sous-Bois RER',
    operator: 'RATP',
    fareZone: 'Zone 3–4',
    color: '#0064B0',
    textColor: '#FFFFFF',
    directions: ['Rosny-sous-Bois RER', 'La Courneuve – Aubervilliers RER'],
    stops: [
      { id: '143-1', name: 'La Courneuve – Aubervilliers RER', city: 'La Courneuve', mapX: 16, mapY: 82, minutesFromStart: 0, accessibleUFR: true, connections: [{ type: 'rer', code: 'RER B', color: '#4B8ED4', textColor: '#FFFFFF' }] },
      { id: '143-2', name: 'Drancy – Avenir', city: 'Drancy', mapX: 34, mapY: 66, minutesFromStart: 10, accessibleUFR: true },
      { id: '143-3', name: 'Noisy-le-Sec RER', city: 'Noisy-le-Sec', mapX: 54, mapY: 50, minutesFromStart: 20, accessibleUFR: true, connections: [{ type: 'rer', code: 'RER E', color: '#C779B4', textColor: '#111827' }, { type: 'bus', code: '105', color: '#FF5A00', textColor: '#111827' }] },
      { id: '143-4', name: 'Rosny-Bois-Perrier RER', city: 'Rosny-sous-Bois', mapX: 72, mapY: 34, minutesFromStart: 28, accessibleUFR: true, connections: [{ type: 'metro', code: 'M11', color: '#704B1C', textColor: '#FFFFFF' }] },
      { id: '143-5', name: 'Rosny-sous-Bois RER', city: 'Rosny-sous-Bois', mapX: 86, mapY: 18, minutesFromStart: 35, accessibleUFR: true, connections: [{ type: 'rer', code: 'RER E', color: '#C779B4', textColor: '#111827' }] },
    ],
    customFrequency: {
      firstDeparture: '05:25',
      lastDeparture: '00:50',
      peakMinutes: 10,
      offPeakMinutes: 15,
      weekendMinutes: 20,
    },
  },
  {
    number: '145',
    name: 'Église de Pantin ↔ Cimetière de Villemomble',
    operator: 'RATP',
    fareZone: 'Zone 2–3',
    color: '#D52B1E',
    textColor: '#FFFFFF',
    directions: ['Cimetière de Villemomble', 'Église de Pantin'],
    stops: [
      { id: '145-1', name: 'Église de Pantin', city: 'Pantin', mapX: 18, mapY: 84, minutesFromStart: 0, accessibleUFR: true, connections: [{ type: 'metro', code: 'M5', color: '#FF7E2E', textColor: '#111827' }] },
      { id: '145-2', name: 'Raymond Queneau – Anatole France', city: 'Pantin', mapX: 34, mapY: 70, minutesFromStart: 6, accessibleUFR: true },
      { id: '145-3', name: 'Romainville – Carnot', city: 'Romainville', mapX: 52, mapY: 54, minutesFromStart: 13, accessibleUFR: true, connections: [{ type: 'bus', code: '322', color: '#62B5CE', textColor: '#0B2530' }] },
      { id: '145-4', name: 'Rosny-Bois-Perrier RER', city: 'Rosny-sous-Bois', mapX: 70, mapY: 36, minutesFromStart: 22, accessibleUFR: true, connections: [{ type: 'metro', code: 'M11', color: '#704B1C', textColor: '#FFFFFF' }] },
      { id: '145-5', name: 'Cimetière de Villemomble', city: 'Villemomble', mapX: 85, mapY: 18, minutesFromStart: 30, accessibleUFR: true },
    ],
    customFrequency: {
      firstDeparture: '05:35',
      lastDeparture: '00:45',
      peakMinutes: 12,
      offPeakMinutes: 18,
      weekendMinutes: 22,
    },
  },
];

export function getParisClockParts(date: Date): {
  hours: number;
  minutes: number;
  seconds: number;
  dayOfWeek: number; // 0 = Sun .. 6 = Sat
  monthIndex: number; // 0 = Jan .. 11 = Dec
  formattedTime: string;
} {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Paris',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      weekday: 'short',
      month: 'numeric',
      hour12: false,
    }).formatToParts(date);

    const getVal = (type: string) => parts.find((p) => p.type === type)?.value || '';
    const hours = Number(getVal('hour')) % 24;
    const minutes = Number(getVal('minute'));
    const seconds = Number(getVal('second'));
    const monthIndex = Math.max(0, Number(getVal('month')) - 1);
    const wd = getVal('weekday');
    const dayMap: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };
    const dayOfWeek = dayMap[wd] ?? date.getDay();

    return {
      hours,
      minutes,
      seconds,
      dayOfWeek,
      monthIndex,
      formattedTime: `${String(hours).padStart(2, '0')}:${String(minutes).padStart(
        2,
        '0'
      )}:${String(seconds).padStart(2, '0')}`,
    };
  } catch {
    return {
      hours: date.getHours(),
      minutes: date.getMinutes(),
      seconds: date.getSeconds(),
      dayOfWeek: date.getDay(),
      monthIndex: date.getMonth(),
      formattedTime: date.toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
    };
  }
}

export function detectSeasonPeriod(date: Date): SeasonPeriod {
  const { monthIndex } = getParisClockParts(date);
  if (monthIndex === 6) return 'juillet';
  if (monthIndex === 7) return 'aout';
  return 'sept_juin';
}

export function detectDayCategory(date: Date): DayCategory {
  const { dayOfWeek } = getParisClockParts(date);
  if (dayOfWeek === 0) return 'dimanche';
  if (dayOfWeek === 6) return 'samedi';
  if (dayOfWeek === 5) return 'vendredi';
  return 'lun_jeu';
}

function parseTimeToMinutes(hhmm: string, nightThresholdHour = 4): number {
  const [h, m] = hhmm.split(':').map(Number);
  // Treat early-morning hours as continuation of service day (24:xx..)
  const adjustedH = h < nightThresholdHour ? h + 24 : h;
  return adjustedH * 60 + m;
}

function formatClockMinutes(totalMinutes: number): string {
  const normalized = ((Math.floor(totalMinutes) % 1440) + 1440) % 1440;
  const h = Math.floor(normalized / 60);
  const m = normalized % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function getHeadwayInfoAtTime(
  line: BusLine,
  directionIndex: DirectionIndex,
  serviceMinute: number,
  season: SeasonPeriod,
  dayCat: DayCategory
): { avg: number; rangeText: string } {
  const hour = Math.floor(serviceMinute / 60);

  if (line.schedule) {
    const seasonData = line.schedule.seasons[season] ?? line.schedule.seasons.sept_juin;
    const slots: HeadwaySlot[] = seasonData.headwaysByDir[directionIndex] || [];
    const matched =
      slots.find((s) => hour >= s.startHour && hour < s.endHour) ||
      slots[slots.length - 1];
    if (matched) {
      const hw = matched.headways[dayCat] || matched.headways.lun_jeu;
      if (hw) {
        const rangeText =
          hw.min === hw.max ? `${hw.min}'` : `${hw.min}' à ${hw.max}'`;
        return {
          avg: Math.round((hw.min + hw.max) / 2),
          rangeText,
        };
      }
      return { avg: 30, rangeText: "30'" };
    }
  }

  if (line.customFrequency) {
    if (dayCat === 'samedi' || dayCat === 'dimanche') {
      const m = line.customFrequency.weekendMinutes;
      return { avg: m, rangeText: `${m}'` };
    }
    if ((hour >= 7 && hour < 10) || (hour >= 16 && hour < 19)) {
      const m = line.customFrequency.peakMinutes;
      return { avg: m, rangeText: `${m}'` };
    }
    const m = line.customFrequency.offPeakMinutes;
    return { avg: m, rangeText: `${m}'` };
  }

  return { avg: 18, rangeText: "18'" };
}

export function getServiceBoundsForLine(
  line: BusLine,
  directionIndex: DirectionIndex,
  season: SeasonPeriod,
  dayCat: DayCategory
): {
  first: string;
  firstCarnot?: string;
  last: string;
  lastNote?: string;
  firstMin: number;
  lastMin: number;
  firstCarnotMin?: number;
} {
  const nightThreshold = line.number.startsWith('N') ? 6 : 4;
  if (line.schedule) {
    const seasonData = line.schedule.seasons[season] ?? line.schedule.seasons.sept_juin;
    const fl =
      seasonData.firstLastByDir[directionIndex][dayCat] ||
      seasonData.firstLastByDir[directionIndex].lun_jeu || {
        first: '05:30',
        last: '00:38',
      };
    return {
      first: fl.first,
      firstCarnot: fl.firstCarnot,
      last: fl.last,
      lastNote: fl.lastNote,
      firstMin: parseTimeToMinutes(fl.first, nightThreshold),
      lastMin: parseTimeToMinutes(fl.last, nightThreshold),
      firstCarnotMin: fl.firstCarnot
        ? parseTimeToMinutes(fl.firstCarnot, nightThreshold)
        : undefined,
    };
  }
  const first = line.customFrequency?.firstDeparture || '05:30';
  const last = line.customFrequency?.lastDeparture || '00:45';
  return {
    first,
    last,
    firstMin: parseTimeToMinutes(first, nightThreshold),
    lastMin: parseTimeToMinutes(last, nightThreshold),
  };
}

interface ScheduledTrip {
  terminalMinute: number;
  headway: number;
  headwayRangeText: string;
  vehicleId: string;
  startsAtCarnot?: boolean;
  carnotDepartureMinute?: number;
}

/**
 * Generates exact PDF-faithful terminal departures:
 * - Exact First Departure (`firstMin`)
 * - Exact Early Carnot Departure (`firstCarnotMin`) when defined in the RATP PDF
 * - Intermediate trips spaced by the exact PDF headway slot
 * - Exact Last Departure (`lastMin`) pinned at the end of service
 * Zero invented jitter or artificial delays.
 */
function buildServiceDayDepartures(
  line: BusLine,
  directionIndex: DirectionIndex,
  season: SeasonPeriod,
  dayCat: DayCategory
): ScheduledTrip[] {
  const { firstMin, lastMin, firstCarnotMin } = getServiceBoundsForLine(
    line,
    directionIndex,
    season,
    dayCat
  );
  const departures: ScheduledTrip[] = [];

  // Add early partial trip starting directly at Romainville–Carnot (from PDF Page 1)
  if (firstCarnotMin !== undefined) {
    const carnotIdx = line.stops.findIndex((s) => s.id === '322-romainville-carnot');
    const carnotOffset =
      carnotIdx !== -1 ? getStopOffsetMinutes(line, carnotIdx, directionIndex) : 15;
    const hwInfo = getHeadwayInfoAtTime(
      line,
      directionIndex,
      firstCarnotMin,
      season,
      dayCat
    );
    departures.push({
      terminalMinute: firstCarnotMin - carnotOffset,
      headway: hwInfo.avg,
      headwayRangeText: hwInfo.rangeText,
      vehicleId: `${line.number}-${directionIndex === 0 ? 'A' : 'R'}00`,
      startsAtCarnot: true,
      carnotDepartureMinute: firstCarnotMin,
    });
  }

  // Daytime trips from firstMin up to ~21:30 (or full Noctilien window when firstMin >= 24h)
  const isNightService = firstMin >= 24 * 60;
  const eveningAnchorStart = isNightService ? lastMin : 21 * 60 + 30;
  let cursor = firstMin;
  let idx = 0;
  while (cursor < Math.min(lastMin - 30, eveningAnchorStart) && idx < 100) {
    const hwInfo = getHeadwayInfoAtTime(line, directionIndex, cursor, season, dayCat);
    departures.push({
      terminalMinute: cursor,
      headway: hwInfo.avg,
      headwayRangeText: hwInfo.rangeText,
      vehicleId: `${line.number}-${directionIndex === 0 ? 'A' : 'R'}${String(
        (idx % 9) + 1
      ).padStart(2, '0')}`,
    });
    cursor += hwInfo.avg;
    idx += 1;
  }

  // Late-evening trips anchored backward from exact PDF lastMin so final buses match RATP spacing (e.g. 00:14 -> 00:38)
  const lastDayTip = departures[departures.length - 1]?.terminalMinute ?? firstMin;
  const eveningTrips: number[] = [lastMin];
  let backCursor = lastMin;
  while (backCursor > lastDayTip + 18) {
    const hwInfo = getHeadwayInfoAtTime(
      line,
      directionIndex,
      Math.max(firstMin, backCursor - 24),
      season,
      dayCat
    );
    const prev = backCursor - hwInfo.avg;
    if (prev <= lastDayTip + Math.max(12, Math.floor(hwInfo.avg * 0.55))) {
      break;
    }
    eveningTrips.unshift(prev);
    backCursor = prev;
  }

  eveningTrips.forEach((tMin) => {
    const hwInfo = getHeadwayInfoAtTime(line, directionIndex, tMin, season, dayCat);
    departures.push({
      terminalMinute: tMin,
      headway: hwInfo.avg,
      headwayRangeText: hwInfo.rangeText,
      vehicleId: `${line.number}-${directionIndex === 0 ? 'A' : 'R'}${String(
        (idx % 9) + 1
      ).padStart(2, '0')}`,
    });
    idx += 1;
  });

  return departures;
}

export function getStopOffsetMinutes(
  line: BusLine,
  stopIndex: number,
  directionIndex: DirectionIndex
): number {
  const totalDuration = line.stops[line.stops.length - 1]?.minutesFromStart ?? 30;
  const stop = line.stops[stopIndex];
  if (!stop) return 0;
  return directionIndex === 0
    ? stop.minutesFromStart
    : Math.max(0, totalDuration - stop.minutesFromStart);
}

export function getLiveDeparturesForStop(
  line: BusLine,
  stopId: string,
  directionIndex: DirectionIndex,
  now: Date,
  season: SeasonPeriod,
  dayCat: DayCategory,
  count = 4,
  useParisTime = true
): LiveDeparture[] {
  const stopIdx = line.stops.findIndex((s) => s.id === stopId);
  if (stopIdx === -1) return [];

  const carnotIdx = line.stops.findIndex((s) => s.id === '322-romainville-carnot');
  const offsetMin = getStopOffsetMinutes(line, stopIdx, directionIndex);

  const paris = getParisClockParts(now);
  const h = useParisTime ? paris.hours : now.getHours();
  const m = useParisTime ? paris.minutes : now.getMinutes();
  const s = useParisTime ? paris.seconds : now.getSeconds();
  const nightThreshold = line.number.startsWith('N') ? 6 : 4;
  const rawSec = h * 3600 + m * 60 + s;
  const currentServiceSec = h < nightThreshold ? rawSec + 86400 : rawSec;

  const schedule = buildServiceDayDepartures(line, directionIndex, season, dayCat);
  const results: LiveDeparture[] = [];

  for (let i = 0; i < schedule.length; i++) {
    const trip = schedule[i];

    // If this is the early Carnot partial trip, it only serves stops from Carnot onward in the active direction
    if (trip.startsAtCarnot && carnotIdx !== -1) {
      const servesStop =
        directionIndex === 0 ? stopIdx >= carnotIdx : stopIdx <= carnotIdx;
      if (!servesStop) continue;
    }

    const arrivalMin = trip.terminalMinute + offsetMin;
    const arrivalSec = arrivalMin * 60;
    const diffSec = arrivalSec - currentServiceSec;

    if (diffSec >= -15) {
      const clampedSec = Math.max(0, diffSec);
      const minutesUntil = clampedSec / 60;

      results.push({
        id: `${line.id}-${directionIndex}-${stopId}-${arrivalMin}`,
        lineId: line.id,
        directionIndex,
        stopId,
        clockTime: formatClockMinutes(arrivalMin),
        minutesUntil,
        secondsUntil: Math.round(clampedSec),
        isLiveGPS: false,
        isCarnotEarlyDeparture: Boolean(trip.startsAtCarnot),
        vehicleId: trip.vehicleId,
        headwayMinutes: trip.headway,
        headwayRangeText: trip.headwayRangeText,
      });

      if (results.length >= count) break;
    }
  }

  // If fewer than `count` departures remain today, fill with next service day's first PDF departures
  if (results.length < count) {
    const nextDayCat: DayCategory =
      dayCat === 'dimanche'
        ? 'lun_jeu'
        : dayCat === 'samedi'
        ? 'dimanche'
        : dayCat === 'vendredi'
        ? 'samedi'
        : 'lun_jeu';
    const nextSchedule = buildServiceDayDepartures(line, directionIndex, season, nextDayCat);
    for (let i = 0; i < nextSchedule.length && results.length < count; i++) {
      const trip = nextSchedule[i];
      if (trip.startsAtCarnot && carnotIdx !== -1) {
        const servesStop =
          directionIndex === 0 ? stopIdx >= carnotIdx : stopIdx <= carnotIdx;
        if (!servesStop) continue;
      }

      const arrivalMin = trip.terminalMinute + offsetMin;
      const arrivalSec = (arrivalMin + 1440) * 60;
      const diffSec = arrivalSec - currentServiceSec;
      results.push({
        id: `${line.id}-${directionIndex}-${stopId}-next-${arrivalMin}`,
        lineId: line.id,
        directionIndex,
        stopId,
        clockTime: formatClockMinutes(arrivalMin),
        minutesUntil: diffSec / 60,
        secondsUntil: Math.round(diffSec),
        isLiveGPS: false,
        isCarnotEarlyDeparture: Boolean(trip.startsAtCarnot),
        vehicleId: trip.vehicleId,
        headwayMinutes: trip.headway,
        headwayRangeText: trip.headwayRangeText,
      });
    }
  }

  return results;
}

export function getLiveVehiclesOnLine(
  line: BusLine,
  now: Date,
  season: SeasonPeriod,
  dayCat: DayCategory,
  useParisTime = true
): LiveVehicle[] {
  const vehicles: LiveVehicle[] = [];
  const totalStops = line.stops.length;
  if (totalStops < 2) return vehicles;

  const totalDuration = line.stops[totalStops - 1].minutesFromStart || 30;
  const carnotIdx = line.stops.findIndex((s) => s.id === '322-romainville-carnot');

  const paris = getParisClockParts(now);
  const h = useParisTime ? paris.hours : now.getHours();
  const m = useParisTime ? paris.minutes : now.getMinutes();
  const s = useParisTime ? paris.seconds : now.getSeconds();
  const nightThreshold = line.number.startsWith('N') ? 6 : 4;
  const rawSec = h * 3600 + m * 60 + s;
  const currentServiceSec = h < nightThreshold ? rawSec + 86400 : rawSec;

  ([0, 1] as DirectionIndex[]).forEach((dir) => {
    const schedule = buildServiceDayDepartures(line, dir, season, dayCat);

    for (const trip of schedule) {
      const startSec = trip.terminalMinute * 60;
      const elapsedSec = currentServiceSec - startSec;
      const totalSec = totalDuration * 60;

      // For Carnot early trip, it is only on road from Carnot departure onward
      if (trip.startsAtCarnot && trip.carnotDepartureMinute !== undefined && carnotIdx !== -1) {
        const carnotStartSec = trip.carnotDepartureMinute * 60;
        if (currentServiceSec < carnotStartSec) continue;
      }

      if (elapsedSec >= 0 && elapsedSec <= totalSec) {
        const elapsedMin = elapsedSec / 60;

        let progress = 0;
        let nextStopIdx = dir === 0 ? totalStops - 1 : 0;
        let etaNextMin = 1;

        if (dir === 0) {
          for (let i = 0; i < totalStops - 1; i++) {
            const s0 = line.stops[i].minutesFromStart;
            const s1 = line.stops[i + 1].minutesFromStart;
            if (elapsedMin >= s0 && elapsedMin <= s1) {
              const segLen = Math.max(0.5, s1 - s0);
              progress = i + (elapsedMin - s0) / segLen;
              nextStopIdx = i + 1;
              etaNextMin = Math.max(0.2, s1 - elapsedMin);
              break;
            }
          }
          if (elapsedMin >= line.stops[totalStops - 1].minutesFromStart) {
            progress = totalStops - 1;
            nextStopIdx = totalStops - 1;
            etaNextMin = 0;
          }
        } else {
          for (let i = totalStops - 1; i > 0; i--) {
            const s0 = totalDuration - line.stops[i].minutesFromStart;
            const s1 = totalDuration - line.stops[i - 1].minutesFromStart;
            if (elapsedMin >= s0 && elapsedMin <= s1) {
              const segLen = Math.max(0.5, s1 - s0);
              progress = i - (elapsedMin - s0) / segLen;
              nextStopIdx = i - 1;
              etaNextMin = Math.max(0.2, s1 - elapsedMin);
              break;
            }
          }
          if (elapsedMin >= totalDuration) {
            progress = 0;
            nextStopIdx = 0;
            etaNextMin = 0;
          }
        }

        vehicles.push({
          id: trip.vehicleId,
          lineId: line.id,
          directionIndex: dir,
          stopProgress: progress,
          nextStopId: line.stops[nextStopIdx].id,
          etaNextStopMin: Math.round(etaNextMin * 10) / 10,
        });
      }
    }
  });

  return vehicles;
}

/**
 * Projects ONLY verified real-time IDFM vehicles (`isLiveGPS === true`) onto the line route.
 * Returns an empty array when live IDFM data is unavailable so the map never invents phantom buses.
 */
export function getVerifiedLiveVehiclesOnLine(
  line: BusLine,
  liveDeparturesByDir: Partial<Record<DirectionIndex, LiveDeparture[]>>
): LiveVehicle[] {
  const vehicles: LiveVehicle[] = [];
  const totalStops = line.stops.length;
  if (totalStops < 2) return vehicles;

  const totalDuration = line.stops[totalStops - 1].minutesFromStart || 30;
  const seenIds = new Set<string>();

  ([0, 1] as DirectionIndex[]).forEach((dir) => {
    const deps = liveDeparturesByDir[dir] || [];
    for (const dep of deps) {
      if (!dep.isLiveGPS) continue;
      const stopIdx = line.stops.findIndex((s) => s.id === dep.stopId);
      if (stopIdx === -1) continue;

      const offsetMin = getStopOffsetMinutes(line, stopIdx, dir);
      const waitMin = Math.max(0, dep.minutesUntil);
      const elapsedMin = offsetMin - waitMin;

      if (elapsedMin < -0.5 || elapsedMin > totalDuration) continue;
      const clampedElapsed = Math.max(0, Math.min(totalDuration, elapsedMin));

      let progress = dir === 0 ? 0 : totalStops - 1;
      let nextStopIdx = stopIdx;

      if (dep.vehicleAtStop) {
        progress = stopIdx;
        nextStopIdx = stopIdx;
      } else if (dir === 0) {
        for (let i = 0; i < totalStops - 1; i++) {
          const s0 = line.stops[i].minutesFromStart;
          const s1 = line.stops[i + 1].minutesFromStart;
          if (clampedElapsed >= s0 && clampedElapsed <= s1) {
            const segLen = Math.max(0.5, s1 - s0);
            progress = i + (clampedElapsed - s0) / segLen;
            nextStopIdx = i + 1;
            break;
          }
        }
      } else {
        for (let i = totalStops - 1; i > 0; i--) {
          const s0 = totalDuration - line.stops[i].minutesFromStart;
          const s1 = totalDuration - line.stops[i - 1].minutesFromStart;
          if (clampedElapsed >= s0 && clampedElapsed <= s1) {
            const segLen = Math.max(0.5, s1 - s0);
            progress = i - (clampedElapsed - s0) / segLen;
            nextStopIdx = i - 1;
            break;
          }
        }
      }

      const vKey = `${dir}-${dep.vehicleId}-${dep.clockTime}`;
      if (seenIds.has(vKey)) continue;
      seenIds.add(vKey);

      vehicles.push({
        id: dep.vehicleId || vKey,
        lineId: line.id,
        directionIndex: dir,
        stopProgress: progress,
        nextStopId: line.stops[nextStopIdx].id,
        etaNextStopMin: Math.round(waitMin * 10) / 10,
      });
    }
  });

  return vehicles;
}

