import { BusLine, HeadwaySlot, LineSchedule } from '../types/transit';

function buildStandardSchedule(
  firstDir0: string,
  lastDir0: string,
  firstDir1: string,
  lastDir1: string,
  peakMin: number,
  peakMax: number,
  offMin: number,
  offMax: number,
  eveMin: number,
  eveMax: number
): LineSchedule {
  const slots: HeadwaySlot[] = [
    {
      labelFr: 'avant 07:00',
      labelAdlam: '𞤢𞤣𞤮 07:00',
      startHour: 5,
      endHour: 7,
      headways: {
        lun_jeu: { min: offMin, max: offMax },
        vendredi: { min: offMin, max: offMax },
        samedi: { min: eveMin, max: eveMax },
        dimanche: { min: eveMin, max: eveMax + 4 },
      },
    },
    {
      labelFr: '07:00 à 10:00',
      labelAdlam: '07:00 – 10:00',
      startHour: 7,
      endHour: 10,
      headways: {
        lun_jeu: { min: peakMin, max: peakMax },
        vendredi: { min: peakMin, max: peakMax },
        samedi: { min: offMin, max: offMax },
        dimanche: { min: eveMin, max: eveMax },
      },
    },
    {
      labelFr: '10:00 à 16:00',
      labelAdlam: '10:00 – 16:00',
      startHour: 10,
      endHour: 16,
      headways: {
        lun_jeu: { min: offMin, max: offMax },
        vendredi: { min: offMin, max: offMax },
        samedi: { min: offMin, max: offMax + 2 },
        dimanche: { min: eveMin, max: eveMax },
      },
    },
    {
      labelFr: '16:00 à 19:30',
      labelAdlam: '16:00 – 19:30',
      startHour: 16,
      endHour: 19.5,
      headways: {
        lun_jeu: { min: peakMin, max: peakMax },
        vendredi: { min: peakMin, max: peakMax },
        samedi: { min: offMin, max: offMax + 2 },
        dimanche: { min: eveMin, max: eveMax },
      },
    },
    {
      labelFr: '19:30 à 21:30',
      labelAdlam: '19:30 – 21:30',
      startHour: 19.5,
      endHour: 21.5,
      headways: {
        lun_jeu: { min: offMin + 2, max: offMax + 4 },
        vendredi: { min: offMin + 2, max: offMax + 4 },
        samedi: { min: eveMin, max: eveMax },
        dimanche: { min: eveMin + 2, max: eveMax + 4 },
      },
    },
    {
      labelFr: 'après 21:30',
      labelAdlam: '𞤩𞤢𞥄𞤱𞤮 21:30',
      startHour: 21.5,
      endHour: 27,
      headways: {
        lun_jeu: { min: eveMin, max: eveMax + 5 },
        vendredi: { min: eveMin, max: eveMax + 5 },
        samedi: { min: eveMin, max: eveMax + 5 },
        dimanche: { min: eveMin + 3, max: eveMax + 7 },
      },
    },
  ];

  const firstLast = [
    {
      lun_jeu: { first: firstDir0, last: lastDir0 },
      vendredi: { first: firstDir0, last: lastDir0 },
      samedi: { first: firstDir0, last: lastDir0 },
      dimanche: { first: '06:30', last: lastDir0 },
    },
    {
      lun_jeu: { first: firstDir1, last: lastDir1 },
      vendredi: { first: firstDir1, last: lastDir1 },
      samedi: { first: firstDir1, last: lastDir1 },
      dimanche: { first: '06:30', last: lastDir1 },
    },
  ] as LineSchedule["seasons"]["sept_juin"]["firstLastByDir"];

  const block = (labelFr: string, labelAdlam: string) => ({
    labelFr,
    labelAdlam,
    firstLastByDir: firstLast,
    headwaysByDir: [slots, slots] as [HeadwaySlot[], HeadwaySlot[]],
  });

  return {
    seasons: {
      sept_juin: block('Septembre à Juin', '𞤅𞤫𞤨𞤼𞤢𞤥𞤦𞤢𞤪 – 𞤔𞤵𞥅𞤴𞤫𞤲'),
      juillet: block('Juillet', '𞤔𞤵𞥅𞤴𞤫𞤼'),
      aout: block('Août', '𞤓𞥅𞤼'),
      vacances: block('Vacances scolaires', '𞤊𞤮𞤱𞤼𞤫𞤪𞤫'),
    },
  };
}

function buildNightSchedule(): LineSchedule {
  const slots: HeadwaySlot[] = [
    {
      labelFr: '00:30 à 05:30',
      labelAdlam: '00:30 – 05:30',
      startHour: 24,
      endHour: 30,
      headways: {
        lun_jeu: { min: 25, max: 30 },
        vendredi: { min: 15, max: 20 },
        samedi: { min: 15, max: 20 },
        dimanche: { min: 25, max: 30 },
      },
    },
  ];
  const firstLast = [
    {
      lun_jeu: { first: '00:30', last: '05:30' },
      vendredi: { first: '00:30', last: '05:30' },
      samedi: { first: '00:30', last: '05:30' },
      dimanche: { first: '00:30', last: '05:30' },
    },
    {
      lun_jeu: { first: '00:30', last: '05:30' },
      vendredi: { first: '00:30', last: '05:30' },
      samedi: { first: '00:30', last: '05:30' },
      dimanche: { first: '00:30', last: '05:30' },
    },
  ] as LineSchedule["seasons"]["sept_juin"]["firstLastByDir"];
  const block = (labelFr: string, labelAdlam: string) => ({
    labelFr,
    labelAdlam,
    firstLastByDir: firstLast,
    headwaysByDir: [slots, slots] as [HeadwaySlot[], HeadwaySlot[]],
  });
  return {
    seasons: {
      sept_juin: block('Noctilien (toute l’année)', '𞤔𞤢𞤥𞤥𞤢'),
      juillet: block('Noctilien (toute l’année)', '𞤔𞤢𞤥𞤥𞤢'),
      aout: block('Noctilien (toute l’année)', '𞤔𞤢𞤥𞤥𞤢'),
      vacances: block('Noctilien (toute l’année)', '𞤔𞤢𞤥𞤥𞤢'),
    },
  };
}

export const LINE_102: BusLine = {
  id: "idfm-102",
  number: "102",
  name: "Gambetta ↔ Gare de Rosny-Bois-Perrier",
  operator: "RATP Cap Rive Droite",
  fareZone: "Zone 1–3",
  color: "#FFBE00",
  textColor: "#000000",
  directions: ["Gare de Rosny - Bois-Perrier","Gambetta - Mairie du 20e"],
  stops: [
      {
          "id": "102-gambetta-mairie-du-20e",
          "name": "Gambetta - Mairie du 20e",
          "city": "Paris",
          "mapX": 10,
          "mapY": 68.5,
          "minutesFromStart": 0,
          "accessibleUFR": true,
          "landmark": "Terminus · Gambetta - Mairie du 20e"
      },
      {
          "id": "102-gambetta-japon",
          "name": "Gambetta - Japon",
          "city": "Paris",
          "mapX": 10.6,
          "mapY": 69.6,
          "minutesFromStart": 1,
          "accessibleUFR": true
      },
      {
          "id": "102-hopital-tenon",
          "name": "Hôpital Tenon",
          "city": "Paris",
          "mapX": 11.7,
          "mapY": 70.4,
          "minutesFromStart": 3,
          "accessibleUFR": true
      },
      {
          "id": "102-pelleport-bretonneau",
          "name": "Pelleport Bretonneau",
          "city": "Paris",
          "mapX": 12.6,
          "mapY": 63,
          "minutesFromStart": 4,
          "accessibleUFR": true
      },
      {
          "id": "102-pelleport",
          "name": "Pelleport",
          "city": "Paris",
          "mapX": 14.9,
          "mapY": 71.2,
          "minutesFromStart": 5,
          "accessibleUFR": true
      },
      {
          "id": "102-pelleport-bagnolet",
          "name": "Pelleport - Bagnolet",
          "city": "Paris",
          "mapX": 17.7,
          "mapY": 76.1,
          "minutesFromStart": 6,
          "accessibleUFR": true
      },
      {
          "id": "102-porte-de-bagnolet",
          "name": "Porte de Bagnolet",
          "city": "Paris",
          "mapX": 20.5,
          "mapY": 71,
          "minutesFromStart": 8,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "metro",
                  "code": "M3",
                  "color": "#837902",
                  "textColor": "#FFFFFF"
              },
              {
                  "type": "tram",
                  "code": "T3b",
                  "color": "#00A88F",
                  "textColor": "#FFFFFF"
              }
          ]
      },
      {
          "id": "102-echangeur-de-bagnolet",
          "name": "Echangeur de Bagnolet",
          "city": "Paris",
          "mapX": 23.1,
          "mapY": 70.8,
          "minutesFromStart": 9,
          "accessibleUFR": true
      },
      {
          "id": "102-la-poste",
          "name": "La Poste",
          "city": "Bagnolet",
          "mapX": 27.2,
          "mapY": 62.5,
          "minutesFromStart": 10,
          "accessibleUFR": true
      },
      {
          "id": "102-centre-de-sante",
          "name": "Centre de santé",
          "city": "Bagnolet",
          "mapX": 29.1,
          "mapY": 64.3,
          "minutesFromStart": 12,
          "accessibleUFR": true
      },
      {
          "id": "102-gallieni",
          "name": "Gallieni",
          "city": "Bagnolet",
          "mapX": 28.5,
          "mapY": 70,
          "minutesFromStart": 13,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "metro",
                  "code": "M3",
                  "color": "#837902",
                  "textColor": "#FFFFFF"
              }
          ]
      },
      {
          "id": "102-general-de-gaulle",
          "name": "Général de Gaulle",
          "city": "Bagnolet",
          "mapX": 28.3,
          "mapY": 78.2,
          "minutesFromStart": 14,
          "accessibleUFR": true
      },
      {
          "id": "102-republique-robespierre",
          "name": "République - Robespierre",
          "city": "Bagnolet",
          "mapX": 31.7,
          "mapY": 81.7,
          "minutesFromStart": 16,
          "accessibleUFR": true
      },
      {
          "id": "102-fraternite",
          "name": "Fraternité",
          "city": "Bagnolet",
          "mapX": 35,
          "mapY": 83.7,
          "minutesFromStart": 17,
          "accessibleUFR": true
      },
      {
          "id": "102-sorins",
          "name": "Sorins",
          "city": "Montreuil",
          "mapX": 39.5,
          "mapY": 86.3,
          "minutesFromStart": 18,
          "accessibleUFR": true
      },
      {
          "id": "102-marche",
          "name": "Marché",
          "city": "Montreuil",
          "mapX": 45.2,
          "mapY": 86.9,
          "minutesFromStart": 19,
          "accessibleUFR": true
      },
      {
          "id": "102-croix-de-chavaux-metro",
          "name": "Croix de Chavaux - Métro",
          "city": "Montreuil",
          "mapX": 47,
          "mapY": 87.4,
          "minutesFromStart": 21,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "metro",
                  "code": "M9",
                  "color": "#B6BD00",
                  "textColor": "#111827"
              }
          ]
      },
      {
          "id": "102-croix-de-chavaux-rouget-de-lisle",
          "name": "Croix de Chavaux - Rouget de Lisle",
          "city": "Montreuil",
          "mapX": 49.1,
          "mapY": 86.4,
          "minutesFromStart": 22,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "metro",
                  "code": "M9",
                  "color": "#B6BD00",
                  "textColor": "#111827"
              }
          ]
      },
      {
          "id": "102-wilson-gabriel-peri",
          "name": "Wilson - Gabriel Péri",
          "city": "Montreuil",
          "mapX": 52.3,
          "mapY": 88,
          "minutesFromStart": 23,
          "accessibleUFR": true
      },
      {
          "id": "102-victor-hugo",
          "name": "Victor Hugo",
          "city": "Montreuil",
          "mapX": 50.9,
          "mapY": 82.7,
          "minutesFromStart": 25,
          "accessibleUFR": true
      },
      {
          "id": "102-mairie-de-montreuil-rouget-de-lisle",
          "name": "Mairie de Montreuil - Rouget de Lisle",
          "city": "Montreuil",
          "mapX": 52.8,
          "mapY": 78.6,
          "minutesFromStart": 26,
          "accessibleUFR": true
      },
      {
          "id": "102-mairie-de-montreuil",
          "name": "Mairie de Montreuil",
          "city": "Montreuil",
          "mapX": 53.4,
          "mapY": 78.2,
          "minutesFromStart": 27,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "metro",
                  "code": "M9",
                  "color": "#B6BD00",
                  "textColor": "#111827"
              },
              {
                  "type": "bus",
                  "code": "322",
                  "color": "#62B5CE",
                  "textColor": "#0B2530"
              }
          ]
      },
      {
          "id": "102-centre-administratif",
          "name": "Centre Administratif",
          "city": "Montreuil",
          "mapX": 56.1,
          "mapY": 80.7,
          "minutesFromStart": 29,
          "accessibleUFR": true
      },
      {
          "id": "102-lycee-jean-jaures",
          "name": "Lycée Jean Jaurès",
          "city": "Montreuil",
          "mapX": 61.9,
          "mapY": 74.1,
          "minutesFromStart": 30,
          "accessibleUFR": true
      },
      {
          "id": "102-danton",
          "name": "Danton",
          "city": "Montreuil",
          "mapX": 65.7,
          "mapY": 70.4,
          "minutesFromStart": 31,
          "accessibleUFR": true
      },
      {
          "id": "102-edouard-branly",
          "name": "Edouard Branly",
          "city": "Montreuil",
          "mapX": 69.2,
          "mapY": 61.5,
          "minutesFromStart": 32,
          "accessibleUFR": true
      },
      {
          "id": "102-rue-saint-denis",
          "name": "Rue Saint-Denis",
          "city": "Montreuil",
          "mapX": 72,
          "mapY": 55.4,
          "minutesFromStart": 34,
          "accessibleUFR": true
      },
      {
          "id": "102-rue-des-roches",
          "name": "Rue des Roches",
          "city": "Montreuil",
          "mapX": 74.4,
          "mapY": 48,
          "minutesFromStart": 35,
          "accessibleUFR": true
      },
      {
          "id": "102-salvador-allende",
          "name": "Salvador Allende",
          "city": "Montreuil",
          "mapX": 76.5,
          "mapY": 41,
          "minutesFromStart": 36,
          "accessibleUFR": true
      },
      {
          "id": "102-etienne-dolet",
          "name": "Étienne Dolet",
          "city": "Rosny-sous-Bois",
          "mapX": 80.8,
          "mapY": 40,
          "minutesFromStart": 38,
          "accessibleUFR": true
      },
      {
          "id": "102-la-dhuys",
          "name": "La Dhuys",
          "city": "Montreuil",
          "mapX": 78.2,
          "mapY": 37.2,
          "minutesFromStart": 39,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "metro",
                  "code": "M11",
                  "color": "#704B1C",
                  "textColor": "#FFFFFF"
              }
          ]
      },
      {
          "id": "102-parc-des-guillaumes",
          "name": "Parc des Guillaumes",
          "city": "Noisy-le-Sec",
          "mapX": 77.1,
          "mapY": 24.1,
          "minutesFromStart": 40,
          "accessibleUFR": true
      },
      {
          "id": "102-elsa-triolet",
          "name": "Elsa Triolet",
          "city": "Noisy-le-Sec",
          "mapX": 77.6,
          "mapY": 17.9,
          "minutesFromStart": 42,
          "accessibleUFR": true
      },
      {
          "id": "102-brement",
          "name": "Brément",
          "city": "Noisy-le-Sec",
          "mapX": 81.1,
          "mapY": 14,
          "minutesFromStart": 43,
          "accessibleUFR": true
      },
      {
          "id": "102-echangeur-de-rosny",
          "name": "Echangeur de Rosny",
          "city": "Rosny-sous-Bois",
          "mapX": 85.6,
          "mapY": 15.2,
          "minutesFromStart": 44,
          "accessibleUFR": true
      },
      {
          "id": "102-rosny-2-nord",
          "name": "Rosny 2 Nord",
          "city": "Rosny-sous-Bois",
          "mapX": 89.8,
          "mapY": 16.9,
          "minutesFromStart": 45,
          "accessibleUFR": true
      },
      {
          "id": "102-chemin-de-bondy",
          "name": "Chemin de Bondy",
          "city": "Rosny-sous-Bois",
          "mapX": 93.9,
          "mapY": 18.9,
          "minutesFromStart": 47,
          "accessibleUFR": true
      },
      {
          "id": "102-gare-de-rosny-bois-perrier",
          "name": "Gare de Rosny - Bois-Perrier",
          "city": "Rosny-sous-Bois",
          "mapX": 94,
          "mapY": 22.5,
          "minutesFromStart": 48,
          "accessibleUFR": true,
          "landmark": "Terminus · Gare de Rosny - Bois-Perrier",
          "connections": [
              {
                  "type": "metro",
                  "code": "M11",
                  "color": "#704B1C",
                  "textColor": "#FFFFFF"
              },
              {
                  "type": "rer",
                  "code": "RER E",
                  "color": "#B34180",
                  "textColor": "#FFFFFF"
              }
          ]
      }
  ],
  schedule: buildStandardSchedule('05:15', '00:40', '05:25', '00:40', 7, 10, 12, 16, 18, 24),
};
export const LINE_115: BusLine = {
  id: "idfm-115",
  number: "115",
  name: "Porte des Lilas ↔ Château de Vincennes",
  operator: "RATP Cap Rive Droite",
  fareZone: "Zone 2–3",
  color: "#00643C",
  textColor: "#FFFFFF",
  directions: ["Château de Vincennes","Porte des Lilas"],
  stops: [
      {
          "id": "115-porte-des-lilas",
          "name": "Porte des Lilas",
          "city": "Paris",
          "mapX": 10,
          "mapY": 14,
          "minutesFromStart": 0,
          "accessibleUFR": true,
          "landmark": "Terminus · Porte des Lilas",
          "connections": [
              {
                  "type": "metro",
                  "code": "M11",
                  "color": "#704B1C",
                  "textColor": "#FFFFFF"
              },
              {
                  "type": "tram",
                  "code": "T3b",
                  "color": "#00A88F",
                  "textColor": "#FFFFFF"
              }
          ]
      },
      {
          "id": "115-chassagnole",
          "name": "Chassagnole",
          "city": "Les Lilas",
          "mapX": 22.2,
          "mapY": 15.6,
          "minutesFromStart": 2,
          "accessibleUFR": true
      },
      {
          "id": "115-rue-de-noisy-le-sec",
          "name": "Rue de Noisy-le-Sec",
          "city": "Les Lilas",
          "mapX": 32.4,
          "mapY": 16.5,
          "minutesFromStart": 3,
          "accessibleUFR": true
      },
      {
          "id": "115-rue-de-pantin",
          "name": "Rue de Pantin",
          "city": "Bagnolet",
          "mapX": 44,
          "mapY": 16.1,
          "minutesFromStart": 5,
          "accessibleUFR": true
      },
      {
          "id": "115-girardot",
          "name": "Girardot",
          "city": "Bagnolet",
          "mapX": 49.9,
          "mapY": 17.7,
          "minutesFromStart": 7,
          "accessibleUFR": true
      },
      {
          "id": "115-les-malassis",
          "name": "Les Malassis",
          "city": "Bagnolet",
          "mapX": 52,
          "mapY": 24.6,
          "minutesFromStart": 9,
          "accessibleUFR": true
      },
      {
          "id": "115-stalingrad",
          "name": "Stalingrad",
          "city": "Bagnolet",
          "mapX": 60.4,
          "mapY": 24.7,
          "minutesFromStart": 10,
          "accessibleUFR": true
      },
      {
          "id": "115-les-rigondes",
          "name": "Les Rigondes",
          "city": "Bagnolet",
          "mapX": 66.1,
          "mapY": 26.5,
          "minutesFromStart": 12,
          "accessibleUFR": true
      },
      {
          "id": "115-general-de-gaulle",
          "name": "Général de Gaulle",
          "city": "Montreuil",
          "mapX": 73.8,
          "mapY": 33.5,
          "minutesFromStart": 14,
          "accessibleUFR": true
      },
      {
          "id": "115-hoche",
          "name": "Hoche",
          "city": "Montreuil",
          "mapX": 86.6,
          "mapY": 41.8,
          "minutesFromStart": 15,
          "accessibleUFR": true
      },
      {
          "id": "115-mairie-de-montreuil-pasteur",
          "name": "Mairie de Montreuil - Pasteur",
          "city": "Montreuil",
          "mapX": 93.8,
          "mapY": 46,
          "minutesFromStart": 17,
          "accessibleUFR": true
      },
      {
          "id": "115-mairie-de-montreuil-rouget-de-lisle",
          "name": "Mairie de Montreuil - Rouget de Lisle",
          "city": "Montreuil",
          "mapX": 93.3,
          "mapY": 48.5,
          "minutesFromStart": 19,
          "accessibleUFR": true
      },
      {
          "id": "115-victor-hugo",
          "name": "Victor Hugo",
          "city": "Montreuil",
          "mapX": 89.5,
          "mapY": 51.5,
          "minutesFromStart": 21,
          "accessibleUFR": true
      },
      {
          "id": "115-croix-de-chavaux-rouget-de-lisle",
          "name": "Croix de Chavaux - Rouget de Lisle",
          "city": "Montreuil",
          "mapX": 83.9,
          "mapY": 55.6,
          "minutesFromStart": 22,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "metro",
                  "code": "M9",
                  "color": "#B6BD00",
                  "textColor": "#111827"
              }
          ]
      },
      {
          "id": "115-wilson-gabriel-peri",
          "name": "Wilson - Gabriel Péri",
          "city": "Montreuil",
          "mapX": 89.8,
          "mapY": 58.3,
          "minutesFromStart": 24,
          "accessibleUFR": true
      },
      {
          "id": "115-colmet-lepinay",
          "name": "Colmet - Lépinay",
          "city": "Montreuil",
          "mapX": 89.3,
          "mapY": 63.6,
          "minutesFromStart": 26,
          "accessibleUFR": true
      },
      {
          "id": "115-solidarite",
          "name": "Solidarité",
          "city": "Montreuil",
          "mapX": 87.8,
          "mapY": 68,
          "minutesFromStart": 27,
          "accessibleUFR": true
      },
      {
          "id": "115-rue-de-montreuil",
          "name": "Rue de Montreuil",
          "city": "Vincennes",
          "mapX": 76.9,
          "mapY": 75,
          "minutesFromStart": 29,
          "accessibleUFR": true
      },
      {
          "id": "115-fraternite",
          "name": "Fraternité",
          "city": "Vincennes",
          "mapX": 72.8,
          "mapY": 78.4,
          "minutesFromStart": 31,
          "accessibleUFR": true
      },
      {
          "id": "115-vincennes-rer",
          "name": "Vincennes RER",
          "city": "Vincennes",
          "mapX": 82.8,
          "mapY": 81.3,
          "minutesFromStart": 33,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "rer",
                  "code": "RER A",
                  "color": "#E3051C",
                  "textColor": "#FFFFFF"
              }
          ]
      },
      {
          "id": "115-avenue-du-chateau",
          "name": "Avenue du Château",
          "city": "Vincennes",
          "mapX": 81.5,
          "mapY": 85.6,
          "minutesFromStart": 34,
          "accessibleUFR": true
      },
      {
          "id": "115-chateau-de-vincennes",
          "name": "Château de Vincennes",
          "city": "Paris",
          "mapX": 94,
          "mapY": 88,
          "minutesFromStart": 36,
          "accessibleUFR": true,
          "landmark": "Terminus · Château de Vincennes",
          "connections": [
              {
                  "type": "metro",
                  "code": "M1",
                  "color": "#FFCE00",
                  "textColor": "#111827"
              }
          ]
      }
  ],
  schedule: buildStandardSchedule('05:20', '00:45', '05:20', '00:45', 7, 10, 10, 15, 16, 22),
};
export const LINE_116: BusLine = {
  id: "idfm-116",
  number: "116",
  name: "Montreuil-Boissière-Acacia ↔ Champigny RER",
  operator: "RATP Cap Boucles de Marne",
  fareZone: "Zone 3–4",
  color: "#82C8E6",
  textColor: "#000000",
  directions: ["Gare de Champigny - Saint-Maur","Montreuil-Boissière-Acacia"],
  stops: [
      {
          "id": "116-montreuil-boissiere-acacia",
          "name": "Montreuil-Boissière-Acacia",
          "city": "Montreuil",
          "mapX": 30.5,
          "mapY": 14,
          "minutesFromStart": 0,
          "accessibleUFR": true,
          "landmark": "Terminus · Montreuil-Boissière-Acacia"
      },
      {
          "id": "116-fort-de-rosny",
          "name": "Fort de Rosny",
          "city": "Montreuil",
          "mapX": 33.6,
          "mapY": 14.9,
          "minutesFromStart": 1,
          "accessibleUFR": true
      },
      {
          "id": "116-acacia",
          "name": "Acacia",
          "city": "Montreuil",
          "mapX": 27,
          "mapY": 16.1,
          "minutesFromStart": 3,
          "accessibleUFR": true
      },
      {
          "id": "116-nouvelle-france",
          "name": "Nouvelle France",
          "city": "Montreuil",
          "mapX": 21,
          "mapY": 17.5,
          "minutesFromStart": 4,
          "accessibleUFR": true
      },
      {
          "id": "116-edouard-branly",
          "name": "Edouard Branly",
          "city": "Montreuil",
          "mapX": 15.6,
          "mapY": 19,
          "minutesFromStart": 6,
          "accessibleUFR": true
      },
      {
          "id": "116-danton",
          "name": "Danton",
          "city": "Montreuil",
          "mapX": 10,
          "mapY": 21.9,
          "minutesFromStart": 7,
          "accessibleUFR": true
      },
      {
          "id": "116-murs-a-peches",
          "name": "Murs à Pêches",
          "city": "Montreuil",
          "mapX": 16.9,
          "mapY": 24.2,
          "minutesFromStart": 8,
          "accessibleUFR": true
      },
      {
          "id": "116-les-ruffins",
          "name": "Les Ruffins",
          "city": "Montreuil",
          "mapX": 27.9,
          "mapY": 24,
          "minutesFromStart": 10,
          "accessibleUFR": true
      },
      {
          "id": "116-grands-pechers",
          "name": "Grands Pêchers",
          "city": "Montreuil",
          "mapX": 28.8,
          "mapY": 28,
          "minutesFromStart": 11,
          "accessibleUFR": true
      },
      {
          "id": "116-ernest-renan",
          "name": "Ernest Renan",
          "city": "Fontenay-sous-Bois",
          "mapX": 29.7,
          "mapY": 31.2,
          "minutesFromStart": 13,
          "accessibleUFR": true
      },
      {
          "id": "116-verdun",
          "name": "Verdun",
          "city": "Fontenay-sous-Bois",
          "mapX": 33.3,
          "mapY": 34.7,
          "minutesFromStart": 14,
          "accessibleUFR": true
      },
      {
          "id": "116-m-c-vaillant-couturier",
          "name": "M.-C. Vaillant Couturier",
          "city": "Fontenay-sous-Bois",
          "mapX": 40.7,
          "mapY": 37.8,
          "minutesFromStart": 15,
          "accessibleUFR": true
      },
      {
          "id": "116-danielle-casanova",
          "name": "Danielle Casanova",
          "city": "Fontenay-sous-Bois",
          "mapX": 42,
          "mapY": 35.2,
          "minutesFromStart": 17,
          "accessibleUFR": true
      },
      {
          "id": "116-charles-garcia",
          "name": "Charles Garcia",
          "city": "Fontenay-sous-Bois",
          "mapX": 49.4,
          "mapY": 35.7,
          "minutesFromStart": 18,
          "accessibleUFR": true
      },
      {
          "id": "116-jean-mace",
          "name": "Jean Macé",
          "city": "Fontenay-sous-Bois",
          "mapX": 51,
          "mapY": 33.1,
          "minutesFromStart": 20,
          "accessibleUFR": true
      },
      {
          "id": "116-pablo-picasso",
          "name": "Pablo Picasso",
          "city": "Fontenay-sous-Bois",
          "mapX": 56.6,
          "mapY": 32.9,
          "minutesFromStart": 21,
          "accessibleUFR": true
      },
      {
          "id": "116-val-de-fontenay-rer",
          "name": "Val de Fontenay RER",
          "city": "Fontenay-sous-Bois",
          "mapX": 58.8,
          "mapY": 34.9,
          "minutesFromStart": 22,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "rer",
                  "code": "RER A",
                  "color": "#E3051C",
                  "textColor": "#FFFFFF"
              },
              {
                  "type": "rer",
                  "code": "RER E",
                  "color": "#B34180",
                  "textColor": "#FFFFFF"
              }
          ]
      },
      {
          "id": "116-val-de-fontenay-louison-bobet",
          "name": "Val de Fontenay - Louison Bobet",
          "city": "Fontenay-sous-Bois",
          "mapX": 61.3,
          "mapY": 36.1,
          "minutesFromStart": 24,
          "accessibleUFR": true
      },
      {
          "id": "116-ofpra-val-de-fontenay",
          "name": "Ofpra - Val de Fontenay",
          "city": "Fontenay-sous-Bois",
          "mapX": 65.1,
          "mapY": 34.9,
          "minutesFromStart": 25,
          "accessibleUFR": true
      },
      {
          "id": "116-rond-point-du-general-leclerc",
          "name": "Rond-Point du Général Leclerc",
          "city": "Le Perreux-sur-Marne",
          "mapX": 70.5,
          "mapY": 40,
          "minutesFromStart": 27,
          "accessibleUFR": true
      },
      {
          "id": "116-victor-basch",
          "name": "Victor Basch",
          "city": "Le Perreux-sur-Marne",
          "mapX": 75.9,
          "mapY": 43.4,
          "minutesFromStart": 28,
          "accessibleUFR": true
      },
      {
          "id": "116-ledru-rollin-general-de-gaulle",
          "name": "Ledru-Rollin - Général de Gaulle",
          "city": "Le Perreux-sur-Marne",
          "mapX": 81.6,
          "mapY": 47,
          "minutesFromStart": 29,
          "accessibleUFR": true
      },
      {
          "id": "116-place-beaufranchet",
          "name": "Place Beaufranchet",
          "city": "Le Perreux-sur-Marne",
          "mapX": 91.8,
          "mapY": 53.6,
          "minutesFromStart": 31,
          "accessibleUFR": true
      },
      {
          "id": "116-les-ormes",
          "name": "Les Ormes",
          "city": "Le Perreux-sur-Marne",
          "mapX": 94,
          "mapY": 56.8,
          "minutesFromStart": 32,
          "accessibleUFR": true
      },
      {
          "id": "116-doumer-brossolette",
          "name": "Doumer - Brossolette",
          "city": "Le Perreux-sur-Marne",
          "mapX": 87.1,
          "mapY": 56.5,
          "minutesFromStart": 34,
          "accessibleUFR": true
      },
      {
          "id": "116-alma",
          "name": "Alma",
          "city": "Le Perreux-sur-Marne",
          "mapX": 81.5,
          "mapY": 56.2,
          "minutesFromStart": 35,
          "accessibleUFR": true
      },
      {
          "id": "116-les-parclairs",
          "name": "Les Parclairs",
          "city": "Le Perreux-sur-Marne",
          "mapX": 74.8,
          "mapY": 55.9,
          "minutesFromStart": 36,
          "accessibleUFR": true
      },
      {
          "id": "116-nogent-le-perreux-rer",
          "name": "Nogent-le-Perreux RER",
          "city": "Nogent-sur-Marne",
          "mapX": 68.1,
          "mapY": 52.4,
          "minutesFromStart": 38,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "rer",
                  "code": "RER E",
                  "color": "#B34180",
                  "textColor": "#FFFFFF"
              }
          ]
      },
      {
          "id": "116-viaduc",
          "name": "Viaduc",
          "city": "Nogent-sur-Marne",
          "mapX": 67.1,
          "mapY": 56.2,
          "minutesFromStart": 39,
          "accessibleUFR": true
      },
      {
          "id": "116-parc-du-tremblay",
          "name": "Parc du Tremblay",
          "city": "Champigny-sur-Marne",
          "mapX": 67.5,
          "mapY": 64,
          "minutesFromStart": 41,
          "accessibleUFR": true
      },
      {
          "id": "116-general-de-gaulle-stalingrad",
          "name": "Général de Gaulle - Stalingrad",
          "city": "Champigny-sur-Marne",
          "mapX": 70.3,
          "mapY": 68,
          "minutesFromStart": 42,
          "accessibleUFR": true
      },
      {
          "id": "116-aristide-briand",
          "name": "Aristide Briand",
          "city": "Champigny-sur-Marne",
          "mapX": 74,
          "mapY": 71.1,
          "minutesFromStart": 43,
          "accessibleUFR": true
      },
      {
          "id": "116-gabriel-peri-henri-barbusse",
          "name": "Gabriel Péri - Henri Barbusse",
          "city": "Champigny-sur-Marne",
          "mapX": 78.5,
          "mapY": 73.3,
          "minutesFromStart": 45,
          "accessibleUFR": true
      },
      {
          "id": "116-irene-joliot-curie",
          "name": "Irène Joliot Curie",
          "city": "Champigny-sur-Marne",
          "mapX": 86.6,
          "mapY": 70.9,
          "minutesFromStart": 46,
          "accessibleUFR": true
      },
      {
          "id": "116-mairie",
          "name": "Mairie",
          "city": "Champigny-sur-Marne",
          "mapX": 88.9,
          "mapY": 65.3,
          "minutesFromStart": 48,
          "accessibleUFR": true
      },
      {
          "id": "116-louis-loucheur",
          "name": "Louis Loucheur",
          "city": "Champigny-sur-Marne",
          "mapX": 90.3,
          "mapY": 69.3,
          "minutesFromStart": 49,
          "accessibleUFR": true
      },
      {
          "id": "116-cites-jardins",
          "name": "Cités Jardins",
          "city": "Champigny-sur-Marne",
          "mapX": 91.2,
          "mapY": 72,
          "minutesFromStart": 50,
          "accessibleUFR": true
      },
      {
          "id": "116-republique-alexandre-fourny",
          "name": "République - Alexandre Fourny",
          "city": "Champigny-sur-Marne",
          "mapX": 92.5,
          "mapY": 74.7,
          "minutesFromStart": 52,
          "accessibleUFR": true
      },
      {
          "id": "116-republique-stalingrad",
          "name": "République - Stalingrad",
          "city": "Champigny-sur-Marne",
          "mapX": 93.2,
          "mapY": 77.4,
          "minutesFromStart": 53,
          "accessibleUFR": true
      },
      {
          "id": "116-marche",
          "name": "Marché",
          "city": "Champigny-sur-Marne",
          "mapX": 90.8,
          "mapY": 83.8,
          "minutesFromStart": 55,
          "accessibleUFR": true
      },
      {
          "id": "116-gare-de-champigny-saint-maur",
          "name": "Gare de Champigny - Saint-Maur",
          "city": "Saint-Maur-des-Fossés",
          "mapX": 90.5,
          "mapY": 88,
          "minutesFromStart": 56,
          "accessibleUFR": true,
          "landmark": "Terminus · Gare de Champigny - Saint-Maur",
          "connections": [
              {
                  "type": "rer",
                  "code": "RER A",
                  "color": "#E3051C",
                  "textColor": "#FFFFFF"
              }
          ]
      }
  ],
  schedule: buildStandardSchedule('05:25', '00:30', '05:25', '00:30', 9, 12, 14, 18, 20, 28),
};
export const LINE_121: BusLine = {
  id: "idfm-121",
  number: "121",
  name: "Mairie de Montreuil ↔ Cimetière de Villemomble",
  operator: "RATP Cap Rive Droite",
  fareZone: "Zone 3–4",
  color: "#FF1400",
  textColor: "#FFFFFF",
  directions: ["Cimetière de Villemomble","Mairie de Montreuil"],
  stops: [
      {
          "id": "121-mairie-de-montreuil",
          "name": "Mairie de Montreuil",
          "city": "Montreuil",
          "mapX": 10,
          "mapY": 86.3,
          "minutesFromStart": 0,
          "accessibleUFR": true,
          "landmark": "Terminus · Mairie de Montreuil",
          "connections": [
              {
                  "type": "metro",
                  "code": "M9",
                  "color": "#B6BD00",
                  "textColor": "#111827"
              },
              {
                  "type": "bus",
                  "code": "322",
                  "color": "#62B5CE",
                  "textColor": "#0B2530"
              }
          ]
      },
      {
          "id": "121-centre-administratif",
          "name": "Centre Administratif",
          "city": "Montreuil",
          "mapX": 12.7,
          "mapY": 88,
          "minutesFromStart": 2,
          "accessibleUFR": true
      },
      {
          "id": "121-lycee-jean-jaures",
          "name": "Lycée Jean Jaurès",
          "city": "Montreuil",
          "mapX": 18.2,
          "mapY": 80.3,
          "minutesFromStart": 3,
          "accessibleUFR": true
      },
      {
          "id": "121-danton",
          "name": "Danton",
          "city": "Montreuil",
          "mapX": 21.9,
          "mapY": 76.1,
          "minutesFromStart": 5,
          "accessibleUFR": true
      },
      {
          "id": "121-edouard-branly",
          "name": "Edouard Branly",
          "city": "Montreuil",
          "mapX": 26,
          "mapY": 68.5,
          "minutesFromStart": 7,
          "accessibleUFR": true
      },
      {
          "id": "121-nouvelle-france",
          "name": "Nouvelle France",
          "city": "Montreuil",
          "mapX": 29.7,
          "mapY": 64.7,
          "minutesFromStart": 8,
          "accessibleUFR": true
      },
      {
          "id": "121-acacia",
          "name": "Acacia",
          "city": "Montreuil",
          "mapX": 33.9,
          "mapY": 61,
          "minutesFromStart": 10,
          "accessibleUFR": true
      },
      {
          "id": "121-fort-de-rosny",
          "name": "Fort de Rosny",
          "city": "Montreuil",
          "mapX": 38.4,
          "mapY": 57.9,
          "minutesFromStart": 11,
          "accessibleUFR": true
      },
      {
          "id": "121-grand-verger",
          "name": "Grand Verger",
          "city": "Rosny-sous-Bois",
          "mapX": 46.3,
          "mapY": 52.7,
          "minutesFromStart": 13,
          "accessibleUFR": true
      },
      {
          "id": "121-eglise-de-rosny-sous-bois",
          "name": "Église de Rosny-sous-Bois",
          "city": "Rosny-sous-Bois",
          "mapX": 50.9,
          "mapY": 49.6,
          "minutesFromStart": 15,
          "accessibleUFR": true
      },
      {
          "id": "121-gardebled",
          "name": "Gardebled",
          "city": "Rosny-sous-Bois",
          "mapX": 52.2,
          "mapY": 46.4,
          "minutesFromStart": 16,
          "accessibleUFR": true
      },
      {
          "id": "121-van-derheyden",
          "name": "Van Derheyden",
          "city": "Rosny-sous-Bois",
          "mapX": 52.5,
          "mapY": 39.4,
          "minutesFromStart": 18,
          "accessibleUFR": true
      },
      {
          "id": "121-gabriel-peri-de-gaulle",
          "name": "Gabriel Péri - De Gaulle",
          "city": "Rosny-sous-Bois",
          "mapX": 47.8,
          "mapY": 38,
          "minutesFromStart": 20,
          "accessibleUFR": true
      },
      {
          "id": "121-leon-blum",
          "name": "Léon Blum",
          "city": "Rosny-sous-Bois",
          "mapX": 46.2,
          "mapY": 33,
          "minutesFromStart": 21,
          "accessibleUFR": true
      },
      {
          "id": "121-rosny-2-centre-commercial",
          "name": "Rosny 2 - Centre Commercial",
          "city": "Rosny-sous-Bois",
          "mapX": 42.6,
          "mapY": 19.5,
          "minutesFromStart": 23,
          "accessibleUFR": true
      },
      {
          "id": "121-rosny-2-nord",
          "name": "Rosny 2 Nord",
          "city": "Rosny-sous-Bois",
          "mapX": 45,
          "mapY": 14,
          "minutesFromStart": 24,
          "accessibleUFR": true
      },
      {
          "id": "121-chemin-de-bondy",
          "name": "Chemin de Bondy",
          "city": "Rosny-sous-Bois",
          "mapX": 48.9,
          "mapY": 16.4,
          "minutesFromStart": 26,
          "accessibleUFR": true
      },
      {
          "id": "121-bois-perrier-nord",
          "name": "Bois-Perrier Nord",
          "city": "Rosny-sous-Bois",
          "mapX": 53.4,
          "mapY": 18.4,
          "minutesFromStart": 28,
          "accessibleUFR": true
      },
      {
          "id": "121-les-marnaudes",
          "name": "Les Marnaudes",
          "city": "Rosny-sous-Bois",
          "mapX": 58.7,
          "mapY": 21.5,
          "minutesFromStart": 29,
          "accessibleUFR": true
      },
      {
          "id": "121-meissonier",
          "name": "Meissonier",
          "city": "Villemomble",
          "mapX": 69.3,
          "mapY": 18.3,
          "minutesFromStart": 31,
          "accessibleUFR": true
      },
      {
          "id": "121-avenue-du-raincy",
          "name": "Avenue du Raincy",
          "city": "Villemomble",
          "mapX": 74.5,
          "mapY": 17.4,
          "minutesFromStart": 33,
          "accessibleUFR": true
      },
      {
          "id": "121-chateau-de-villemomble",
          "name": "Château de Villemomble",
          "city": "Villemomble",
          "mapX": 78.3,
          "mapY": 19.2,
          "minutesFromStart": 34,
          "accessibleUFR": true
      },
      {
          "id": "121-rue-de-neuilly",
          "name": "Rue de Neuilly",
          "city": "Villemomble",
          "mapX": 82.7,
          "mapY": 23.1,
          "minutesFromStart": 36,
          "accessibleUFR": true
      },
      {
          "id": "121-boulevard-andre",
          "name": "Boulevard André",
          "city": "Villemomble",
          "mapX": 89,
          "mapY": 25.8,
          "minutesFromStart": 37,
          "accessibleUFR": true
      },
      {
          "id": "121-gagny-rer",
          "name": "Gagny RER",
          "city": "Villemomble",
          "mapX": 92.5,
          "mapY": 24.7,
          "minutesFromStart": 39,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "rer",
                  "code": "RER E",
                  "color": "#B34180",
                  "textColor": "#FFFFFF"
              }
          ]
      },
      {
          "id": "121-avenue-lucie",
          "name": "Avenue Lucie",
          "city": "Gagny",
          "mapX": 94,
          "mapY": 32.3,
          "minutesFromStart": 41,
          "accessibleUFR": true
      },
      {
          "id": "121-lycee-georges-clemenceau",
          "name": "Lycée Georges Clemenceau",
          "city": "Villemomble",
          "mapX": 93,
          "mapY": 40.8,
          "minutesFromStart": 42,
          "accessibleUFR": true
      },
      {
          "id": "121-cimetiere-de-villemomble",
          "name": "Cimetière de Villemomble",
          "city": "Villemomble",
          "mapX": 66.5,
          "mapY": 22,
          "minutesFromStart": 44,
          "accessibleUFR": true,
          "landmark": "Terminus · Cimetière de Villemomble"
      }
  ],
  schedule: buildStandardSchedule('05:20', '00:35', '05:15', '00:35', 8, 12, 12, 16, 20, 26),
};
export const LINE_129: BusLine = {
  id: "idfm-129",
  number: "129",
  name: "Mairie de Montreuil ↔ Romainville - Vassou",
  operator: "RATP Cap Rive Droite",
  fareZone: "Zone 3",
  color: "#6E6E00",
  textColor: "#FFFFFF",
  directions: ["Romainville - Vassou","Mairie de Montreuil"],
  stops: [
      {
          "id": "129-mairie-de-montreuil",
          "name": "Mairie de Montreuil",
          "city": "Montreuil",
          "mapX": 51.1,
          "mapY": 88,
          "minutesFromStart": 0,
          "accessibleUFR": true,
          "landmark": "Terminus · Mairie de Montreuil",
          "connections": [
              {
                  "type": "metro",
                  "code": "M9",
                  "color": "#B6BD00",
                  "textColor": "#111827"
              },
              {
                  "type": "bus",
                  "code": "322",
                  "color": "#62B5CE",
                  "textColor": "#0B2530"
              }
          ]
      },
      {
          "id": "129-place-francois-mitterrand",
          "name": "Place François Mitterrand",
          "city": "Montreuil",
          "mapX": 53.7,
          "mapY": 78.6,
          "minutesFromStart": 2,
          "accessibleUFR": true
      },
      {
          "id": "129-sept-chemins",
          "name": "Sept Chemins",
          "city": "Montreuil",
          "mapX": 62.1,
          "mapY": 70.8,
          "minutesFromStart": 4,
          "accessibleUFR": true
      },
      {
          "id": "129-paul-signac-carrefour-du-8-mai-1945",
          "name": "Paul Signac - Carrefour du 8 Mai 1945",
          "city": "Montreuil",
          "mapX": 73.6,
          "mapY": 63.7,
          "minutesFromStart": 6,
          "accessibleUFR": true
      },
      {
          "id": "129-saint-denis",
          "name": "Saint-Denis",
          "city": "Montreuil",
          "mapX": 85.8,
          "mapY": 52.4,
          "minutesFromStart": 7,
          "accessibleUFR": true
      },
      {
          "id": "129-la-boissiere",
          "name": "La Boissière",
          "city": "Montreuil",
          "mapX": 94,
          "mapY": 41,
          "minutesFromStart": 9,
          "accessibleUFR": true
      },
      {
          "id": "129-montreuil-hopital",
          "name": "Montreuil - Hôpital",
          "city": "Montreuil",
          "mapX": 89,
          "mapY": 38.8,
          "minutesFromStart": 11,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "metro",
                  "code": "M11",
                  "color": "#704B1C",
                  "textColor": "#FFFFFF"
              },
              {
                  "type": "bus",
                  "code": "322",
                  "color": "#62B5CE",
                  "textColor": "#0B2530"
              }
          ]
      },
      {
          "id": "129-fernand-lamaze",
          "name": "Fernand Lamaze",
          "city": "Montreuil",
          "mapX": 79.8,
          "mapY": 41.4,
          "minutesFromStart": 13,
          "accessibleUFR": true
      },
      {
          "id": "129-rue-de-romainville",
          "name": "Rue de Romainville",
          "city": "Montreuil",
          "mapX": 72.5,
          "mapY": 41.8,
          "minutesFromStart": 15,
          "accessibleUFR": true
      },
      {
          "id": "129-trois-communes",
          "name": "Trois Communes",
          "city": "Romainville",
          "mapX": 71.5,
          "mapY": 37.3,
          "minutesFromStart": 17,
          "accessibleUFR": true
      },
      {
          "id": "129-fort-de-noisy",
          "name": "Fort de Noisy",
          "city": "Romainville",
          "mapX": 57.5,
          "mapY": 24.8,
          "minutesFromStart": 19,
          "accessibleUFR": true
      },
      {
          "id": "129-romainville-carnot",
          "name": "Romainville - Carnot",
          "city": "Romainville",
          "mapX": 47.4,
          "mapY": 20.6,
          "minutesFromStart": 20,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "metro",
                  "code": "M11",
                  "color": "#704B1C",
                  "textColor": "#FFFFFF"
              },
              {
                  "type": "bus",
                  "code": "322",
                  "color": "#62B5CE",
                  "textColor": "#0B2530"
              }
          ]
      },
      {
          "id": "129-mairie",
          "name": "Mairie",
          "city": "Romainville",
          "mapX": 27.3,
          "mapY": 15.5,
          "minutesFromStart": 22,
          "accessibleUFR": true
      },
      {
          "id": "129-paul-vaillant-couturier",
          "name": "Paul Vaillant Couturier",
          "city": "Romainville",
          "mapX": 19.4,
          "mapY": 16.5,
          "minutesFromStart": 24,
          "accessibleUFR": true
      },
      {
          "id": "129-romainville-vassou",
          "name": "Romainville - Vassou",
          "city": "Romainville",
          "mapX": 10,
          "mapY": 14,
          "minutesFromStart": 26,
          "accessibleUFR": true,
          "landmark": "Terminus · Romainville - Vassou"
      }
  ],
  schedule: buildStandardSchedule('05:35', '00:45', '05:30', '00:45', 10, 13, 15, 18, 20, 26),
};
export const LINE_202: BusLine = {
  id: "idfm-202",
  number: "202",
  name: "Porte de Montreuil ↔ Montreuil-Boissière-Acacia",
  operator: "RATP Cap Rive Droite",
  fareZone: "Zone 2–3",
  color: "#640082",
  textColor: "#FFFFFF",
  directions: ["Montreuil-Boissière-Acacia","Porte de Montreuil"],
  stops: [
      {
          "id": "202-porte-de-montreuil",
          "name": "Porte de Montreuil",
          "city": "Paris",
          "mapX": 10,
          "mapY": 88,
          "minutesFromStart": 0,
          "accessibleUFR": true,
          "landmark": "Terminus · Porte de Montreuil",
          "connections": [
              {
                  "type": "metro",
                  "code": "M9",
                  "color": "#B6BD00",
                  "textColor": "#111827"
              },
              {
                  "type": "tram",
                  "code": "T3b",
                  "color": "#00A88F",
                  "textColor": "#FFFFFF"
              }
          ]
      },
      {
          "id": "202-alembert-carrel",
          "name": "Alembert Carrel",
          "city": "Montreuil",
          "mapX": 18.4,
          "mapY": 82.9,
          "minutesFromStart": 2,
          "accessibleUFR": true
      },
      {
          "id": "202-robespierre",
          "name": "Robespierre",
          "city": "Montreuil",
          "mapX": 24.4,
          "mapY": 80.5,
          "minutesFromStart": 4,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "metro",
                  "code": "M9",
                  "color": "#B6BD00",
                  "textColor": "#111827"
              }
          ]
      },
      {
          "id": "202-marcel-dufriche",
          "name": "Marcel Dufriche",
          "city": "Montreuil",
          "mapX": 30.1,
          "mapY": 78.4,
          "minutesFromStart": 6,
          "accessibleUFR": true
      },
      {
          "id": "202-beaumarchais-preaux",
          "name": "Beaumarchais Préaux",
          "city": "Montreuil",
          "mapX": 40.2,
          "mapY": 74.4,
          "minutesFromStart": 8,
          "accessibleUFR": true
      },
      {
          "id": "202-croix-de-chavaux-rouget-de-lisle",
          "name": "Croix de Chavaux - Rouget de Lisle",
          "city": "Montreuil",
          "mapX": 47.2,
          "mapY": 70.6,
          "minutesFromStart": 9,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "metro",
                  "code": "M9",
                  "color": "#B6BD00",
                  "textColor": "#111827"
              }
          ]
      },
      {
          "id": "202-victor-hugo",
          "name": "Victor Hugo",
          "city": "Montreuil",
          "mapX": 50.3,
          "mapY": 64.9,
          "minutesFromStart": 11,
          "accessibleUFR": true
      },
      {
          "id": "202-mairie-de-montreuil-rouget-de-lisle",
          "name": "Mairie de Montreuil - Rouget de Lisle",
          "city": "Montreuil",
          "mapX": 52.3,
          "mapY": 60.9,
          "minutesFromStart": 13,
          "accessibleUFR": true
      },
      {
          "id": "202-mairie-de-montreuil",
          "name": "Mairie de Montreuil",
          "city": "Montreuil",
          "mapX": 52.5,
          "mapY": 61.3,
          "minutesFromStart": 15,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "metro",
                  "code": "M9",
                  "color": "#B6BD00",
                  "textColor": "#111827"
              },
              {
                  "type": "bus",
                  "code": "322",
                  "color": "#62B5CE",
                  "textColor": "#0B2530"
              }
          ]
      },
      {
          "id": "202-centre-administratif",
          "name": "Centre Administratif",
          "city": "Montreuil",
          "mapX": 56.9,
          "mapY": 63.6,
          "minutesFromStart": 17,
          "accessibleUFR": true
      },
      {
          "id": "202-lycee-jean-jaures",
          "name": "Lycée Jean Jaurès",
          "city": "Montreuil",
          "mapX": 65.1,
          "mapY": 55.3,
          "minutesFromStart": 19,
          "accessibleUFR": true
      },
      {
          "id": "202-danton",
          "name": "Danton",
          "city": "Montreuil",
          "mapX": 70.6,
          "mapY": 50.7,
          "minutesFromStart": 21,
          "accessibleUFR": true
      },
      {
          "id": "202-college-cesaria-evora",
          "name": "Collège Césaria Evora",
          "city": "Montreuil",
          "mapX": 76.4,
          "mapY": 41.4,
          "minutesFromStart": 23,
          "accessibleUFR": true
      },
      {
          "id": "202-rue-saint-denis",
          "name": "Rue Saint-Denis",
          "city": "Montreuil",
          "mapX": 79.4,
          "mapY": 31.9,
          "minutesFromStart": 24,
          "accessibleUFR": true
      },
      {
          "id": "202-rue-des-roches",
          "name": "Rue des Roches",
          "city": "Montreuil",
          "mapX": 82.8,
          "mapY": 22.7,
          "minutesFromStart": 26,
          "accessibleUFR": true
      },
      {
          "id": "202-salvador-allende",
          "name": "Salvador Allende",
          "city": "Montreuil",
          "mapX": 85.8,
          "mapY": 14,
          "minutesFromStart": 28,
          "accessibleUFR": true
      },
      {
          "id": "202-etienne-dolet",
          "name": "Étienne Dolet",
          "city": "Montreuil",
          "mapX": 90.8,
          "mapY": 14.3,
          "minutesFromStart": 30,
          "accessibleUFR": true
      },
      {
          "id": "202-montreuil-boissiere-acacia",
          "name": "Montreuil-Boissière-Acacia",
          "city": "Rosny-sous-Bois",
          "mapX": 94,
          "mapY": 25.3,
          "minutesFromStart": 32,
          "accessibleUFR": true,
          "landmark": "Terminus · Montreuil-Boissière-Acacia"
      }
  ],
  schedule: buildStandardSchedule('05:45', '23:30', '05:45', '23:30', 12, 15, 18, 22, 25, 30),
};
export const LINE_215: BusLine = {
  id: "idfm-215",
  number: "215",
  name: "Gare d’Austerlitz ↔ Vincennes RER",
  operator: "RATP Cap Rive Droite",
  fareZone: "Zone 1–2",
  color: "#82DC73",
  textColor: "#000000",
  directions: ["Vincennes RER - République","Gare d’Austerlitz"],
  stops: [
      {
          "id": "215-gare-d-austerlitz",
          "name": "Gare d'Austerlitz",
          "city": "Paris",
          "mapX": 10,
          "mapY": 58.1,
          "minutesFromStart": 0,
          "accessibleUFR": true,
          "landmark": "Terminus · Gare d'Austerlitz",
          "connections": [
              {
                  "type": "metro",
                  "code": "M5",
                  "color": "#FF7E2E",
                  "textColor": "#111827"
              },
              {
                  "type": "rer",
                  "code": "RER C",
                  "color": "#F3D03E",
                  "textColor": "#111827"
              }
          ]
      },
      {
          "id": "215-cite-de-la-mode-et-du-design",
          "name": "Cité de la Mode et du Design",
          "city": "Paris",
          "mapX": 15,
          "mapY": 72.4,
          "minutesFromStart": 2,
          "accessibleUFR": true
      },
      {
          "id": "215-vincent-auriol",
          "name": "Vincent Auriol",
          "city": "Paris",
          "mapX": 18,
          "mapY": 88,
          "minutesFromStart": 3,
          "accessibleUFR": true
      },
      {
          "id": "215-quai-de-la-gare",
          "name": "Quai de la Gare",
          "city": "Paris",
          "mapX": 20.4,
          "mapY": 87.4,
          "minutesFromStart": 5,
          "accessibleUFR": true
      },
      {
          "id": "215-bercy-arena",
          "name": "Bercy - Arena",
          "city": "Paris",
          "mapX": 26.1,
          "mapY": 77.3,
          "minutesFromStart": 6,
          "accessibleUFR": true
      },
      {
          "id": "215-gare-de-bercy",
          "name": "Gare de Bercy",
          "city": "Paris",
          "mapX": 31.8,
          "mapY": 74,
          "minutesFromStart": 8,
          "accessibleUFR": true
      },
      {
          "id": "215-dugommier",
          "name": "Dugommier",
          "city": "Paris",
          "mapX": 40.1,
          "mapY": 78.7,
          "minutesFromStart": 9,
          "accessibleUFR": true
      },
      {
          "id": "215-mairie-du-12eme",
          "name": "Mairie du 12ème",
          "city": "Paris",
          "mapX": 39.2,
          "mapY": 69.3,
          "minutesFromStart": 11,
          "accessibleUFR": true
      },
      {
          "id": "215-charles-bossut",
          "name": "Charles Bossut",
          "city": "Paris",
          "mapX": 34.6,
          "mapY": 60.5,
          "minutesFromStart": 12,
          "accessibleUFR": true
      },
      {
          "id": "215-colonel-bourgoin",
          "name": "Colonel Bourgoin",
          "city": "Paris",
          "mapX": 33.5,
          "mapY": 51.6,
          "minutesFromStart": 14,
          "accessibleUFR": true
      },
      {
          "id": "215-reuilly-diderot",
          "name": "Reuilly - Diderot",
          "city": "Paris",
          "mapX": 38.5,
          "mapY": 42.3,
          "minutesFromStart": 16,
          "accessibleUFR": true
      },
      {
          "id": "215-pierre-bourdan",
          "name": "Pierre Bourdan",
          "city": "Paris",
          "mapX": 43.5,
          "mapY": 40.4,
          "minutesFromStart": 17,
          "accessibleUFR": true
      },
      {
          "id": "215-nation-diderot",
          "name": "Nation - Diderot",
          "city": "Paris",
          "mapX": 48.5,
          "mapY": 38.5,
          "minutesFromStart": 19,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "metro",
                  "code": "M1",
                  "color": "#FFCE00",
                  "textColor": "#111827"
              },
              {
                  "type": "rer",
                  "code": "RER A",
                  "color": "#E3051C",
                  "textColor": "#FFFFFF"
              }
          ]
      },
      {
          "id": "215-nation-trone",
          "name": "Nation - Trône",
          "city": "Paris",
          "mapX": 51.7,
          "mapY": 38.3,
          "minutesFromStart": 20,
          "accessibleUFR": true
      },
      {
          "id": "215-marsoulan",
          "name": "Marsoulan",
          "city": "Paris",
          "mapX": 59.3,
          "mapY": 40.5,
          "minutesFromStart": 22,
          "accessibleUFR": true
      },
      {
          "id": "215-pyrenees-docteur-netter",
          "name": "Pyrénées - Docteur Netter",
          "city": "Paris",
          "mapX": 64.1,
          "mapY": 42,
          "minutesFromStart": 23,
          "accessibleUFR": true
      },
      {
          "id": "215-porte-de-vincennes",
          "name": "Porte de Vincennes",
          "city": "Paris",
          "mapX": 68.7,
          "mapY": 43.4,
          "minutesFromStart": 25,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "metro",
                  "code": "M1",
                  "color": "#FFCE00",
                  "textColor": "#111827"
              },
              {
                  "type": "tram",
                  "code": "T3a",
                  "color": "#FF5A00",
                  "textColor": "#111827"
              }
          ]
      },
      {
          "id": "215-davout-lagny",
          "name": "Davout - Lagny",
          "city": "Paris",
          "mapX": 70,
          "mapY": 33,
          "minutesFromStart": 26,
          "accessibleUFR": true
      },
      {
          "id": "215-place-de-la-porte-de-montreuil",
          "name": "Place de la Porte de Montreuil",
          "city": "Paris",
          "mapX": 70.4,
          "mapY": 14.7,
          "minutesFromStart": 28,
          "accessibleUFR": true
      },
      {
          "id": "215-rue-de-paris",
          "name": "Rue de Paris",
          "city": "Paris",
          "mapX": 75.2,
          "mapY": 14,
          "minutesFromStart": 30,
          "accessibleUFR": true
      },
      {
          "id": "215-elsa-triolet-erignac",
          "name": "Elsa Triolet - Erignac",
          "city": "Montreuil",
          "mapX": 76.3,
          "mapY": 25.2,
          "minutesFromStart": 31,
          "accessibleUFR": true
      },
      {
          "id": "215-valmy-armand-carrel",
          "name": "Valmy - Armand Carrel",
          "city": "Montreuil",
          "mapX": 78.5,
          "mapY": 27.4,
          "minutesFromStart": 33,
          "accessibleUFR": true
      },
      {
          "id": "215-progres-armand-carrel",
          "name": "Progrès - Armand Carrel",
          "city": "Montreuil",
          "mapX": 79.1,
          "mapY": 23.5,
          "minutesFromStart": 34,
          "accessibleUFR": true
      },
      {
          "id": "215-progres-emile-zola",
          "name": "Progrès - Emile Zola",
          "city": "Montreuil",
          "mapX": 82.8,
          "mapY": 22.6,
          "minutesFromStart": 36,
          "accessibleUFR": true
      },
      {
          "id": "215-cuvier-emile-zola",
          "name": "Cuvier - Emile Zola",
          "city": "Montreuil",
          "mapX": 84.4,
          "mapY": 26.3,
          "minutesFromStart": 37,
          "accessibleUFR": true
      },
      {
          "id": "215-cuvier",
          "name": "Cuvier",
          "city": "Montreuil",
          "mapX": 87.2,
          "mapY": 27.9,
          "minutesFromStart": 39,
          "accessibleUFR": true
      },
      {
          "id": "215-les-laitieres",
          "name": "Les Laitières",
          "city": "Montreuil",
          "mapX": 88.4,
          "mapY": 32.2,
          "minutesFromStart": 40,
          "accessibleUFR": true
      },
      {
          "id": "215-vincennes-rer-republique",
          "name": "Vincennes RER - République",
          "city": "Vincennes",
          "mapX": 94,
          "mapY": 43,
          "minutesFromStart": 42,
          "accessibleUFR": true,
          "landmark": "Terminus · Vincennes RER - République",
          "connections": [
              {
                  "type": "rer",
                  "code": "RER A",
                  "color": "#E3051C",
                  "textColor": "#FFFFFF"
              }
          ]
      }
  ],
  schedule: buildStandardSchedule('05:40', '00:45', '05:35', '00:45', 9, 12, 12, 16, 18, 24),
};
export const LINE_301: BusLine = {
  id: "idfm-301",
  number: "301",
  name: "Bobigny – Pablo Picasso ↔ Val de Fontenay RER",
  operator: "Transdev Ourcq",
  fareZone: "Zone 3",
  color: "#D2D200",
  textColor: "#000000",
  directions: ["Val de Fontenay RER","Bobigny - Pablo Picasso"],
  stops: [
      {
          "id": "301-bobigny-pablo-picasso",
          "name": "Bobigny - Pablo Picasso",
          "city": "Bobigny",
          "mapX": 26.6,
          "mapY": 14,
          "minutesFromStart": 0,
          "accessibleUFR": true,
          "landmark": "Terminus · Bobigny - Pablo Picasso",
          "connections": [
              {
                  "type": "metro",
                  "code": "M5",
                  "color": "#FF7E2E",
                  "textColor": "#111827"
              },
              {
                  "type": "tram",
                  "code": "T1",
                  "color": "#0064B0",
                  "textColor": "#FFFFFF"
              }
          ]
      },
      {
          "id": "301-hotel-de-ville-de-bobigny",
          "name": "Hôtel de Ville de Bobigny",
          "city": "Bobigny",
          "mapX": 17.1,
          "mapY": 14.6,
          "minutesFromStart": 2,
          "accessibleUFR": true
      },
      {
          "id": "301-conservatoire-jean-wiener-liberation",
          "name": "Conservatoire Jean Wiener / Libération",
          "city": "Bobigny",
          "mapX": 10,
          "mapY": 14.8,
          "minutesFromStart": 3,
          "accessibleUFR": true
      },
      {
          "id": "301-louise-michel",
          "name": "Louise Michel",
          "city": "Bobigny",
          "mapX": 11.6,
          "mapY": 20.7,
          "minutesFromStart": 5,
          "accessibleUFR": true
      },
      {
          "id": "301-la-folie",
          "name": "La Folie",
          "city": "Noisy-le-Sec",
          "mapX": 14.2,
          "mapY": 25.6,
          "minutesFromStart": 6,
          "accessibleUFR": true
      },
      {
          "id": "301-avenue-de-bobigny",
          "name": "Avenue de Bobigny",
          "city": "Noisy-le-Sec",
          "mapX": 16.8,
          "mapY": 30.3,
          "minutesFromStart": 8,
          "accessibleUFR": true
      },
      {
          "id": "301-rue-du-parc-vaillant-couturier",
          "name": "Rue du Parc - Vaillant-Couturier",
          "city": "Noisy-le-Sec",
          "mapX": 19.5,
          "mapY": 34.3,
          "minutesFromStart": 10,
          "accessibleUFR": true
      },
      {
          "id": "301-chaalons",
          "name": "Chaalons",
          "city": "Noisy-le-Sec",
          "mapX": 25.2,
          "mapY": 35.5,
          "minutesFromStart": 11,
          "accessibleUFR": true
      },
      {
          "id": "301-jeanne-d-arc",
          "name": "Jeanne d'Arc",
          "city": "Noisy-le-Sec",
          "mapX": 33.4,
          "mapY": 37,
          "minutesFromStart": 13,
          "accessibleUFR": true
      },
      {
          "id": "301-salengro-auffret",
          "name": "Salengro - Auffret",
          "city": "Noisy-le-Sec",
          "mapX": 39.4,
          "mapY": 40.3,
          "minutesFromStart": 14,
          "accessibleUFR": true
      },
      {
          "id": "301-freres-lumiere",
          "name": "Frères Lumière",
          "city": "Noisy-le-Sec",
          "mapX": 37.2,
          "mapY": 45.8,
          "minutesFromStart": 16,
          "accessibleUFR": true
      },
      {
          "id": "301-trois-communes",
          "name": "Trois Communes",
          "city": "Noisy-le-Sec",
          "mapX": 28.3,
          "mapY": 52.6,
          "minutesFromStart": 17,
          "accessibleUFR": true
      },
      {
          "id": "301-montreuil-hopital",
          "name": "Montreuil - Hôpital",
          "city": "Noisy-le-Sec",
          "mapX": 35.5,
          "mapY": 53,
          "minutesFromStart": 19,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "metro",
                  "code": "M11",
                  "color": "#704B1C",
                  "textColor": "#FFFFFF"
              },
              {
                  "type": "bus",
                  "code": "322",
                  "color": "#62B5CE",
                  "textColor": "#0B2530"
              }
          ]
      },
      {
          "id": "301-la-boissiere",
          "name": "La Boissière",
          "city": "Montreuil",
          "mapX": 42.2,
          "mapY": 53.5,
          "minutesFromStart": 21,
          "accessibleUFR": true
      },
      {
          "id": "301-salvador-allende",
          "name": "Salvador Allende",
          "city": "Montreuil",
          "mapX": 50.8,
          "mapY": 54.5,
          "minutesFromStart": 22,
          "accessibleUFR": true
      },
      {
          "id": "301-etienne-dolet",
          "name": "Étienne Dolet",
          "city": "Montreuil",
          "mapX": 58.4,
          "mapY": 55.7,
          "minutesFromStart": 24,
          "accessibleUFR": true
      },
      {
          "id": "301-fort-de-rosny",
          "name": "Fort de Rosny",
          "city": "Rosny-sous-Bois",
          "mapX": 64.8,
          "mapY": 62.9,
          "minutesFromStart": 25,
          "accessibleUFR": true
      },
      {
          "id": "301-saint-exupery",
          "name": "Saint-Exupéry",
          "city": "Montreuil",
          "mapX": 64.5,
          "mapY": 65.6,
          "minutesFromStart": 27,
          "accessibleUFR": true
      },
      {
          "id": "301-parc-de-montreau",
          "name": "Parc de Montreau",
          "city": "Montreuil",
          "mapX": 62.5,
          "mapY": 69.3,
          "minutesFromStart": 29,
          "accessibleUFR": true
      },
      {
          "id": "301-les-ruffins",
          "name": "Les Ruffins",
          "city": "Montreuil",
          "mapX": 57.8,
          "mapY": 73,
          "minutesFromStart": 30,
          "accessibleUFR": true
      },
      {
          "id": "301-grands-pechers",
          "name": "Grands Pêchers",
          "city": "Montreuil",
          "mapX": 57.5,
          "mapY": 78.5,
          "minutesFromStart": 32,
          "accessibleUFR": true
      },
      {
          "id": "301-ernest-renan",
          "name": "Ernest Renan",
          "city": "Fontenay-sous-Bois",
          "mapX": 58.6,
          "mapY": 82.2,
          "minutesFromStart": 33,
          "accessibleUFR": true
      },
      {
          "id": "301-verdun",
          "name": "Verdun",
          "city": "Fontenay-sous-Bois",
          "mapX": 63,
          "mapY": 85.9,
          "minutesFromStart": 35,
          "accessibleUFR": true
      },
      {
          "id": "301-emile-zola",
          "name": "Emile Zola",
          "city": "Fontenay-sous-Bois",
          "mapX": 65.3,
          "mapY": 82.1,
          "minutesFromStart": 36,
          "accessibleUFR": true
      },
      {
          "id": "301-descartes",
          "name": "Descartes",
          "city": "Fontenay-sous-Bois",
          "mapX": 73.6,
          "mapY": 80.2,
          "minutesFromStart": 38,
          "accessibleUFR": true
      },
      {
          "id": "301-la-fonchette-de-fontenay",
          "name": "La Fonchette de Fontenay",
          "city": "Fontenay-sous-Bois",
          "mapX": 83.4,
          "mapY": 80.8,
          "minutesFromStart": 40,
          "accessibleUFR": true
      },
      {
          "id": "301-jean-mace",
          "name": "Jean Macé",
          "city": "Fontenay-sous-Bois",
          "mapX": 84.3,
          "mapY": 84.1,
          "minutesFromStart": 41,
          "accessibleUFR": true
      },
      {
          "id": "301-charles-garcia",
          "name": "Charles Garcia",
          "city": "Fontenay-sous-Bois",
          "mapX": 84.1,
          "mapY": 86.9,
          "minutesFromStart": 43,
          "accessibleUFR": true
      },
      {
          "id": "301-general-de-gaulle",
          "name": "Général de Gaulle",
          "city": "Fontenay-sous-Bois",
          "mapX": 89.9,
          "mapY": 88,
          "minutesFromStart": 44,
          "accessibleUFR": true
      },
      {
          "id": "301-val-de-fontenay-rer",
          "name": "Val de Fontenay RER",
          "city": "Fontenay-sous-Bois",
          "mapX": 94,
          "mapY": 86.9,
          "minutesFromStart": 46,
          "accessibleUFR": true,
          "landmark": "Terminus · Val de Fontenay RER",
          "connections": [
              {
                  "type": "rer",
                  "code": "RER A",
                  "color": "#E3051C",
                  "textColor": "#FFFFFF"
              },
              {
                  "type": "rer",
                  "code": "RER E",
                  "color": "#B34180",
                  "textColor": "#FFFFFF"
              }
          ]
      }
  ],
  schedule: buildStandardSchedule('05:30', '00:50', '05:30', '00:50', 9, 12, 14, 18, 20, 26),
};
export const LINE_318: BusLine = {
  id: "idfm-318",
  number: "318",
  name: "Château de Vincennes ↔ Pantin - Raymond Queneau",
  operator: "RATP Cap Rive Droite",
  fareZone: "Zone 2–3",
  color: "#0055C8",
  textColor: "#FFFFFF",
  directions: ["Pantin - Raymond Queneau","Château de Vincennes"],
  stops: [
      {
          "id": "318-chateau-de-vincennes",
          "name": "Château de Vincennes",
          "city": "Paris",
          "mapX": 94,
          "mapY": 88,
          "minutesFromStart": 0,
          "accessibleUFR": true,
          "landmark": "Terminus · Château de Vincennes",
          "connections": [
              {
                  "type": "metro",
                  "code": "M1",
                  "color": "#FFCE00",
                  "textColor": "#111827"
              }
          ]
      },
      {
          "id": "318-saint-louis",
          "name": "Saint Louis",
          "city": "Vincennes",
          "mapX": 69.1,
          "mapY": 86.7,
          "minutesFromStart": 1,
          "accessibleUFR": true
      },
      {
          "id": "318-fraternite",
          "name": "Fraternité",
          "city": "Vincennes",
          "mapX": 63.4,
          "mapY": 81.5,
          "minutesFromStart": 3,
          "accessibleUFR": true
      },
      {
          "id": "318-vincennes-rer",
          "name": "Vincennes RER",
          "city": "Vincennes",
          "mapX": 53.5,
          "mapY": 84.1,
          "minutesFromStart": 4,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "rer",
                  "code": "RER A",
                  "color": "#E3051C",
                  "textColor": "#FFFFFF"
              }
          ]
      },
      {
          "id": "318-les-laitieres",
          "name": "Les Laitières",
          "city": "Montreuil",
          "mapX": 42.5,
          "mapY": 80,
          "minutesFromStart": 5,
          "accessibleUFR": true
      },
      {
          "id": "318-cuvier",
          "name": "Cuvier",
          "city": "Montreuil",
          "mapX": 38.8,
          "mapY": 78.2,
          "minutesFromStart": 7,
          "accessibleUFR": true
      },
      {
          "id": "318-raspail-republique",
          "name": "Raspail - République",
          "city": "Montreuil",
          "mapX": 35.9,
          "mapY": 75.4,
          "minutesFromStart": 8,
          "accessibleUFR": true
      },
      {
          "id": "318-robespierre",
          "name": "Robespierre",
          "city": "Montreuil",
          "mapX": 33.1,
          "mapY": 71.3,
          "minutesFromStart": 10,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "metro",
                  "code": "M9",
                  "color": "#B6BD00",
                  "textColor": "#111827"
              }
          ]
      },
      {
          "id": "318-victor-hugo",
          "name": "Victor Hugo",
          "city": "Bagnolet",
          "mapX": 28.4,
          "mapY": 67.5,
          "minutesFromStart": 11,
          "accessibleUFR": true
      },
      {
          "id": "318-etienne-marcel",
          "name": "Etienne Marcel",
          "city": "Bagnolet",
          "mapX": 17.3,
          "mapY": 70.3,
          "minutesFromStart": 12,
          "accessibleUFR": true
      },
      {
          "id": "318-lieutenant-thomas",
          "name": "Lieutenant Thomas",
          "city": "Bagnolet",
          "mapX": 13.6,
          "mapY": 67.1,
          "minutesFromStart": 14,
          "accessibleUFR": true
      },
      {
          "id": "318-republique-robespierre",
          "name": "République - Robespierre",
          "city": "Bagnolet",
          "mapX": 23.5,
          "mapY": 64.2,
          "minutesFromStart": 15,
          "accessibleUFR": true
      },
      {
          "id": "318-general-de-gaulle",
          "name": "Général de Gaulle",
          "city": "Bagnolet",
          "mapX": 13.3,
          "mapY": 62.8,
          "minutesFromStart": 16,
          "accessibleUFR": true
      },
      {
          "id": "318-gallieni",
          "name": "Gallieni",
          "city": "Bagnolet",
          "mapX": 14.4,
          "mapY": 58.1,
          "minutesFromStart": 18,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "metro",
                  "code": "M3",
                  "color": "#837902",
                  "textColor": "#FFFFFF"
              }
          ]
      },
      {
          "id": "318-centre-de-sante",
          "name": "Centre de santé",
          "city": "Bagnolet",
          "mapX": 16.3,
          "mapY": 54.6,
          "minutesFromStart": 19,
          "accessibleUFR": true
      },
      {
          "id": "318-la-poste",
          "name": "La Poste",
          "city": "Bagnolet",
          "mapX": 10,
          "mapY": 53.5,
          "minutesFromStart": 21,
          "accessibleUFR": true
      },
      {
          "id": "318-marie-anne-colombier",
          "name": "Marie-Anne Colombier",
          "city": "Bagnolet",
          "mapX": 14.9,
          "mapY": 49.5,
          "minutesFromStart": 22,
          "accessibleUFR": true
      },
      {
          "id": "318-gambetta-rene-alazard",
          "name": "Gambetta - René Alazard",
          "city": "Bagnolet",
          "mapX": 22.3,
          "mapY": 46.5,
          "minutesFromStart": 23,
          "accessibleUFR": true
      },
      {
          "id": "318-rene-alazard-sadi-carnot",
          "name": "René Alazard - Sadi Carnot",
          "city": "Bagnolet",
          "mapX": 29.5,
          "mapY": 46.5,
          "minutesFromStart": 25,
          "accessibleUFR": true
      },
      {
          "id": "318-rue-de-pantin",
          "name": "Rue de Pantin",
          "city": "Bagnolet",
          "mapX": 32.6,
          "mapY": 42.1,
          "minutesFromStart": 26,
          "accessibleUFR": true
      },
      {
          "id": "318-girardot",
          "name": "Girardot",
          "city": "Bagnolet",
          "mapX": 37,
          "mapY": 42.9,
          "minutesFromStart": 27,
          "accessibleUFR": true
      },
      {
          "id": "318-cimetiere",
          "name": "Cimetière",
          "city": "Bagnolet",
          "mapX": 41.9,
          "mapY": 41.6,
          "minutesFromStart": 29,
          "accessibleUFR": true
      },
      {
          "id": "318-mairie",
          "name": "Mairie",
          "city": "Romainville",
          "mapX": 41.2,
          "mapY": 40.3,
          "minutesFromStart": 30,
          "accessibleUFR": true
      },
      {
          "id": "318-floreal",
          "name": "Floréal",
          "city": "Bagnolet",
          "mapX": 46.7,
          "mapY": 39.1,
          "minutesFromStart": 32,
          "accessibleUFR": true
      },
      {
          "id": "318-les-noyers",
          "name": "Les Noyers",
          "city": "Romainville",
          "mapX": 66.3,
          "mapY": 37.6,
          "minutesFromStart": 33,
          "accessibleUFR": true
      },
      {
          "id": "318-gabriel-husson",
          "name": "Gabriel Husson",
          "city": "Romainville",
          "mapX": 79.5,
          "mapY": 35.3,
          "minutesFromStart": 34,
          "accessibleUFR": true
      },
      {
          "id": "318-romainville-carnot",
          "name": "Romainville - Carnot",
          "city": "Romainville",
          "mapX": 90.8,
          "mapY": 31.4,
          "minutesFromStart": 36,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "metro",
                  "code": "M11",
                  "color": "#704B1C",
                  "textColor": "#FFFFFF"
              },
              {
                  "type": "bus",
                  "code": "322",
                  "color": "#62B5CE",
                  "textColor": "#0B2530"
              }
          ]
      },
      {
          "id": "318-paul-vaillant-couturier",
          "name": "Paul Vaillant Couturier",
          "city": "Romainville",
          "mapX": 64.4,
          "mapY": 29.2,
          "minutesFromStart": 37,
          "accessibleUFR": true
      },
      {
          "id": "318-romainville-vassou",
          "name": "Romainville - Vassou",
          "city": "Romainville",
          "mapX": 54.3,
          "mapY": 28.1,
          "minutesFromStart": 38,
          "accessibleUFR": true
      },
      {
          "id": "318-maneyrol",
          "name": "Maneyrol",
          "city": "Romainville",
          "mapX": 49.9,
          "mapY": 23.3,
          "minutesFromStart": 40,
          "accessibleUFR": true
      },
      {
          "id": "318-bretagnes",
          "name": "Bretagnes",
          "city": "Romainville",
          "mapX": 45.6,
          "mapY": 20.5,
          "minutesFromStart": 41,
          "accessibleUFR": true
      },
      {
          "id": "318-paddock-paris",
          "name": "Paddock Paris",
          "city": "Romainville",
          "mapX": 51.2,
          "mapY": 18.9,
          "minutesFromStart": 43,
          "accessibleUFR": true
      },
      {
          "id": "318-trou-vassou",
          "name": "Trou Vassou",
          "city": "Romainville",
          "mapX": 66.4,
          "mapY": 20.1,
          "minutesFromStart": 44,
          "accessibleUFR": true
      },
      {
          "id": "318-chantaloups",
          "name": "Chantaloups",
          "city": "Romainville",
          "mapX": 74.3,
          "mapY": 19,
          "minutesFromStart": 45,
          "accessibleUFR": true
      },
      {
          "id": "318-louise-dory",
          "name": "Louise Dory",
          "city": "Romainville",
          "mapX": 71.4,
          "mapY": 16.1,
          "minutesFromStart": 47,
          "accessibleUFR": true
      },
      {
          "id": "318-pantin-raymond-queneau",
          "name": "Pantin - Raymond Queneau",
          "city": "Pantin",
          "mapX": 45.9,
          "mapY": 14,
          "minutesFromStart": 48,
          "accessibleUFR": true,
          "landmark": "Terminus · Pantin - Raymond Queneau"
      }
  ],
  schedule: buildStandardSchedule('05:25', '00:45', '05:20', '00:45', 8, 12, 13, 17, 18, 25),
};
export const LINE_N16: BusLine = {
  id: "idfm-n16",
  number: "N16",
  name: "Pont de Levallois ↔ Mairie de Montreuil (Noctilien)",
  operator: "RATP Cap Boucles de Marne",
  fareZone: "Noctilien 1–3",
  color: "#D2D200",
  textColor: "#000000",
  directions: ["Mairie de Montreuil","Pont de Levallois - Bécon"],
  stops: [
      {
          "id": "n16-pont-de-levallois-becon",
          "name": "Pont de Levallois - Bécon",
          "city": "Levallois-Perret",
          "mapX": 10.2,
          "mapY": 18,
          "minutesFromStart": 0,
          "accessibleUFR": true,
          "landmark": "Terminus · Pont de Levallois - Bécon"
      },
      {
          "id": "n16-picasso",
          "name": "Picasso",
          "city": "Levallois-Perret",
          "mapX": 10,
          "mapY": 14,
          "minutesFromStart": 1,
          "accessibleUFR": true
      },
      {
          "id": "n16-vaillant-couturier",
          "name": "Vaillant-Couturier",
          "city": "Levallois-Perret",
          "mapX": 13.8,
          "mapY": 19.8,
          "minutesFromStart": 2,
          "accessibleUFR": true
      },
      {
          "id": "n16-mairie-de-levallois",
          "name": "Mairie de Levallois",
          "city": "Levallois-Perret",
          "mapX": 14.8,
          "mapY": 22.8,
          "minutesFromStart": 3,
          "accessibleUFR": true
      },
      {
          "id": "n16-anatole-france",
          "name": "Anatole France",
          "city": "Levallois-Perret",
          "mapX": 12.7,
          "mapY": 25.2,
          "minutesFromStart": 4,
          "accessibleUFR": true
      },
      {
          "id": "n16-square-sainte-odile",
          "name": "Square Sainte-Odile",
          "city": "Paris",
          "mapX": 17.4,
          "mapY": 30.1,
          "minutesFromStart": 4,
          "accessibleUFR": true
      },
      {
          "id": "n16-porte-de-champerret",
          "name": "Porte de Champerret",
          "city": "Paris",
          "mapX": 16.4,
          "mapY": 33.1,
          "minutesFromStart": 5,
          "accessibleUFR": true
      },
      {
          "id": "n16-pereire-le-chatelier",
          "name": "Pereire - Le Chatelier",
          "city": "Paris",
          "mapX": 18.1,
          "mapY": 33.9,
          "minutesFromStart": 6,
          "accessibleUFR": true
      },
      {
          "id": "n16-pereire-villiers",
          "name": "Pereire - Villiers",
          "city": "Paris",
          "mapX": 19.9,
          "mapY": 34.7,
          "minutesFromStart": 7,
          "accessibleUFR": true
      },
      {
          "id": "n16-villiers",
          "name": "Villiers",
          "city": "Paris",
          "mapX": 28.3,
          "mapY": 38.8,
          "minutesFromStart": 8,
          "accessibleUFR": true
      },
      {
          "id": "n16-europe",
          "name": "Europe",
          "city": "Paris",
          "mapX": 31.6,
          "mapY": 42.2,
          "minutesFromStart": 9,
          "accessibleUFR": true
      },
      {
          "id": "n16-gare-saint-lazare-rome",
          "name": "Gare Saint-Lazare - Rome",
          "city": "Paris",
          "mapX": 32.5,
          "mapY": 46.7,
          "minutesFromStart": 10,
          "accessibleUFR": true
      },
      {
          "id": "n16-gare-saint-lazare",
          "name": "Gare Saint-Lazare",
          "city": "Paris",
          "mapX": 33.3,
          "mapY": 47.5,
          "minutesFromStart": 11,
          "accessibleUFR": true
      },
      {
          "id": "n16-rome-haussmann",
          "name": "Rome - Haussmann",
          "city": "Paris",
          "mapX": 33.9,
          "mapY": 49.3,
          "minutesFromStart": 11,
          "accessibleUFR": true
      },
      {
          "id": "n16-havre-haussmann",
          "name": "Havre - Haussmann",
          "city": "Paris",
          "mapX": 34.6,
          "mapY": 50.1,
          "minutesFromStart": 12,
          "accessibleUFR": true
      },
      {
          "id": "n16-auber",
          "name": "Auber",
          "city": "Paris",
          "mapX": 35.6,
          "mapY": 51.6,
          "minutesFromStart": 13,
          "accessibleUFR": true
      },
      {
          "id": "n16-opera",
          "name": "Opéra",
          "city": "Paris",
          "mapX": 36.8,
          "mapY": 53.2,
          "minutesFromStart": 14,
          "accessibleUFR": true
      },
      {
          "id": "n16-opera-4-septembre",
          "name": "Opéra - 4 Septembre",
          "city": "Paris",
          "mapX": 37.4,
          "mapY": 54.5,
          "minutesFromStart": 15,
          "accessibleUFR": true
      },
      {
          "id": "n16-choiseul",
          "name": "Choiseul",
          "city": "Paris",
          "mapX": 39,
          "mapY": 52.7,
          "minutesFromStart": 16,
          "accessibleUFR": true
      },
      {
          "id": "n16-richelieu-drouot",
          "name": "Richelieu - Drouot",
          "city": "Paris",
          "mapX": 40.3,
          "mapY": 52.2,
          "minutesFromStart": 17,
          "accessibleUFR": true
      },
      {
          "id": "n16-grands-boulevards",
          "name": "Grands Boulevards",
          "city": "Paris",
          "mapX": 42.4,
          "mapY": 53.8,
          "minutesFromStart": 18,
          "accessibleUFR": true
      },
      {
          "id": "n16-richelieu-4-septembre",
          "name": "Richelieu - 4 Septembre",
          "city": "Paris",
          "mapX": 39.9,
          "mapY": 55.8,
          "minutesFromStart": 18,
          "accessibleUFR": true
      },
      {
          "id": "n16-bourse",
          "name": "Bourse",
          "city": "Paris",
          "mapX": 41.4,
          "mapY": 56.5,
          "minutesFromStart": 19,
          "accessibleUFR": true
      },
      {
          "id": "n16-reaumur-montmartre",
          "name": "Réaumur - Montmartre",
          "city": "Paris",
          "mapX": 42.8,
          "mapY": 57.3,
          "minutesFromStart": 20,
          "accessibleUFR": true
      },
      {
          "id": "n16-louvre-etienne-marcel",
          "name": "Louvre - Étienne Marcel",
          "city": "Paris",
          "mapX": 42.5,
          "mapY": 61.3,
          "minutesFromStart": 21,
          "accessibleUFR": true
      },
      {
          "id": "n16-bourse-de-commerce",
          "name": "Bourse de Commerce",
          "city": "Paris",
          "mapX": 42,
          "mapY": 63.9,
          "minutesFromStart": 22,
          "accessibleUFR": true
      },
      {
          "id": "n16-louvre-rivoli",
          "name": "Louvre - Rivoli",
          "city": "Paris",
          "mapX": 41.3,
          "mapY": 67.2,
          "minutesFromStart": 23,
          "accessibleUFR": true
      },
      {
          "id": "n16-rivoli-pont-neuf",
          "name": "Rivoli - Pont Neuf",
          "city": "Paris",
          "mapX": 43.2,
          "mapY": 68.7,
          "minutesFromStart": 24,
          "accessibleUFR": true
      },
      {
          "id": "n16-pont-neuf-quai-du-louvre",
          "name": "Pont Neuf - Quai du Louvre",
          "city": "Paris",
          "mapX": 42.5,
          "mapY": 70.9,
          "minutesFromStart": 25,
          "accessibleUFR": true
      },
      {
          "id": "n16-chatelet-quai-de-gesvres",
          "name": "Châtelet - Quai de Gesvres",
          "city": "Paris",
          "mapX": 45.2,
          "mapY": 72.8,
          "minutesFromStart": 25,
          "accessibleUFR": true
      },
      {
          "id": "n16-hotel-de-ville",
          "name": "Hôtel de Ville",
          "city": "Paris",
          "mapX": 46.8,
          "mapY": 72.3,
          "minutesFromStart": 26,
          "accessibleUFR": true
      },
      {
          "id": "n16-academie-du-climat",
          "name": "Académie du Climat",
          "city": "Paris",
          "mapX": 49.9,
          "mapY": 73.8,
          "minutesFromStart": 27,
          "accessibleUFR": true
      },
      {
          "id": "n16-rue-de-jouy",
          "name": "Rue de Jouy",
          "city": "Paris",
          "mapX": 50.2,
          "mapY": 74.7,
          "minutesFromStart": 28,
          "accessibleUFR": true
      },
      {
          "id": "n16-saint-paul",
          "name": "Saint-Paul",
          "city": "Paris",
          "mapX": 52.3,
          "mapY": 75.5,
          "minutesFromStart": 29,
          "accessibleUFR": true
      },
      {
          "id": "n16-birague",
          "name": "Birague",
          "city": "Paris",
          "mapX": 54,
          "mapY": 76.9,
          "minutesFromStart": 30,
          "accessibleUFR": true
      },
      {
          "id": "n16-bastille-rue-saint-antoine",
          "name": "Bastille - Rue Saint-Antoine",
          "city": "Paris",
          "mapX": 55.3,
          "mapY": 77.6,
          "minutesFromStart": 31,
          "accessibleUFR": true
      },
      {
          "id": "n16-bastille",
          "name": "Bastille",
          "city": "Paris",
          "mapX": 56.3,
          "mapY": 79.6,
          "minutesFromStart": 32,
          "accessibleUFR": true
      },
      {
          "id": "n16-lyon-ledru-rollin",
          "name": "Lyon - Ledru Rollin",
          "city": "Paris",
          "mapX": 57.2,
          "mapY": 83.8,
          "minutesFromStart": 33,
          "accessibleUFR": true
      },
      {
          "id": "n16-gare-de-lyon-diderot",
          "name": "Gare de Lyon - Diderot",
          "city": "Paris",
          "mapX": 58.2,
          "mapY": 88,
          "minutesFromStart": 33,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "metro",
                  "code": "M1",
                  "color": "#FFCE00",
                  "textColor": "#111827"
              },
              {
                  "type": "rer",
                  "code": "RER A",
                  "color": "#E3051C",
                  "textColor": "#FFFFFF"
              }
          ]
      },
      {
          "id": "n16-daumesnil-ledru-rollin",
          "name": "Daumesnil - Ledru Rollin",
          "city": "Paris",
          "mapX": 57.9,
          "mapY": 84,
          "minutesFromStart": 34,
          "accessibleUFR": true
      },
      {
          "id": "n16-ledru-rollin-faubourg-saint-antoine",
          "name": "Ledru Rollin - Faubourg Saint-Antoine",
          "city": "Paris",
          "mapX": 59.5,
          "mapY": 80.3,
          "minutesFromStart": 35,
          "accessibleUFR": true
      },
      {
          "id": "n16-charonne-keller",
          "name": "Charonne - Keller",
          "city": "Paris",
          "mapX": 60.1,
          "mapY": 78.1,
          "minutesFromStart": 36,
          "accessibleUFR": true
      },
      {
          "id": "n16-basfroi",
          "name": "Basfroi",
          "city": "Paris",
          "mapX": 60.9,
          "mapY": 74.3,
          "minutesFromStart": 37,
          "accessibleUFR": true
      },
      {
          "id": "n16-voltaire-leon-blum",
          "name": "Voltaire - Léon Blum",
          "city": "Paris",
          "mapX": 62,
          "mapY": 71.4,
          "minutesFromStart": 38,
          "accessibleUFR": true
      },
      {
          "id": "n16-saint-maur-servan",
          "name": "Saint-Maur - Servan",
          "city": "Paris",
          "mapX": 64.2,
          "mapY": 70,
          "minutesFromStart": 39,
          "accessibleUFR": true
      },
      {
          "id": "n16-roquette-pere-lachaise",
          "name": "Roquette - Père Lachaise",
          "city": "Paris",
          "mapX": 65.6,
          "mapY": 68.4,
          "minutesFromStart": 40,
          "accessibleUFR": true
      },
      {
          "id": "n16-folie-regnault-chemin-vert",
          "name": "Folie Regnault - Chemin Vert",
          "city": "Paris",
          "mapX": 64.3,
          "mapY": 65.8,
          "minutesFromStart": 40,
          "accessibleUFR": true
      },
      {
          "id": "n16-pere-lachaise",
          "name": "Père Lachaise",
          "city": "Paris",
          "mapX": 65.6,
          "mapY": 65.1,
          "minutesFromStart": 41,
          "accessibleUFR": true
      },
      {
          "id": "n16-auguste-metivier-pere-lachaise",
          "name": "Auguste Métivier / Père Lachaise",
          "city": "Paris",
          "mapX": 65.8,
          "mapY": 64.1,
          "minutesFromStart": 42,
          "accessibleUFR": true
      },
      {
          "id": "n16-muriers",
          "name": "Mûriers",
          "city": "Paris",
          "mapX": 68,
          "mapY": 62.8,
          "minutesFromStart": 43,
          "accessibleUFR": true
      },
      {
          "id": "n16-martin-nadaud",
          "name": "Martin Nadaud",
          "city": "Paris",
          "mapX": 69.4,
          "mapY": 61.8,
          "minutesFromStart": 44,
          "accessibleUFR": true
      },
      {
          "id": "n16-gambetta",
          "name": "Gambetta",
          "city": "Paris",
          "mapX": 70.7,
          "mapY": 61.7,
          "minutesFromStart": 45,
          "accessibleUFR": true
      },
      {
          "id": "n16-hopital-tenon",
          "name": "Hôpital Tenon",
          "city": "Paris",
          "mapX": 72.4,
          "mapY": 61.7,
          "minutesFromStart": 46,
          "accessibleUFR": true
      },
      {
          "id": "n16-pelleport-bretonneau",
          "name": "Pelleport Bretonneau",
          "city": "Paris",
          "mapX": 72.8,
          "mapY": 57.7,
          "minutesFromStart": 47,
          "accessibleUFR": true
      },
      {
          "id": "n16-pelleport",
          "name": "Pelleport",
          "city": "Paris",
          "mapX": 74,
          "mapY": 62.2,
          "minutesFromStart": 47,
          "accessibleUFR": true
      },
      {
          "id": "n16-pelleport-bagnolet",
          "name": "Pelleport - Bagnolet",
          "city": "Paris",
          "mapX": 75.4,
          "mapY": 64.9,
          "minutesFromStart": 48,
          "accessibleUFR": true
      },
      {
          "id": "n16-porte-de-bagnolet",
          "name": "Porte de Bagnolet",
          "city": "Paris",
          "mapX": 76.8,
          "mapY": 62.1,
          "minutesFromStart": 49,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "metro",
                  "code": "M3",
                  "color": "#837902",
                  "textColor": "#FFFFFF"
              },
              {
                  "type": "tram",
                  "code": "T3b",
                  "color": "#00A88F",
                  "textColor": "#FFFFFF"
              }
          ]
      },
      {
          "id": "n16-echangeur-de-bagnolet",
          "name": "Echangeur de Bagnolet",
          "city": "Paris",
          "mapX": 78.1,
          "mapY": 62,
          "minutesFromStart": 50,
          "accessibleUFR": true
      },
      {
          "id": "n16-general-de-gaulle",
          "name": "Général de Gaulle",
          "city": "Bagnolet",
          "mapX": 80.3,
          "mapY": 65.3,
          "minutesFromStart": 51,
          "accessibleUFR": true
      },
      {
          "id": "n16-republique-robespierre",
          "name": "République - Robespierre",
          "city": "Bagnolet",
          "mapX": 82.4,
          "mapY": 67.9,
          "minutesFromStart": 52,
          "accessibleUFR": true
      },
      {
          "id": "n16-fraternite",
          "name": "Fraternité",
          "city": "Bagnolet",
          "mapX": 84.1,
          "mapY": 68.9,
          "minutesFromStart": 53,
          "accessibleUFR": true
      },
      {
          "id": "n16-sorins",
          "name": "Sorins",
          "city": "Montreuil",
          "mapX": 86.3,
          "mapY": 70.3,
          "minutesFromStart": 54,
          "accessibleUFR": true
      },
      {
          "id": "n16-marche",
          "name": "Marché",
          "city": "Montreuil",
          "mapX": 89.2,
          "mapY": 70.6,
          "minutesFromStart": 54,
          "accessibleUFR": true
      },
      {
          "id": "n16-croix-de-chavaux-rouget-de-lisle",
          "name": "Croix de Chavaux - Rouget de Lisle",
          "city": "Montreuil",
          "mapX": 91.2,
          "mapY": 70.4,
          "minutesFromStart": 55,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "metro",
                  "code": "M9",
                  "color": "#B6BD00",
                  "textColor": "#111827"
              }
          ]
      },
      {
          "id": "n16-victor-hugo",
          "name": "Victor Hugo",
          "city": "Montreuil",
          "mapX": 92.3,
          "mapY": 67.9,
          "minutesFromStart": 56,
          "accessibleUFR": true
      },
      {
          "id": "n16-mairie-de-montreuil-rouget-de-lisle",
          "name": "Mairie de Montreuil - Rouget de Lisle",
          "city": "Montreuil",
          "mapX": 93,
          "mapY": 66.2,
          "minutesFromStart": 57,
          "accessibleUFR": true
      },
      {
          "id": "n16-mairie-de-montreuil",
          "name": "Mairie de Montreuil",
          "city": "Montreuil",
          "mapX": 94,
          "mapY": 65.2,
          "minutesFromStart": 58,
          "accessibleUFR": true,
          "landmark": "Terminus · Mairie de Montreuil",
          "connections": [
              {
                  "type": "metro",
                  "code": "M9",
                  "color": "#B6BD00",
                  "textColor": "#111827"
              },
              {
                  "type": "bus",
                  "code": "322",
                  "color": "#62B5CE",
                  "textColor": "#0B2530"
              }
          ]
      }
  ],
  schedule: buildNightSchedule(),
};
export const LINE_N34: BusLine = {
  id: "idfm-n34",
  number: "N34",
  name: "Gare de Lyon ↔ Gare de Torcy (Noctilien)",
  operator: "RATP Cap Boucles de Marne",
  fareZone: "Noctilien 1–5",
  color: "#D2D200",
  textColor: "#000000",
  directions: ["Gare de Torcy","Gare de Lyon - Diderot"],
  stops: [
      {
          "id": "n34-gare-de-lyon-diderot",
          "name": "Gare de Lyon - Diderot",
          "city": "Paris",
          "mapX": 10,
          "mapY": 72.6,
          "minutesFromStart": 0,
          "accessibleUFR": true,
          "landmark": "Terminus · Gare de Lyon - Diderot",
          "connections": [
              {
                  "type": "metro",
                  "code": "M1",
                  "color": "#FFCE00",
                  "textColor": "#111827"
              },
              {
                  "type": "rer",
                  "code": "RER A",
                  "color": "#E3051C",
                  "textColor": "#FFFFFF"
              }
          ]
      },
      {
          "id": "n34-gare-de-lyon-maison-de-la-ratp",
          "name": "Gare de Lyon - Maison de la RATP",
          "city": "Paris",
          "mapX": 10.5,
          "mapY": 78.4,
          "minutesFromStart": 1,
          "accessibleUFR": true
      },
      {
          "id": "n34-daumesnil-ledru-rollin",
          "name": "Daumesnil - Ledru Rollin",
          "city": "Paris",
          "mapX": 10.1,
          "mapY": 65.7,
          "minutesFromStart": 2,
          "accessibleUFR": true
      },
      {
          "id": "n34-ledru-rollin-faubourg-saint-antoine",
          "name": "Ledru Rollin - Faubourg Saint-Antoine",
          "city": "Paris",
          "mapX": 11.1,
          "mapY": 59.5,
          "minutesFromStart": 3,
          "accessibleUFR": true
      },
      {
          "id": "n34-charonne-keller",
          "name": "Charonne - Keller",
          "city": "Paris",
          "mapX": 11.4,
          "mapY": 55.8,
          "minutesFromStart": 4,
          "accessibleUFR": true
      },
      {
          "id": "n34-basfroi",
          "name": "Basfroi",
          "city": "Paris",
          "mapX": 11.8,
          "mapY": 49.4,
          "minutesFromStart": 5,
          "accessibleUFR": true
      },
      {
          "id": "n34-voltaire-leon-blum",
          "name": "Voltaire - Léon Blum",
          "city": "Paris",
          "mapX": 12.5,
          "mapY": 44.5,
          "minutesFromStart": 6,
          "accessibleUFR": true
      },
      {
          "id": "n34-saint-maur-servan",
          "name": "Saint-Maur - Servan",
          "city": "Paris",
          "mapX": 13.7,
          "mapY": 42.2,
          "minutesFromStart": 7,
          "accessibleUFR": true
      },
      {
          "id": "n34-roquette-pere-lachaise",
          "name": "Roquette - Père Lachaise",
          "city": "Paris",
          "mapX": 14.5,
          "mapY": 39.4,
          "minutesFromStart": 8,
          "accessibleUFR": true
      },
      {
          "id": "n34-folie-regnault-chemin-vert",
          "name": "Folie Regnault - Chemin Vert",
          "city": "Paris",
          "mapX": 13.8,
          "mapY": 35,
          "minutesFromStart": 8,
          "accessibleUFR": true
      },
      {
          "id": "n34-pere-lachaise",
          "name": "Père Lachaise",
          "city": "Paris",
          "mapX": 14.5,
          "mapY": 33.9,
          "minutesFromStart": 9,
          "accessibleUFR": true
      },
      {
          "id": "n34-auguste-metivier-pere-lachaise",
          "name": "Auguste Métivier / Père Lachaise",
          "city": "Paris",
          "mapX": 14.7,
          "mapY": 32.2,
          "minutesFromStart": 10,
          "accessibleUFR": true
      },
      {
          "id": "n34-muriers",
          "name": "Mûriers",
          "city": "Paris",
          "mapX": 15.9,
          "mapY": 30,
          "minutesFromStart": 11,
          "accessibleUFR": true
      },
      {
          "id": "n34-martin-nadaud",
          "name": "Martin Nadaud",
          "city": "Paris",
          "mapX": 16.7,
          "mapY": 28.3,
          "minutesFromStart": 12,
          "accessibleUFR": true
      },
      {
          "id": "n34-gambetta",
          "name": "Gambetta",
          "city": "Paris",
          "mapX": 17.4,
          "mapY": 28.1,
          "minutesFromStart": 13,
          "accessibleUFR": true
      },
      {
          "id": "n34-hopital-tenon",
          "name": "Hôpital Tenon",
          "city": "Paris",
          "mapX": 18.4,
          "mapY": 28.2,
          "minutesFromStart": 14,
          "accessibleUFR": true
      },
      {
          "id": "n34-pelleport-bretonneau",
          "name": "Pelleport Bretonneau",
          "city": "Paris",
          "mapX": 18.6,
          "mapY": 21.5,
          "minutesFromStart": 15,
          "accessibleUFR": true
      },
      {
          "id": "n34-pelleport",
          "name": "Pelleport",
          "city": "Paris",
          "mapX": 19.3,
          "mapY": 28.9,
          "minutesFromStart": 16,
          "accessibleUFR": true
      },
      {
          "id": "n34-pelleport-bagnolet",
          "name": "Pelleport - Bagnolet",
          "city": "Paris",
          "mapX": 20.1,
          "mapY": 33.5,
          "minutesFromStart": 17,
          "accessibleUFR": true
      },
      {
          "id": "n34-porte-de-bagnolet",
          "name": "Porte de Bagnolet",
          "city": "Paris",
          "mapX": 20.9,
          "mapY": 28.8,
          "minutesFromStart": 18,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "metro",
                  "code": "M3",
                  "color": "#837902",
                  "textColor": "#FFFFFF"
              },
              {
                  "type": "tram",
                  "code": "T3b",
                  "color": "#00A88F",
                  "textColor": "#FFFFFF"
              }
          ]
      },
      {
          "id": "n34-echangeur-de-bagnolet",
          "name": "Echangeur de Bagnolet",
          "city": "Paris",
          "mapX": 21.6,
          "mapY": 28.6,
          "minutesFromStart": 19,
          "accessibleUFR": true
      },
      {
          "id": "n34-general-de-gaulle",
          "name": "Général de Gaulle",
          "city": "Bagnolet",
          "mapX": 22.9,
          "mapY": 34.3,
          "minutesFromStart": 20,
          "accessibleUFR": true
      },
      {
          "id": "n34-republique-robespierre",
          "name": "République - Robespierre",
          "city": "Bagnolet",
          "mapX": 24.1,
          "mapY": 38.5,
          "minutesFromStart": 21,
          "accessibleUFR": true
      },
      {
          "id": "n34-fraternite",
          "name": "Fraternité",
          "city": "Bagnolet",
          "mapX": 25,
          "mapY": 40.3,
          "minutesFromStart": 22,
          "accessibleUFR": true
      },
      {
          "id": "n34-sorins",
          "name": "Sorins",
          "city": "Montreuil",
          "mapX": 26.3,
          "mapY": 42.7,
          "minutesFromStart": 23,
          "accessibleUFR": true
      },
      {
          "id": "n34-marche",
          "name": "Marché",
          "city": "Montreuil",
          "mapX": 28,
          "mapY": 43.2,
          "minutesFromStart": 24,
          "accessibleUFR": true
      },
      {
          "id": "n34-croix-de-chavaux-rouget-de-lisle",
          "name": "Croix de Chavaux - Rouget de Lisle",
          "city": "Montreuil",
          "mapX": 29.1,
          "mapY": 42.7,
          "minutesFromStart": 25,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "metro",
                  "code": "M9",
                  "color": "#B6BD00",
                  "textColor": "#111827"
              }
          ]
      },
      {
          "id": "n34-victor-hugo",
          "name": "Victor Hugo",
          "city": "Montreuil",
          "mapX": 29.8,
          "mapY": 38.6,
          "minutesFromStart": 25,
          "accessibleUFR": true
      },
      {
          "id": "n34-mairie-de-montreuil-rouget-de-lisle",
          "name": "Mairie de Montreuil - Rouget de Lisle",
          "city": "Montreuil",
          "mapX": 30.2,
          "mapY": 35.7,
          "minutesFromStart": 26,
          "accessibleUFR": true
      },
      {
          "id": "n34-mairie-de-montreuil",
          "name": "Mairie de Montreuil",
          "city": "Montreuil",
          "mapX": 30.7,
          "mapY": 34,
          "minutesFromStart": 27,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "metro",
                  "code": "M9",
                  "color": "#B6BD00",
                  "textColor": "#111827"
              },
              {
                  "type": "bus",
                  "code": "322",
                  "color": "#62B5CE",
                  "textColor": "#0B2530"
              }
          ]
      },
      {
          "id": "n34-centre-administratif",
          "name": "Centre Administratif",
          "city": "Montreuil",
          "mapX": 31.1,
          "mapY": 37.6,
          "minutesFromStart": 28,
          "accessibleUFR": true
      },
      {
          "id": "n34-lycee-jean-jaures",
          "name": "Lycée Jean Jaurès",
          "city": "Montreuil",
          "mapX": 32.7,
          "mapY": 31.6,
          "minutesFromStart": 29,
          "accessibleUFR": true
      },
      {
          "id": "n34-danton",
          "name": "Danton",
          "city": "Montreuil",
          "mapX": 33.8,
          "mapY": 28.3,
          "minutesFromStart": 30,
          "accessibleUFR": true
      },
      {
          "id": "n34-edouard-branly",
          "name": "Edouard Branly",
          "city": "Montreuil",
          "mapX": 35,
          "mapY": 22.4,
          "minutesFromStart": 31,
          "accessibleUFR": true
      },
      {
          "id": "n34-nouvelle-france",
          "name": "Nouvelle France",
          "city": "Montreuil",
          "mapX": 36.1,
          "mapY": 19.4,
          "minutesFromStart": 32,
          "accessibleUFR": true
      },
      {
          "id": "n34-acacia",
          "name": "Acacia",
          "city": "Montreuil",
          "mapX": 37.4,
          "mapY": 16.5,
          "minutesFromStart": 33,
          "accessibleUFR": true
      },
      {
          "id": "n34-fort-de-rosny",
          "name": "Fort de Rosny",
          "city": "Montreuil",
          "mapX": 38.8,
          "mapY": 14,
          "minutesFromStart": 34,
          "accessibleUFR": true
      },
      {
          "id": "n34-saint-exupery",
          "name": "Saint-Exupéry",
          "city": "Montreuil",
          "mapX": 38.9,
          "mapY": 18.5,
          "minutesFromStart": 35,
          "accessibleUFR": true
      },
      {
          "id": "n34-babeuf",
          "name": "Babeuf",
          "city": "Montreuil",
          "mapX": 40.1,
          "mapY": 23,
          "minutesFromStart": 36,
          "accessibleUFR": true
      },
      {
          "id": "n34-charles-delavacquerie",
          "name": "Charles Delavacquerie",
          "city": "Montreuil",
          "mapX": 40.9,
          "mapY": 24.9,
          "minutesFromStart": 37,
          "accessibleUFR": true
      },
      {
          "id": "n34-le-morillon",
          "name": "Le Morillon",
          "city": "Montreuil",
          "mapX": 41.3,
          "mapY": 29.2,
          "minutesFromStart": 38,
          "accessibleUFR": true
      },
      {
          "id": "n34-jules-guesde",
          "name": "Jules Guesde",
          "city": "Montreuil",
          "mapX": 42.3,
          "mapY": 33.6,
          "minutesFromStart": 39,
          "accessibleUFR": true
      },
      {
          "id": "n34-cimetiere-de-vincennes",
          "name": "Cimetière de Vincennes",
          "city": "Fontenay-sous-Bois",
          "mapX": 42,
          "mapY": 38.5,
          "minutesFromStart": 40,
          "accessibleUFR": true
      },
      {
          "id": "n34-la-fontaine",
          "name": "La Fontaine",
          "city": "Fontenay-sous-Bois",
          "mapX": 42,
          "mapY": 43.2,
          "minutesFromStart": 41,
          "accessibleUFR": true
      },
      {
          "id": "n34-jean-mace",
          "name": "Jean Macé",
          "city": "Fontenay-sous-Bois",
          "mapX": 42.2,
          "mapY": 49.3,
          "minutesFromStart": 41,
          "accessibleUFR": true
      },
      {
          "id": "n34-pablo-picasso",
          "name": "Pablo Picasso",
          "city": "Fontenay-sous-Bois",
          "mapX": 43.5,
          "mapY": 50.5,
          "minutesFromStart": 42,
          "accessibleUFR": true
      },
      {
          "id": "n34-val-de-fontenay-rer",
          "name": "Val de Fontenay RER",
          "city": "Fontenay-sous-Bois",
          "mapX": 44,
          "mapY": 54.4,
          "minutesFromStart": 43,
          "accessibleUFR": true,
          "connections": [
              {
                  "type": "rer",
                  "code": "RER A",
                  "color": "#E3051C",
                  "textColor": "#FFFFFF"
              },
              {
                  "type": "rer",
                  "code": "RER E",
                  "color": "#B34180",
                  "textColor": "#FFFFFF"
              }
          ]
      },
      {
          "id": "n34-val-de-fontenay-louison-bobet",
          "name": "Val de Fontenay - Louison Bobet",
          "city": "Fontenay-sous-Bois",
          "mapX": 44.5,
          "mapY": 56.9,
          "minutesFromStart": 44,
          "accessibleUFR": true
      },
      {
          "id": "n34-ofpra-val-de-fontenay",
          "name": "Ofpra - Val de Fontenay",
          "city": "Fontenay-sous-Bois",
          "mapX": 45.3,
          "mapY": 54.5,
          "minutesFromStart": 45,
          "accessibleUFR": true
      },
      {
          "id": "n34-rond-point-du-general-leclerc",
          "name": "Rond-Point du Général Leclerc",
          "city": "Le Perreux-sur-Marne",
          "mapX": 46.3,
          "mapY": 63,
          "minutesFromStart": 46,
          "accessibleUFR": true
      },
      {
          "id": "n34-avron",
          "name": "Avron",
          "city": "Le Perreux-sur-Marne",
          "mapX": 47.3,
          "mapY": 63,
          "minutesFromStart": 47,
          "accessibleUFR": true
      },
      {
          "id": "n34-jouleau",
          "name": "Jouleau",
          "city": "Le Perreux-sur-Marne",
          "mapX": 50.1,
          "mapY": 58.5,
          "minutesFromStart": 48,
          "accessibleUFR": true
      },
      {
          "id": "n34-neuilly-plaisance",
          "name": "Neuilly-Plaisance",
          "city": "Neuilly-Plaisance",
          "mapX": 51.8,
          "mapY": 55.9,
          "minutesFromStart": 49,
          "accessibleUFR": true
      },
      {
          "id": "n34-centre-bus",
          "name": "Centre Bus",
          "city": "Neuilly-sur-Marne",
          "mapX": 52.5,
          "mapY": 54.5,
          "minutesFromStart": 50,
          "accessibleUFR": true
      },
      {
          "id": "n34-helene-boucher",
          "name": "Hélène Boucher",
          "city": "Neuilly-sur-Marne",
          "mapX": 53.8,
          "mapY": 52.5,
          "minutesFromStart": 51,
          "accessibleUFR": true
      },
      {
          "id": "n34-villebois-mareuil",
          "name": "Villebois - Mareuil",
          "city": "Neuilly-sur-Marne",
          "mapX": 54.8,
          "mapY": 50.9,
          "minutesFromStart": 52,
          "accessibleUFR": true
      },
      {
          "id": "n34-foch-de-gaulle",
          "name": "Foch - De Gaulle",
          "city": "Neuilly-sur-Marne",
          "mapX": 55.6,
          "mapY": 49.4,
          "minutesFromStart": 53,
          "accessibleUFR": true
      },
      {
          "id": "n34-place-de-la-resistance",
          "name": "Place de la Résistance",
          "city": "Neuilly-sur-Marne",
          "mapX": 56.6,
          "mapY": 46.8,
          "minutesFromStart": 54,
          "accessibleUFR": true
      },
      {
          "id": "n34-rene-navier",
          "name": "René Navier",
          "city": "Noisy-le-Grand",
          "mapX": 58,
          "mapY": 61.3,
          "minutesFromStart": 55,
          "accessibleUFR": true
      },
      {
          "id": "n34-route-de-neuilly",
          "name": "Route de Neuilly",
          "city": "Noisy-le-Grand",
          "mapX": 59.2,
          "mapY": 67.9,
          "minutesFromStart": 56,
          "accessibleUFR": true
      },
      {
          "id": "n34-republique",
          "name": "République",
          "city": "Noisy-le-Grand",
          "mapX": 62.1,
          "mapY": 74.4,
          "minutesFromStart": 57,
          "accessibleUFR": true
      },
      {
          "id": "n34-gare-de-noisy-le-grand-mont-d-est-quai-2",
          "name": "Gare de Noisy-le-Grand - Mont d'Est - Quai 2",
          "city": "Noisy-le-Grand",
          "mapX": 63,
          "mapY": 83.9,
          "minutesFromStart": 57,
          "accessibleUFR": true
      },
      {
          "id": "n34-espace-michel-simon",
          "name": "Espace Michel Simon",
          "city": "Noisy-le-Grand",
          "mapX": 63,
          "mapY": 71.4,
          "minutesFromStart": 58,
          "accessibleUFR": true
      },
      {
          "id": "n34-carrefour-de-malnoue",
          "name": "Carrefour de Malnoue",
          "city": "Noisy-le-Grand",
          "mapX": 64.8,
          "mapY": 65.1,
          "minutesFromStart": 59,
          "accessibleUFR": true
      },
      {
          "id": "n34-pointe-de-gournay",
          "name": "Pointe de Gournay",
          "city": "Noisy-le-Grand",
          "mapX": 66.6,
          "mapY": 64.1,
          "minutesFromStart": 60,
          "accessibleUFR": true
      },
      {
          "id": "n34-jules-ferry",
          "name": "Jules Ferry",
          "city": "Le Perreux-sur-Marne",
          "mapX": 66.7,
          "mapY": 60.7,
          "minutesFromStart": 61,
          "accessibleUFR": true
      },
      {
          "id": "n34-les-prevoyants",
          "name": "Les Prévoyants",
          "city": "Noisy-le-Grand",
          "mapX": 69.3,
          "mapY": 55.5,
          "minutesFromStart": 62,
          "accessibleUFR": true
      },
      {
          "id": "n34-les-rosiers",
          "name": "Les Rosiers",
          "city": "Gournay-sur-Marne",
          "mapX": 70.1,
          "mapY": 49.1,
          "minutesFromStart": 63,
          "accessibleUFR": true
      },
      {
          "id": "n34-place-churchill",
          "name": "Place Churchill",
          "city": "Gournay-sur-Marne",
          "mapX": 71.4,
          "mapY": 43.4,
          "minutesFromStart": 64,
          "accessibleUFR": true
      },
      {
          "id": "n34-rond-point-des-pyramides",
          "name": "Rond-Point des Pyramides",
          "city": "Champs-sur-Marne",
          "mapX": 72.3,
          "mapY": 50,
          "minutesFromStart": 65,
          "accessibleUFR": true
      },
      {
          "id": "n34-cstb-matteotti",
          "name": "CSTB - Matteotti",
          "city": "Champs-sur-Marne",
          "mapX": 73.9,
          "mapY": 48.6,
          "minutesFromStart": 66,
          "accessibleUFR": true
      },
      {
          "id": "n34-les-iris",
          "name": "Les Iris",
          "city": "Champs-sur-Marne",
          "mapX": 75.1,
          "mapY": 50.4,
          "minutesFromStart": 67,
          "accessibleUFR": true
      },
      {
          "id": "n34-pointe-de-champs",
          "name": "Pointe de Champs",
          "city": "Champs-sur-Marne",
          "mapX": 76.2,
          "mapY": 52.2,
          "minutesFromStart": 68,
          "accessibleUFR": true
      },
      {
          "id": "n34-mairie",
          "name": "Mairie",
          "city": "Champs-sur-Marne",
          "mapX": 77.8,
          "mapY": 61.1,
          "minutesFromStart": 69,
          "accessibleUFR": true
      },
      {
          "id": "n34-maison-de-retraite",
          "name": "Maison de Retraite",
          "city": "Champs-sur-Marne",
          "mapX": 79.8,
          "mapY": 56.8,
          "minutesFromStart": 70,
          "accessibleUFR": true
      },
      {
          "id": "n34-les-quatre-paves",
          "name": "Les Quatre Pavés",
          "city": "Noisiel",
          "mapX": 83.7,
          "mapY": 59.7,
          "minutesFromStart": 71,
          "accessibleUFR": true
      },
      {
          "id": "n34-la-remise-aux-fraises",
          "name": "La Remise aux Fraises",
          "city": "Noisiel",
          "mapX": 85.9,
          "mapY": 61.3,
          "minutesFromStart": 72,
          "accessibleUFR": true
      },
      {
          "id": "n34-cite-scolaire",
          "name": "Cité Scolaire",
          "city": "Torcy",
          "mapX": 87.1,
          "mapY": 62.2,
          "minutesFromStart": 73,
          "accessibleUFR": true
      },
      {
          "id": "n34-la-mogotte",
          "name": "La Mogotte",
          "city": "Torcy",
          "mapX": 88.1,
          "mapY": 62.9,
          "minutesFromStart": 74,
          "accessibleUFR": true
      },
      {
          "id": "n34-bel-air",
          "name": "Bel Air",
          "city": "Torcy",
          "mapX": 89.2,
          "mapY": 63.8,
          "minutesFromStart": 74,
          "accessibleUFR": true
      },
      {
          "id": "n34-les-tilleuls",
          "name": "Les Tilleuls",
          "city": "Torcy",
          "mapX": 91.1,
          "mapY": 62.1,
          "minutesFromStart": 75,
          "accessibleUFR": true
      },
      {
          "id": "n34-la-mare-aux-marchais",
          "name": "La Mare aux Marchais",
          "city": "Torcy",
          "mapX": 94,
          "mapY": 61.1,
          "minutesFromStart": 76,
          "accessibleUFR": true
      },
      {
          "id": "n34-rue-des-epinettes",
          "name": "Rue des Épinettes",
          "city": "Torcy",
          "mapX": 93.8,
          "mapY": 65.5,
          "minutesFromStart": 77,
          "accessibleUFR": true
      },
      {
          "id": "n34-jacques-prevert",
          "name": "Jacques Prévert",
          "city": "Torcy",
          "mapX": 92.5,
          "mapY": 70.5,
          "minutesFromStart": 78,
          "accessibleUFR": true
      },
      {
          "id": "n34-rives-de-maubuee",
          "name": "Rives de Maubuée",
          "city": "Torcy",
          "mapX": 92.9,
          "mapY": 74.9,
          "minutesFromStart": 79,
          "accessibleUFR": true
      },
      {
          "id": "n34-salvador-allende",
          "name": "Salvador Allende",
          "city": "Torcy",
          "mapX": 93.5,
          "mapY": 79.7,
          "minutesFromStart": 80,
          "accessibleUFR": true
      },
      {
          "id": "n34-cites-unies",
          "name": "Cités Unies",
          "city": "Torcy",
          "mapX": 94,
          "mapY": 87.6,
          "minutesFromStart": 81,
          "accessibleUFR": true
      },
      {
          "id": "n34-gare-de-torcy",
          "name": "Gare de Torcy",
          "city": "Torcy",
          "mapX": 93.2,
          "mapY": 88,
          "minutesFromStart": 82,
          "accessibleUFR": true,
          "landmark": "Terminus · Gare de Torcy",
          "connections": [
              {
                  "type": "rer",
                  "code": "RER A",
                  "color": "#E3051C",
                  "textColor": "#FFFFFF"
              }
          ]
      }
  ],
  schedule: buildNightSchedule(),
};
export const LINE_TITUS_1: BusLine = {
  id: "idfm-titus-1",
  number: "Titus 1",
  name: "Rosny RER Bétremieux ↔ Montreuil - Hôpital",
  operator: "Origami / Mobicité",
  fareZone: "Zone 3",
  color: "#F04E3B",
  textColor: "#FFFFFF",
  directions: ["Montreuil - Hôpital","Gare de Rosny-sous-Bois Bétremieux"],
  stops: [
      {
          "id": "titus-1-gare-de-rosny-sous-bois-betremieux",
          "name": "Gare de Rosny-sous-Bois Bétremieux",
          "city": "Rosny-sous-Bois",
          "mapX": 67.4,
          "mapY": 49.4,
          "minutesFromStart": 0,
          "accessibleUFR": true,
          "landmark": "Terminus · Gare de Rosny-sous-Bois Bétremieux"
      },
      {
          "id": "titus-1-letessier",
          "name": "Letessier",
          "city": "Rosny-sous-Bois",
          "mapX": 81.6,
          "mapY": 39.6,
          "minutesFromStart": 1,
          "accessibleUFR": true
      },
      {
          "id": "titus-1-casanova",
          "name": "Casanova",
          "city": "Rosny-sous-Bois",
          "mapX": 87.8,
          "mapY": 42.2,
          "minutesFromStart": 3,
          "accessibleUFR": true
      },
      {
          "id": "titus-1-j-duclos",
          "name": "J. Duclos",
          "city": "Rosny-sous-Bois",
          "mapX": 91.6,
          "mapY": 51.2,
          "minutesFromStart": 4,
          "accessibleUFR": true
      },
      {
          "id": "titus-1-etang-a-l-eau",
          "name": "Etang à l'eau",
          "city": "Rosny-sous-Bois",
          "mapX": 94,
          "mapY": 53.1,
          "minutesFromStart": 6,
          "accessibleUFR": true
      },
      {
          "id": "titus-1-sainte-odile",
          "name": "Sainte Odile",
          "city": "Rosny-sous-Bois",
          "mapX": 90.2,
          "mapY": 62.7,
          "minutesFromStart": 7,
          "accessibleUFR": true
      },
      {
          "id": "titus-1-missak-manouchian",
          "name": "Missak Manouchian",
          "city": "Rosny-sous-Bois",
          "mapX": 87.9,
          "mapY": 78.5,
          "minutesFromStart": 8,
          "accessibleUFR": true
      },
      {
          "id": "titus-1-les-10-000-rosiers-charles-de-gaulle",
          "name": "Les 10 000 Rosiers / Charles de Gaulle",
          "city": "Rosny-sous-Bois",
          "mapX": 79.4,
          "mapY": 86.6,
          "minutesFromStart": 10,
          "accessibleUFR": true
      },
      {
          "id": "titus-1-faidherbe",
          "name": "Faidherbe",
          "city": "Rosny-sous-Bois",
          "mapX": 74.3,
          "mapY": 88,
          "minutesFromStart": 11,
          "accessibleUFR": true
      },
      {
          "id": "titus-1-pascal",
          "name": "Pascal",
          "city": "Rosny-sous-Bois",
          "mapX": 71.7,
          "mapY": 77.6,
          "minutesFromStart": 13,
          "accessibleUFR": true
      },
      {
          "id": "titus-1-marche-des-boutours",
          "name": "Marché des Boutours",
          "city": "Rosny-sous-Bois",
          "mapX": 67.8,
          "mapY": 61.7,
          "minutesFromStart": 14,
          "accessibleUFR": true
      },
      {
          "id": "titus-1-mairie-rosny-sous-bois-rer",
          "name": "Mairie - Rosny-sous-Bois RER",
          "city": "Rosny-sous-Bois",
          "mapX": 68.6,
          "mapY": 52.2,
          "minutesFromStart": 15,
          "accessibleUFR": true
      },
      {
          "id": "titus-1-piscine",
          "name": "Piscine",
          "city": "Rosny-sous-Bois",
          "mapX": 61.1,
          "mapY": 49.4,
          "minutesFromStart": 17,
          "accessibleUFR": true
      },
      {
          "id": "titus-1-eglise-de-rosny-sous-bois",
          "name": "Église de Rosny-sous-Bois",
          "city": "Rosny-sous-Bois",
          "mapX": 62.7,
          "mapY": 40.9,
          "minutesFromStart": 18,
          "accessibleUFR": true
      },
      {
          "id": "titus-1-z-a-nanteuil",
          "name": "Z.A. Nanteuil",
          "city": "Rosny-sous-Bois",
          "mapX": 48.7,
          "mapY": 28.4,
          "minutesFromStart": 20,
          "accessibleUFR": true
      },
      {
          "id": "titus-1-francoise-dolto",
          "name": "Françoise Dolto",
          "city": "Rosny-sous-Bois",
          "mapX": 43,
          "mapY": 21.7,
          "minutesFromStart": 21,
          "accessibleUFR": true
      },
      {
          "id": "titus-1-saussaie-beauclair-domus",
          "name": "Saussaie Beauclair - Domus",
          "city": "Rosny-sous-Bois",
          "mapX": 45,
          "mapY": 14,
          "minutesFromStart": 22,
          "accessibleUFR": true
      },
      {
          "id": "titus-1-chemin-des-soudoux",
          "name": "Chemin des Soudoux",
          "city": "Rosny-sous-Bois",
          "mapX": 36.5,
          "mapY": 16.5,
          "minutesFromStart": 24,
          "accessibleUFR": true
      },
      {
          "id": "titus-1-ruelle-boissiere",
          "name": "Ruelle Boissière",
          "city": "Noisy-le-Sec",
          "mapX": 28.4,
          "mapY": 17,
          "minutesFromStart": 25,
          "accessibleUFR": true
      },
      {
          "id": "titus-1-la-boissiere",
          "name": "La Boissière",
          "city": "Montreuil",
          "mapX": 14.8,
          "mapY": 22.2,
          "minutesFromStart": 27,
          "accessibleUFR": true
      },
      {
          "id": "titus-1-montreuil-hopital-hopital-andre-gregoire",
          "name": "Montreuil - Hôpital / Hôpital André Grégoire",
          "city": "Montreuil",
          "mapX": 10,
          "mapY": 24.4,
          "minutesFromStart": 28,
          "accessibleUFR": true,
          "landmark": "Terminus · Montreuil - Hôpital / Hôpital André Grégoire"
      }
  ],
  schedule: buildStandardSchedule('06:15', '21:15', '06:30', '21:15', 18, 22, 24, 30, 30, 35),
};

export const MONTREUIL_LINES: BusLine[] = [
  LINE_102,
  LINE_115,
  LINE_116,
  LINE_121,
  LINE_129,
  LINE_202,
  LINE_215,
  LINE_301,
  LINE_318,
  LINE_TITUS_1,
  LINE_N16,
  LINE_N34,
];
