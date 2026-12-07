import React, { useState } from 'react';
import { Plus, Sparkles, X } from 'lucide-react';
import { BusLine, LanguageMode } from '../types/transit';
import { SUGGESTED_RATP_TEMPLATES } from '../data/line322';
import { formatNum, TRANSLATIONS } from '../i18n/translations';
import { BiText } from './BiText';

interface AddLineModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddLine: (line: BusLine) => void;
  existingNumbers: string[];
  lang: LanguageMode;
}

const COLOR_PRESETS = [
  { hex: '#62B5CE', text: '#0B2530', name: 'Bleu 322' },
  { hex: '#0064B0', text: '#FFFFFF', name: 'Bleu RATP' },
  { hex: '#D52B1E', text: '#FFFFFF', name: 'Rouge' },
  { hex: '#00A88F', text: '#FFFFFF', name: 'Jade' },
  { hex: '#E17000', text: '#FFFFFF', name: 'Orange' },
  { hex: '#827A00', text: '#FFFFFF', name: 'Olive' },
  { hex: '#704B1C', text: '#FFFFFF', name: 'Marron' },
];

export const AddLineModal: React.FC<AddLineModalProps> = ({
  isOpen,
  onClose,
  onAddLine,
  existingNumbers,
  lang,
}) => {
  const [number, setNumber] = useState('301');
  const [operator, setOperator] = useState('RATP');
  const [dirA, setDirA] = useState('Val de Fontenay RER');
  const [dirB, setDirB] = useState('Bobigny – Pablo Picasso');
  const [city, setCity] = useState('Bobigny / Rosny');
  const [stopsRaw, setStopsRaw] = useState(
    'Bobigny – Pablo Picasso\nArchives Départementales\nPont de Bondy\nRosny-Bois-Perrier\nVal de Fontenay RER'
  );
  const [colorIdx, setColorIdx] = useState(1);
  const [firstDep, setFirstDep] = useState('05:30');
  const [lastDep, setLastDep] = useState('00:45');
  const [peakMin, setPeakMin] = useState(10);
  const [offPeakMin, setOffPeakMin] = useState(18);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleUseTemplate = (tpl: (typeof SUGGESTED_RATP_TEMPLATES)[number]) => {
    const newLine: BusLine = {
      ...tpl,
      id: `custom-${tpl.number}-${Date.now()}`,
      isCustom: true,
    };
    onAddLine(newLine);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanNum = number.trim();
    if (!cleanNum || !dirA.trim() || !dirB.trim()) {
      setErrorMsg('Veuillez renseigner le numéro de ligne et les deux terminus.');
      return;
    }

    const parsedStopNames = stopsRaw
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    if (parsedStopNames.length < 2) {
      setErrorMsg('Ajoutez au moins 2 arrêts (un par ligne ou séparés par une virgule).');
      return;
    }

    const chosenColor = COLOR_PRESETS[colorIdx] || COLOR_PRESETS[0];
    const totalStops = parsedStopNames.length;
    const stops = parsedStopNames.map((name, idx) => {
      const ratio = totalStops === 1 ? 0 : idx / (totalStops - 1);
      // Diagonal smooth corridor on the map canvas
      const wave = Math.sin(ratio * Math.PI) * 6;
      return {
        id: `custom-${cleanNum}-${idx}-${Date.now()}`,
        name,
        city: city.trim() || 'Île-de-France',
        mapX: Number((14 + ratio * 74 - wave * 0.4).toFixed(1)),
        mapY: Number((86 - ratio * 74 + wave * 0.3).toFixed(1)),
        minutesFromStart: idx * 3,
        accessibleUFR: true,
      };
    });

    const newLine: BusLine = {
      id: `custom-${cleanNum}-${Date.now()}`,
      number: cleanNum,
      name: `${dirB.trim()} ↔ ${dirA.trim()}`,
      operator: operator.trim() || 'RATP',
      fareZone: 'Zone 3',
      color: chosenColor.hex,
      textColor: chosenColor.text,
      directions: [dirA.trim(), dirB.trim()],
      stops,
      customFrequency: {
        firstDeparture: firstDep,
        lastDeparture: lastDep,
        peakMinutes: Math.max(2, peakMin),
        offPeakMinutes: Math.max(4, offPeakMin),
        weekendMinutes: Math.max(5, offPeakMin + 4),
      },
      isCustom: true,
    };

    onAddLine(newLine);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 dark:bg-slate-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-line-title"
    >
      <div className="w-full sm:max-w-xl bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div>
            <h2 id="add-line-title" className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              <BiText text={TRANSLATIONS.addLineCta} lang={lang} inline />
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Ajoutez une ligne personnalisée ou importez une correspondance RATP voisine
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="w-10 h-10 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto transit-scroll space-y-5">
          {/* Quick templates */}
          <div>
            <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#00A859]" />
              <span>Ajout rapide (correspondances du secteur 322)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SUGGESTED_RATP_TEMPLATES.map((tpl) => {
                const alreadyAdded = existingNumbers.includes(tpl.number);
                return (
                  <button
                    key={tpl.number}
                    type="button"
                    disabled={alreadyAdded}
                    onClick={() => handleUseTemplate(tpl)}
                    className={`p-3 rounded-xl border text-left transition-colors flex items-center gap-3 ${
                      alreadyAdded
                        ? 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 opacity-55 cursor-not-allowed'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-slate-900 dark:hover:border-emerald-500'
                    }`}
                  >
                    <span
                      className="px-2.5 py-1 rounded-lg font-display font-bold text-sm shrink-0"
                      style={{ backgroundColor: tpl.color, color: tpl.textColor }}
                    >
                      {formatNum(tpl.number, lang)}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                        {tpl.name}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {alreadyAdded
                          ? 'Déjà ajoutée'
                          : `${formatNum(tpl.stops.length, lang)} arrêts · Cliquer pour ajouter`}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 text-xs font-medium text-red-700 dark:text-red-300">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    N° de ligne
                  </label>
                  <input
                    type="text"
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                    placeholder="ex: 301"
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Réseau
                  </label>
                  <input
                    type="text"
                    value={operator}
                    onChange={(e) => setOperator(e.target.value)}
                    placeholder="RATP"
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Commune / Secteur
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Bobigny / Montreuil"
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm"
                  />
                </div>
              </div>

              {/* Color swatches */}
              <div>
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Couleur officielle de la ligne
                </div>
                <div className="flex flex-wrap gap-2">
                  {COLOR_PRESETS.map((c, idx) => (
                    <button
                      key={c.hex}
                      type="button"
                      onClick={() => setColorIdx(idx)}
                      className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-bold transition-transform ${
                        colorIdx === idx
                          ? 'ring-2 ring-slate-900 dark:ring-white ring-offset-1 dark:ring-offset-slate-900 scale-105'
                          : 'opacity-85 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: c.hex, color: c.text }}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Direction Aller (Terminus B)
                  </label>
                  <input
                    type="text"
                    value={dirA}
                    onChange={(e) => setDirA(e.target.value)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Direction Retour (Terminus A)
                  </label>
                  <input
                    type="text"
                    value={dirB}
                    onChange={(e) => setDirB(e.target.value)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Liste des arrêts (un arrêt par ligne ou séparés par des virgules)
                </label>
                <textarea
                  rows={4}
                  value={stopsRaw}
                  onChange={(e) => setStopsRaw(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#00A859]"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    1er départ
                  </label>
                  <input
                    type="time"
                    value={firstDep}
                    onChange={(e) => setFirstDep(e.target.value)}
                    className="w-full min-h-[40px] px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Dernier départ
                  </label>
                  <input
                    type="time"
                    value={lastDep}
                    onChange={(e) => setLastDep(e.target.value)}
                    className="w-full min-h-[40px] px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Pointe (min)
                  </label>
                  <input
                    type="number"
                    min={2}
                    max={60}
                    value={peakMin}
                    onChange={(e) => setPeakMin(Number(e.target.value))}
                    className="w-full min-h-[40px] px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Creuses (min)
                  </label>
                  <input
                    type="number"
                    min={4}
                    max={90}
                    value={offPeakMin}
                    onChange={(e) => setOffPeakMin(Number(e.target.value))}
                    className="w-full min-h-[40px] px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-xs font-mono"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <BiText text={TRANSLATIONS.cancel} lang={lang} inline />
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-[#00A859] hover:bg-[#00924D] text-white text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <BiText text={TRANSLATIONS.save} lang={lang} inline />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
