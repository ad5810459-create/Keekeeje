import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { MONTREUIL_STATIC_LINE_REFS, type StopRefMapping } from './serverStopRefs.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const PRIM_STOP_MONITORING_URL =
  'https://prim.iledefrance-mobilites.fr/marketplace/stop-monitoring';
const IDFM_OPEN_DATA_BASE =
  'https://data.iledefrance-mobilites.fr/api/explore/v2.1/catalog/datasets';

/**
 * Verified official IDFM stop references for RATP Bus 322 (Line IDFM:C01286)
 * sourced from data.iledefrance-mobilites.fr (arrets-lignes & arrets).
 */
const LINE_322_IDFM_CODE = 'C01286';
const LINE_322_STOP_REFS: Record<string, StopRefMapping> = {
  '322-mairie-montreuil': {
    zdaId: '470531',
    arrIds: ['26377', '26378'],
    name: 'Mairie de Montreuil',
  },
  '322-place-mitterrand': {
    zdaId: '50318',
    arrIds: ['480041', '35878'],
    name: 'Place François Mitterrand',
  },
  '322-victor-beausse': {
    zdaId: '51624',
    arrIds: ['25216', '25217'],
    name: 'Victor Beausse',
  },
  '322-berlioz': {
    zdaId: '51625',
    arrIds: ['26531', '26532'],
    name: 'Berlioz',
  },
  '322-alexandre-dumas': {
    zdaId: '51626',
    arrIds: ['495793'],
    name: 'Alexandre Dumas',
  },
  '322-benfleet': {
    zdaId: '495796',
    arrIds: ['495794'],
    name: 'Benfleet',
  },
  '322-trois-communes': {
    zdaId: '50425',
    arrIds: ['27408'],
    name: 'Trois Communes',
  },
  '322-fort-de-noisy': {
    zdaId: '58074',
    arrIds: ['27407'],
    name: 'Fort de Noisy',
  },
  '322-romainville-carnot': {
    zdaId: '46504',
    arrIds: ['479952', '426155'],
    name: 'Romainville - Carnot',
  },
  '322-rue-du-parc': {
    zdaId: '50242',
    arrIds: ['27547'],
    name: 'Rue du Parc',
  },
  '322-jura': {
    zdaId: '57076',
    arrIds: ['26525', '26526'],
    name: 'Jura',
  },
  '322-vaillant-couturier': {
    zdaId: '58233',
    arrIds: ['25959', '22667'],
    name: 'Rue du Parc - Vaillant-Couturier',
  },
  '322-avenue-bobigny': {
    zdaId: '51065',
    arrIds: ['26510', '26511'],
    name: 'Avenue de Bobigny',
  },
  '322-la-folie': {
    zdaId: '46509',
    arrIds: ['7952', '26467'],
    name: 'La Folie',
  },
  '322-jean-jaures': {
    zdaId: '51628',
    arrIds: ['26523', '26524'],
    name: 'Jean Jaurès',
  },
  '322-karl-marx': {
    zdaId: '59155',
    arrIds: ['41625'],
    name: 'Karl Marx',
  },
  '322-archives': {
    zdaId: '56393',
    arrIds: ['36502'],
    name: 'Archives Départementales',
  },
  '322-centre-commercial': {
    zdaId: '59125',
    arrIds: ['41626'],
    name: 'Centre Commercial',
  },
  '322-bobigny-picasso': {
    zdaId: '463865',
    arrIds: ['22666', '26442'],
    name: 'Bobigny - Pablo Picasso',
  },
};

/**
 * Verified official IDFM stop references for Bus 105 (Line IDFM:C01134)
 * sourced from data.iledefrance-mobilites.fr (arrets-lignes & arrets).
 */
const LINE_105_IDFM_CODE = 'C01134';
const LINE_105_STOP_REFS: Record<string, StopRefMapping> = {
  '105-porte-des-lilas': { zdaId: '473695', arrIds: ['7773', '21609'], name: 'Porte des Lilas' },
  '105-les-bruyeres': { zdaId: '46508', arrIds: ['36896', '27397'], name: 'Les Bruyères' },
  '105-mairie-des-lilas': { zdaId: '473624', arrIds: ['491527', '35871'], name: 'Mairie des Lilas' },
  '105-marechal-juin': { zdaId: '491563', arrIds: ['491525', '491524'], name: 'Maréchal Juin' },
  '105-serge-gainsbourg': { zdaId: '491523', arrIds: ['491522', '492447'], name: 'Serge Gainsbourg' },
  '105-liberte': { zdaId: '492443', arrIds: ['492444', '492442'], name: 'Liberté' },
  '105-resistance': { zdaId: '491521', arrIds: ['491520', '492448'], name: 'Romainville - Résistance' },
  '105-gabriel-husson': { zdaId: '51102', arrIds: ['25215', '37059'], name: 'Gabriel Husson' },
  '105-romainville-carnot': { zdaId: '46504', arrIds: ['479952', '462661'], name: 'Romainville - Carnot' },
  '105-fort-de-noisy': { zdaId: '58074', arrIds: ['27407', '35880'], name: 'Fort de Noisy' },
  '105-freres-lumiere': { zdaId: '57281', arrIds: ['25207', '18797'], name: 'Frères Lumière' },
  '105-salengro-auffret': { zdaId: '44802', arrIds: ['25958', '37505'], name: 'Salengro - Auffret' },
  '105-square-stephenson': { zdaId: '50534', arrIds: ['25951', '25950'], name: 'Square Stephenson' },
  '105-brement': { zdaId: '42391', arrIds: ['25952', '37637'], name: 'Brément' },
  '105-les-carrouges': { zdaId: '50523', arrIds: ['27658', '26446'], name: 'Les Carrouges' },
  '105-11-novembre': { zdaId: '50522', arrIds: ['2241', '27657'], name: '11 novembre 1918' },
  '105-noisy-le-sec-rer': { zdaId: '473891', arrIds: ['26157', '27545'], name: 'Noisy-le-Sec RER' },
  '105-denis-papin': { zdaId: '58094', arrIds: ['21613', '26382'], name: 'Denis Papin' },
  '105-petit-noisy': { zdaId: '462884', arrIds: ['22417', '26383'], name: 'Petit Noisy' },
  '105-nouvelle-piscine': { zdaId: '58095', arrIds: ['21614', '425850'], name: 'Nouvelle Piscine' },
  '105-pont-de-bondy': { zdaId: '47337', arrIds: ['493350'], name: 'Pont de Bondy - Avenue de Rosny' },
  '105-avenue-de-rosny': { zdaId: '47338', arrIds: ['37488', '7777'], name: 'Avenue de Rosny' },
  '105-lycee-vionnet': { zdaId: '43878', arrIds: ['27543', '37400'], name: 'Lycée Vionnet - Renoir' },
  '105-eglise-bondy': { zdaId: '42942', arrIds: ['27542', '12838'], name: 'Église' },
  '105-cimetiere-hdv': { zdaId: '46512', arrIds: ['24611', '22413'], name: 'Cimetière - Hôtel de Ville' },
  '105-pierre-brossolette': { zdaId: '58096', arrIds: ['21610', '24614'], name: 'Pierre Brossolette' },
  '105-professeur-vaillant': { zdaId: '50248', arrIds: ['24613', '21611'], name: 'Professeur Vaillant' },
  '105-marcel-sembat': { zdaId: '58097', arrIds: ['488272', '21612'], name: 'Marcel Sembat' },
  '105-albert-thomas': { zdaId: '58098', arrIds: ['24616', '24615'], name: 'Albert Thomas' },
  '105-brackley': { zdaId: '58100', arrIds: ['21616'], name: 'Brackley' },
  '105-mairie-pavillons': { zdaId: '43773', arrIds: ['21188', '21617'], name: 'Mairie des Pavillons-sous-Bois' },
};

const LINE_76_IDFM_CODE = 'C01111';
const LINE_76_STOP_REFS: Record<string, StopRefMapping> = {
  '76-chatelet': { zdaId: '463834', arrIds: ['426200'], name: 'Châtelet' },
  '76-hotel-de-ville': { zdaId: '477678', arrIds: ['36947', '422525'], name: 'Hôtel de Ville' },
  '76-academie-du-climat': { zdaId: '44783', arrIds: ['36948'], name: 'Académie du Climat' },
  '76-saint-paul': { zdaId: '473742', arrIds: ['26175', '424219'], name: 'Saint-Paul' },
  '76-birague': { zdaId: '45688', arrIds: ['8431', '26173'], name: 'Birague' },
  '76-bastille-saint-antoine': { zdaId: '58574', arrIds: ['22636', '26174'], name: 'Bastille - Rue Saint-Antoine' },
  '76-bastille-faubourg': { zdaId: '42289', arrIds: ['29792', '36553'], name: 'Bastille - Faubourg Saint-Antoine' },
  '76-boule-blanche': { zdaId: '43513', arrIds: ['24976', '24982'], name: 'La Boule Blanche' },
  '76-ledru-rollin': { zdaId: '425988', arrIds: ['26317', '22495'], name: 'Ledru Rollin - Faubourg Saint-Antoine' },
  '76-charonne-keller': { zdaId: '42562', arrIds: ['26315', '37549'], name: 'Charonne - Keller' },
  '76-faidherbe': { zdaId: '45198', arrIds: ['26323', '26319'], name: 'Faidherbe' },
  '76-charonne-voltaire': { zdaId: '463873', arrIds: ['26326', '26318'], name: 'Charonne - Voltaire' },
  '76-charonne-philippe-auguste': { zdaId: '45195', arrIds: ['41705', '26316'], name: 'Charonne - Philippe Auguste' },
  '76-charonne-bagnolet': { zdaId: '42561', arrIds: ['26321', '26325'], name: 'Charonne - Bagnolet' },
  '76-la-reunion': { zdaId: '45647', arrIds: ['26320', '26327'], name: 'La Réunion' },
  '76-pyrenees-bagnolet': { zdaId: '45644', arrIds: ['26324', '26322'], name: 'Pyrénées - Bagnolet' },
  '76-pelleport-bagnolet': { zdaId: '45642', arrIds: ['22672', '22673'], name: 'Pelleport - Bagnolet' },
  '76-porte-de-bagnolet': { zdaId: '473454', arrIds: ['471489', '24859'], name: 'Porte de Bagnolet' },
  '76-general-de-gaulle': { zdaId: '50198', arrIds: ['26329', '37555'], name: 'Général de Gaulle' },
  '76-gallieni': { zdaId: '470163', arrIds: ['39492', '493407'], name: 'Gallieni' },
  '76-centre-de-sante': { zdaId: '47255', arrIds: ['37552'], name: 'Centre de santé' },
  '76-la-poste': { zdaId: '47254', arrIds: ['7766'], name: 'La Poste' },
  '76-mairie-bagnolet': { zdaId: '50385', arrIds: ['26328', '36950'], name: 'Mairie' },
  '76-marie-anne-colombier': { zdaId: '50388', arrIds: ['7828'], name: 'Marie-Anne Colombier' },
  '76-eglise-de-bagnolet': { zdaId: '50386', arrIds: ['26334', '26333'], name: 'Église de Bagnolet' },
  '76-pierre-curie': { zdaId: '50387', arrIds: ['26335', '480633'], name: 'Pierre Curie' },
  '76-stalingrad': { zdaId: '50316', arrIds: ['7804', '7803'], name: 'Stalingrad' },
  '76-girardot': { zdaId: '412375', arrIds: ['26339', '26340'], name: 'Girardot' },
  '76-vert-bois': { zdaId: '57047', arrIds: ['26155', '2240'], name: 'Vert Bois' },
  '76-oseraies': { zdaId: '57046', arrIds: ['26170', '41775'], name: 'Oseraies' },
  '76-mirabeau': { zdaId: '58606', arrIds: ['26171', '26154'], name: 'Mirabeau' },
  '76-trois-communes': { zdaId: '50425', arrIds: ['491542'], name: 'Trois Communes' },
  '76-montreuil-hopital': { zdaId: '50427', arrIds: ['491541', '491737'], name: 'Montreuil - Hôpital' },
};

const LINE_122_IDFM_CODE = 'C01151';
const LINE_122_STOP_REFS: Record<string, StopRefMapping> = {
  '122-gallieni': { zdaId: '470163', arrIds: ['493357', '37551'], name: 'Gallieni' },
  '122-centre-de-sante': { zdaId: '47255', arrIds: ['37552'], name: 'Centre de santé' },
  '122-la-poste': { zdaId: '47254', arrIds: ['7766'], name: 'La Poste' },
  '122-mairie-bagnolet': { zdaId: '50385', arrIds: ['36950', '26328'], name: 'Mairie' },
  '122-marie-anne-colombier': { zdaId: '50388', arrIds: ['7828'], name: 'Marie-Anne Colombier' },
  '122-eglise-de-bagnolet': { zdaId: '50386', arrIds: ['26333', '26334'], name: 'Église de Bagnolet' },
  '122-pierre-curie': { zdaId: '50387', arrIds: ['26336', '26335'], name: 'Pierre Curie' },
  '122-charles-delescluze': { zdaId: '57262', arrIds: ['28746', '28745'], name: 'Charles Delescluze' },
  '122-la-noue': { zdaId: '57263', arrIds: ['27052', '27053'], name: 'La Noue' },
  '122-delpeche': { zdaId: '53181', arrIds: ['25132', '25145'], name: 'Delpêche' },
  '122-clos-francais': { zdaId: '57264', arrIds: ['25146', '25141'], name: 'Clos Français' },
  '122-rabelais': { zdaId: '57265', arrIds: ['25138', '25144'], name: 'Rabelais' },
  '122-croix-de-chavaux': { zdaId: '463888', arrIds: ['25134', '18791'], name: 'Croix de Chavaux - Métro' },
  '122-victor-hugo': { zdaId: '50200', arrIds: ['427110'], name: 'Victor Hugo' },
  '122-mairie-de-montreuil': { zdaId: '470531', arrIds: ['36136'], name: 'Mairie de Montreuil' },
  '122-centre-administratif': { zdaId: '57266', arrIds: ['421201'], name: 'Centre Administratif' },
  '122-eugene-varlin': { zdaId: '57267', arrIds: ['25136', '25137'], name: 'Eugène Varlin' },
  '122-college-jean-moulin': { zdaId: '57268', arrIds: ['25142', '25139'], name: 'Collège Jean Moulin' },
  '122-nouveau-cimetiere': { zdaId: '57269', arrIds: ['25135', '25147'], name: 'Nouveau Cimetière de Montreuil' },
  '122-saint-just': { zdaId: '58370', arrIds: ['25133', '25140'], name: 'Saint-Just' },
  '122-lenain-de-tillemont': { zdaId: '53182', arrIds: ['26900', '26901'], name: 'Lenain de Tillemont' },
  '122-nouvelle-france': { zdaId: '50381', arrIds: ['25148', '25143'], name: 'Nouvelle France' },
  '122-les-ruffins': { zdaId: '57270', arrIds: ['491595', '18793'], name: 'Les Ruffins' },
  '122-parc-de-montreau': { zdaId: '57271', arrIds: ['18794', '29464'], name: 'Parc de Montreau' },
  '122-louise-michel': { zdaId: '57272', arrIds: ['26414'], name: 'Louise Michel' },
  '122-babeuf': { zdaId: '50389', arrIds: ['36982', '36983'], name: 'Babeuf' },
  '122-charles-delavacquerie': { zdaId: '50390', arrIds: ['7830', '413069'], name: 'Charles Delavacquerie' },
  '122-le-morillon': { zdaId: '50391', arrIds: ['40377', '26415'], name: 'Le Morillon' },
  '122-jules-guesde': { zdaId: '50351', arrIds: ['36985', '36984'], name: 'Jules Guesde' },
  '122-cimetiere-de-vincennes': { zdaId: '46543', arrIds: ['26416', '7807'], name: 'Cimetière de Vincennes' },
  '122-la-fontaine': { zdaId: '50350', arrIds: ['37603'], name: 'La Fontaine' },
  '122-jean-mace': { zdaId: '491759', arrIds: ['12391', '491579'], name: 'Jean Macé' },
  '122-charles-garcia': { zdaId: '42555', arrIds: ['14689'], name: 'Charles Garcia' },
  '122-general-de-gaulle': { zdaId: '43272', arrIds: ['14690'], name: 'Général de Gaulle' },
  '122-val-de-fontenay-rer': { zdaId: '473595', arrIds: ['22662'], name: 'Val de Fontenay RER' },
};

const LINE_124_IDFM_CODE = 'C01153';
const LINE_124_STOP_REFS: Record<string, StopRefMapping> = {
  '124-chateau-de-vincennes': { zdaId: '463833', arrIds: ['21174', '22584'], name: 'Château de Vincennes' },
  '124-avenue-du-chateau': { zdaId: '45247', arrIds: ['492809'], name: 'Avenue du Château' },
  '124-vincennes-rer': { zdaId: '473859', arrIds: ['29460', '21695'], name: 'Vincennes RER' },
  '124-mairie-de-vincennes': { zdaId: '53179', arrIds: ['27394', '27391'], name: 'Mairie de Vincennes' },
  '124-diderot-silvestri': { zdaId: '50397', arrIds: ['12393', '18796'], name: 'Diderot - Silvestri' },
  '124-desgranges-solidarite': { zdaId: '57273', arrIds: ['18795', '37771'], name: 'Desgranges - Solidarité' },
  '124-les-parapluies': { zdaId: '47249', arrIds: ['26419', '26423'], name: 'Les Parapluies' },
  '124-hector-malot': { zdaId: '50398', arrIds: ['37501', '37500'], name: 'Hector Malot' },
  '124-les-rigollots': { zdaId: '50352', arrIds: ['37085', '27386'], name: 'Les Rigollots' },
  '124-pierre-dulac': { zdaId: '57274', arrIds: ['26422', '26421'], name: 'Pierre Dulac' },
  '124-emile-roux': { zdaId: '57276', arrIds: ['26424'], name: 'Emile Roux' },
  '124-fontenay-sous-bois-rer': { zdaId: '473831', arrIds: ['28747', '28748'], name: 'Fontenay-sous-Bois RER' },
  '124-rue-de-joinville': { zdaId: '57277', arrIds: ['26428'], name: 'Rue de Joinville' },
  '124-ancienne-mairie': { zdaId: '47237', arrIds: ['18785'], name: 'Ancienne Mairie' },
  '124-le-parc': { zdaId: '50399', arrIds: ['27396', '18786'], name: 'Le Parc' },
  '124-hotel-de-ville': { zdaId: '58340', arrIds: ['37086'], name: 'Hôtel de Ville' },
  '124-montesquieu': { zdaId: '57278', arrIds: ['26417', '26420'], name: 'Montesquieu' },
  '124-hoche': { zdaId: '57279', arrIds: ['26425', '26426'], name: 'Hoche' },
  '124-le-bois-cadet': { zdaId: '50323', arrIds: ['37765', '37766'], name: 'Le Bois Cadet' },
  '124-place-general-de-gaulle': { zdaId: '43272', arrIds: ['37768', '37767'], name: 'Place du Général de Gaulle' },
  '124-val-de-fontenay-rer': { zdaId: '473595', arrIds: ['19893', '21175'], name: 'Val de Fontenay RER' },
  '124-pablo-picasso': { zdaId: '44231', arrIds: ['26873', '27642'], name: 'Pablo Picasso' },
  '124-la-fontaine': { zdaId: '50350', arrIds: ['37603'], name: 'La Fontaine' },
  '124-cimetiere-de-vincennes': { zdaId: '46543', arrIds: ['7807', '26416'], name: 'Cimetière de Vincennes' },
  '124-jules-guesde': { zdaId: '50351', arrIds: ['36985', '36984'], name: 'Jules Guesde' },
  '124-diderot': { zdaId: '53186', arrIds: ['26897', '26898'], name: 'Diderot' },
  '124-mederic': { zdaId: '53187', arrIds: ['12394', '26896'], name: 'Médéric' },
  '124-rosny-sous-bois-rer': { zdaId: '473466', arrIds: ['21171', '26899'], name: 'Rosny-sous-Bois RER' },
  '124-copernic': { zdaId: '50322', arrIds: ['26447'], name: 'Copernic' },
  '124-eglise-de-rosny': { zdaId: '46540', arrIds: ['7805'], name: 'Église de Rosny-sous-Bois' },
  '124-gardebled': { zdaId: '421766', arrIds: ['37426'], name: 'Gardebled' },
  '124-van-derheyden': { zdaId: '50199', arrIds: ['426992'], name: 'Van Derheyden' },
  '124-gabriel-peri-de-gaulle': { zdaId: '58335', arrIds: ['37596'], name: 'Gabriel Péri - De Gaulle' },
  '124-francoise-dolto': { zdaId: '416542', arrIds: ['492213'], name: 'Françoise Dolto' },
  '124-la-dhuys': { zdaId: '492115', arrIds: ['492114', '492116'], name: 'La Dhuys' },
  '124-etienne-dolet': { zdaId: '50202', arrIds: ['416553', '492214'], name: 'Étienne Dolet' },
  '124-montreuil-boissiere-acacia': { zdaId: '491589', arrIds: ['416546', '491538'], name: 'Montreuil-Boissière-Acacia' },
};

const LINE_127_IDFM_CODE = 'C01156';
const LINE_127_STOP_REFS: Record<string, StopRefMapping> = {
  '127-croix-de-chavaux': { zdaId: '463888', arrIds: ['493004', '493005'], name: 'Croix de Chavaux - Métro' },
  '127-wilson-gabriel-peri': { zdaId: '58341', arrIds: ['24047', '24031'], name: 'Wilson - Gabriel Péri' },
  '127-jeanne-darc': { zdaId: '50409', arrIds: ['24048', '26574'], name: "Jeanne d'Arc" },
  '127-les-parapluies': { zdaId: '47249', arrIds: ['26575', '37773'], name: 'Les Parapluies' },
  '127-les-beaumonts': { zdaId: '50410', arrIds: ['26576', '24057'], name: 'Les Beaumonts' },
  '127-danton': { zdaId: '47233', arrIds: ['26577', '24055'], name: 'Danton' },
  '127-vedrines': { zdaId: '47234', arrIds: ['24056', '26573'], name: 'Védrines' },
  '127-ernest-renan': { zdaId: '50411', arrIds: ['497687', '492215'], name: 'Ernest Renan' },
  '127-grands-pechers': { zdaId: '50412', arrIds: ['27229', '7843'], name: 'Grands Pêchers' },
  '127-vallee-de-la-seine': { zdaId: '57242', arrIds: ['24051'], name: 'Vallée de la Seine' },
  '127-la-paix': { zdaId: '50413', arrIds: ['28878', '24050'], name: 'La Paix' },
  '127-juliette-dodu': { zdaId: '50414', arrIds: ['24053', '28877'], name: 'Juliette Dodu' },
  '127-cimetiere-de-vincennes': { zdaId: '46543', arrIds: ['24052', '7807'], name: 'Cimetière de Vincennes' },
  '127-jean-jaures': { zdaId: '50415', arrIds: ['28881'], name: 'Jean Jaurès' },
  '127-10000-rosiers': { zdaId: '46546', arrIds: ['28882'], name: 'Les 10 000 Rosiers' },
  '127-eugene-sue': { zdaId: '47227', arrIds: ['7844', '37775'], name: 'Eugène Sue' },
  '127-boureau-gueriniere': { zdaId: '47225', arrIds: ['26431', '28879'], name: 'Boureau - Guérinière' },
  '127-carnot': { zdaId: '50320', arrIds: ['26429'], name: 'Carnot' },
  '127-georges-clemenceau': { zdaId: '47224', arrIds: ['26430'], name: 'Georges Clémenceau' },
  '127-mairie-neuilly-plaisance': { zdaId: '58333', arrIds: ['27354'], name: 'Mairie' },
  '127-victor-hugo': { zdaId: '50417', arrIds: ['37774'], name: 'Victor Hugo' },
  '127-square-jean-mermoz': { zdaId: '50295', arrIds: ['482078', '37776', '27355'], name: 'Square Jean Mermoz' },
  '127-allee-marie': { zdaId: '50416', arrIds: ['27230', '27231'], name: 'Allée Marie' },
  '127-aristide-briand': { zdaId: '58342', arrIds: ['28880', '37778'], name: 'Aristide Briand - Louis Armand' },
  '127-villebois-mareuil': { zdaId: '45044', arrIds: ['24054', '37779'], name: 'Villebois - Mareuil' },
  '127-foch-de-gaulle': { zdaId: '44099', arrIds: ['25996', '37284'], name: 'Foch - De Gaulle' },
  '127-place-de-la-resistance': { zdaId: '50280', arrIds: ['36286', '37777'], name: 'Place de la Résistance' },
  '127-pasteur': { zdaId: '50281', arrIds: ['22576', '26392'], name: 'Pasteur' },
  '127-simone-bigot': { zdaId: '44830', arrIds: ['26432', '22596'], name: 'Simone Bigot' },
  '127-place-des-victoires': { zdaId: '44400', arrIds: ['492464', '26433', '22777'], name: 'Place des Victoires' },
  '127-dauphine': { zdaId: '43396', arrIds: ['492463', '492462'], name: 'Dauphiné' },
  '127-rue-des-pommiers': { zdaId: '50856', arrIds: ['36221', '36220'], name: 'Rue des Pommiers' },
  '127-cite-des-bouleaux': { zdaId: '50857', arrIds: ['8327', '37286', '8328'], name: 'Cité des Bouleaux' },
  '127-charles-de-gaulle-gagny': { zdaId: '46535', arrIds: ['417939'], name: 'Charles de Gaulle' },
};

export interface IdfmLiveVisit {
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

interface CacheEntry<T> {
  expiresAt: number;
  data: T;
}

const dynamicLineCache = new Map<
  string,
  CacheEntry<{ lineCode: string; stopsByNormalizedName: Map<string, StopRefMapping> }>
>();
const monitoringCache = new Map<string, CacheEntry<IdfmLiveVisit[]>>();
let primRateLimitedUntil = 0;

function normalizeLabel(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[–—-]/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function formatParisHHMM(isoString: string): { hhmm: string; epochMs: number } | null {
  const epochMs = Date.parse(isoString);
  if (Number.isNaN(epochMs)) return null;
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Paris',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(new Date(epochMs));
    const h = String(Number(parts.find((p) => p.type === 'hour')?.value || '0') % 24).padStart(
      2,
      '0'
    );
    const m = String(Number(parts.find((p) => p.type === 'minute')?.value || '0')).padStart(
      2,
      '0'
    );
    return { hhmm: `${h}:${m}`, epochMs };
  } catch {
    const d = new Date(epochMs);
    return {
      hhmm: `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(
        2,
        '0'
      )}`,
      epochMs,
    };
  }
}

function readSiriText(field: unknown): string {
  if (typeof field === 'string') return field;
  if (Array.isArray(field) && field.length > 0) {
    const first = field[0] as Record<string, unknown>;
    if (typeof first === 'string') return first;
    if (first && typeof first.value === 'string') return first.value;
  }
  if (field && typeof field === 'object' && 'value' in field) {
    const v = (field as { value?: unknown }).value;
    if (typeof v === 'string') return v;
  }
  return '';
}

async function resolveStopMapping(
  lineNumber: string,
  stopId: string,
  stopName: string
): Promise<{ lineCode: string; mapping: StopRefMapping | null }> {
  const staticLines: Array<{
    num: string;
    code: string;
    refs: Record<string, StopRefMapping>;
  }> = [
    { num: '322', code: LINE_322_IDFM_CODE, refs: LINE_322_STOP_REFS },
    { num: '105', code: LINE_105_IDFM_CODE, refs: LINE_105_STOP_REFS },
    { num: '76', code: LINE_76_IDFM_CODE, refs: LINE_76_STOP_REFS },
    { num: '122', code: LINE_122_IDFM_CODE, refs: LINE_122_STOP_REFS },
    { num: '124', code: LINE_124_IDFM_CODE, refs: LINE_124_STOP_REFS },
    { num: '127', code: LINE_127_IDFM_CODE, refs: LINE_127_STOP_REFS },
    ...MONTREUIL_STATIC_LINE_REFS,
  ];

  for (const entry of staticLines) {
    if (lineNumber === entry.num) {
      if (stopId && entry.refs[stopId]) {
        return { lineCode: entry.code, mapping: entry.refs[stopId] };
      }
      const targetNorm = normalizeLabel(stopName);
      for (const ref of Object.values(entry.refs)) {
        if (normalizeLabel(ref.name) === targetNorm) {
          return { lineCode: entry.code, mapping: ref };
        }
      }
    }
  }

  // Dynamic open-data lookup for any other RATP/IDFM bus line added by the user
  const safeLine = lineNumber.replace(/[^a-zA-Z0-9_-]/g, '');
  if (!safeLine) return { lineCode: '', mapping: null };

  const cachedLine = dynamicLineCache.get(safeLine);
  if (cachedLine && cachedLine.expiresAt > Date.now()) {
    const match = cachedLine.data.stopsByNormalizedName.get(normalizeLabel(stopName)) || null;
    return { lineCode: cachedLine.data.lineCode, mapping: match };
  }

  try {
    const url = new URL(`${IDFM_OPEN_DATA_BASE}/arrets-lignes/records`);
    url.searchParams.set('where', `shortname="${safeLine}"`);
    url.searchParams.set('limit', '100');

    const res = await fetch(url.toString(), {
      headers: { accept: 'application/json' },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return { lineCode: '', mapping: null };
    const json = (await res.json()) as {
      results?: Array<{ id?: string; stop_id?: string; stop_name?: string }>;
    };
    const results = json.results || [];
    if (results.length === 0) return { lineCode: '', mapping: null };

    const lineCode = (results[0].id || '').replace(/^IDFM:/i, '');
    const map = new Map<string, StopRefMapping>();
    for (const row of results) {
      const arrId = (row.stop_id || '').replace(/^IDFM:/i, '');
      const name = row.stop_name || '';
      if (!arrId || !name) continue;
      const norm = normalizeLabel(name);
      const existing = map.get(norm);
      if (existing) {
        if (!existing.arrIds.includes(arrId)) existing.arrIds.push(arrId);
      } else {
        map.set(norm, { zdaId: '', arrIds: [arrId], name });
      }
    }

    dynamicLineCache.set(safeLine, {
      expiresAt: Date.now() + 6 * 60 * 60 * 1000,
      data: { lineCode, stopsByNormalizedName: map },
    });

    return {
      lineCode,
      mapping: map.get(normalizeLabel(stopName)) || null,
    };
  } catch {
    return { lineCode: '', mapping: null };
  }
}

async function fetchPrimStopMonitoring(
  monitoringRef: string,
  lineCode: string,
  apiKey: string
): Promise<{ ok: boolean; status: number; visits: IdfmLiveVisit[]; errorText?: string }> {
  const cacheKey = `${monitoringRef}|${lineCode}`;
  const cached = monitoringCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return { ok: true, status: 200, visits: cached.data };
  }

  if (Date.now() < primRateLimitedUntil) {
    return {
      ok: false,
      status: 429,
      visits: [],
      errorText: 'IDFM PRIM rate-limit cooldown',
    };
  }

  const url = new URL(PRIM_STOP_MONITORING_URL);
  url.searchParams.set('MonitoringRef', monitoringRef);
  if (lineCode) {
    url.searchParams.set('LineRef', `STIF:Line::${lineCode}:`);
  }

  const response = await fetch(url.toString(), {
    method: 'GET',
    headers: {
      accept: 'application/json',
      apikey: apiKey,
    },
    signal: AbortSignal.timeout(7000),
  });

  if (!response.ok) {
    if (response.status === 429) {
      primRateLimitedUntil = Date.now() + 60 * 1000;
    }
    const errText = await response.text().catch(() => '');
    return {
      ok: false,
      status: response.status,
      visits: [],
      errorText: errText.slice(0, 200),
    };
  }

  const payload = (await response.json()) as {
    Siri?: {
      ServiceDelivery?: {
        StopMonitoringDelivery?: Array<{
          MonitoredStopVisit?: Array<Record<string, unknown>>;
        }>;
      };
    };
  };

  const rawVisits =
    payload?.Siri?.ServiceDelivery?.StopMonitoringDelivery?.[0]?.MonitoredStopVisit || [];

  const visits: IdfmLiveVisit[] = [];
  for (let i = 0; i < rawVisits.length; i++) {
    const visit = rawVisits[i];
    const journey = (visit?.MonitoredVehicleJourney || {}) as Record<string, unknown>;
    const call = (journey?.MonitoredCall || {}) as Record<string, unknown>;

    const visitedLineRef = readSiriText(journey.LineRef);
    if (lineCode && visitedLineRef && !visitedLineRef.includes(lineCode)) {
      continue;
    }

    const expectedIso =
      readSiriText(call.ExpectedDepartureTime) ||
      readSiriText(call.ExpectedArrivalTime) ||
      readSiriText(call.AimedDepartureTime) ||
      readSiriText(call.AimedArrivalTime);

    const aimedIso =
      readSiriText(call.AimedDepartureTime) || readSiriText(call.AimedArrivalTime);

    if (!expectedIso) continue;
    const formatted = formatParisHHMM(expectedIso);
    if (!formatted) continue;

    const aimedFormatted = aimedIso ? formatParisHHMM(aimedIso) : null;
    const rawStatus = readSiriText(call.DepartureStatus) || readSiriText(call.ArrivalStatus);
    const statusLower = rawStatus.toLowerCase();

    if (statusLower.includes('cancel')) continue;

    let departureStatus: IdfmLiveVisit['departureStatus'] = 'scheduled';
    if (statusLower.includes('delay')) departureStatus = 'delayed';
    else if (statusLower.includes('early')) departureStatus = 'early';
    else if (statusLower.includes('ontime') || statusLower.includes('arrived'))
      departureStatus = 'onTime';

    const monitored = journey.Monitored !== false;
    const vehicleAtStop = Boolean(call.VehicleAtStop);
    const destinationName =
      readSiriText(journey.DestinationName) || readSiriText(call.DestinationDisplay);
    const directionName = readSiriText(journey.DirectionName);
    const vehicleRef =
      readSiriText(journey.VehicleRef) ||
      readSiriText(journey.DatedVehicleJourneyRef) ||
      `IDFM-${i + 1}`;

    const isRealTime =
      monitored &&
      (Boolean(call.ExpectedDepartureTime) ||
        Boolean(call.ExpectedArrivalTime) ||
        vehicleAtStop ||
        departureStatus !== 'scheduled');

    visits.push({
      id: `idfm-${monitoringRef}-${formatted.epochMs}-${i}`,
      clockTime: formatted.hhmm,
      aimedClockTime:
        aimedFormatted && aimedFormatted.hhmm !== formatted.hhmm
          ? aimedFormatted.hhmm
          : undefined,
      epochMs: formatted.epochMs,
      isRealTime,
      vehicleAtStop,
      destinationName,
      directionName,
      vehicleId: vehicleRef.replace(/^.*:/, '').slice(0, 12) || `BUS-${i + 1}`,
      departureStatus,
    });
  }

  monitoringCache.set(cacheKey, {
    expiresAt: Date.now() + 55 * 1000,
    data: visits,
  });

  return { ok: true, status: 200, visits };
}

function matchesDirection(
  visit: IdfmLiveVisit,
  directionName: string,
  oppositeDirectionName: string
): boolean {
  const target = normalizeLabel(directionName);
  const opposite = normalizeLabel(oppositeDirectionName);
  const cand = normalizeLabel(`${visit.destinationName} ${visit.directionName}`);
  if (!cand) return true;

  const rawTarget = target.split(' ').filter((w) => w.length >= 4);
  const rawOpposite = opposite.split(' ').filter((w) => w.length >= 4);

  const oppositeSet = new Set(rawOpposite);
  const targetSet = new Set(rawTarget);

  const uniqueTarget = rawTarget.filter((w) => !oppositeSet.has(w));
  const uniqueOpposite = rawOpposite.filter((w) => !targetSet.has(w));

  const targetTokens = uniqueTarget.length > 0 ? uniqueTarget : rawTarget;
  const oppositeTokens = uniqueOpposite.length > 0 ? uniqueOpposite : rawOpposite;

  const hitsTarget = targetTokens.some((tok) => cand.includes(tok));
  const hitsOpposite = oppositeTokens.some((tok) => cand.includes(tok));

  if (hitsTarget && !hitsOpposite) return true;
  if (hitsOpposite && !hitsTarget) return false;
  return true;
}

async function startServer() {
  const app = express();

  app.get('/api/idfm/status', (_req: Request, res: Response) => {
    const apiKey = (process.env.IDFM_PRIM_API_KEY || '')
      .trim()
      .replace(/^["']|["']$/g, '');
    res.json({
      configured: Boolean(apiKey),
      provider: 'PRIM Île-de-France Mobilités (SIRI Lite)',
    });
  });

  app.get('/api/idfm/departures', async (req: Request, res: Response) => {
    const apiKey = (process.env.IDFM_PRIM_API_KEY || '')
      .trim()
      .replace(/^["']|["']$/g, '');
    if (!apiKey) {
      res.json({
        configured: false,
        live: false,
        departures: [],
      });
      return;
    }

    const lineNumber = String(req.query.lineNumber || '').trim().slice(0, 20);
    const stopId = String(req.query.stopId || '').trim().slice(0, 80);
    const stopName = String(req.query.stopName || '').trim().slice(0, 100);
    const directionName = String(req.query.directionName || '').trim().slice(0, 100);
    const oppositeDirectionName = String(req.query.oppositeDirectionName || '')
      .trim()
      .slice(0, 100);

    if (!lineNumber || (!stopId && !stopName)) {
      res.status(400).json({
        configured: true,
        live: false,
        error: 'Paramètres lineNumber et stopName requis.',
        departures: [],
      });
      return;
    }

    try {
      const { lineCode, mapping } = await resolveStopMapping(lineNumber, stopId, stopName);
      if (!mapping) {
        res.json({
          configured: true,
          live: false,
          departures: [],
        });
        return;
      }

      let combinedVisits: IdfmLiveVisit[] = [];
      let usedMonitoringRef = '';
      let lastErrorStatus: number | undefined;

      // 1. Prefer querying the unified StopArea (ZdA) so both platforms are returned cleanly
      if (mapping.zdaId) {
        usedMonitoringRef = `STIF:StopArea:SP:${mapping.zdaId}:`;
        const areaResult = await fetchPrimStopMonitoring(
          usedMonitoringRef,
          lineCode,
          apiKey
        );
        if (areaResult.ok) {
          combinedVisits = areaResult.visits;
        } else {
          lastErrorStatus = areaResult.status;
        }
      }

      // 2. Fallback to individual boarding quay StopPoint(s) if StopArea had no visits
      // (skip fallback requests when PRIM returned 429/401/403 to avoid amplifying rate limits)
      const isAuthOrQuotaError =
        lastErrorStatus === 429 || lastErrorStatus === 401 || lastErrorStatus === 403;
      if (combinedVisits.length === 0 && !isAuthOrQuotaError && mapping.arrIds.length > 0) {
        for (const arrId of mapping.arrIds.slice(0, 2)) {
          const quayRef = `STIF:StopPoint:Q:${arrId}:`;
          const quayResult = await fetchPrimStopMonitoring(quayRef, lineCode, apiKey);
          if (quayResult.ok && quayResult.visits.length > 0) {
            usedMonitoringRef = quayRef;
            combinedVisits.push(...quayResult.visits);
          } else if (!quayResult.ok) {
            lastErrorStatus = quayResult.status;
            if (quayResult.status === 429) break;
          }
        }
      }

      const nowMs = Date.now();
      const filtered = combinedVisits
        .filter((v) => v.vehicleAtStop || v.epochMs >= nowMs - 45_000)
        .filter((v) =>
          directionName
            ? matchesDirection(v, directionName, oppositeDirectionName)
            : true
        )
        .sort((a, b) => a.epochMs - b.epochMs);

      // Deduplicate departures at identical minute + vehicle
      const deduped: IdfmLiveVisit[] = [];
      const seen = new Set<string>();
      for (const v of filtered) {
        const key = `${v.clockTime}-${v.destinationName}`;
        if (!seen.has(key)) {
          seen.add(key);
          deduped.push(v);
        }
      }

      res.json({
        configured: true,
        live: deduped.length > 0,
        monitoringRef: usedMonitoringRef,
        lineRef: lineCode ? `STIF:Line::${lineCode}:` : '',
        fetchedAt: nowMs,
        errorStatus: deduped.length === 0 ? lastErrorStatus : undefined,
        departures: deduped.slice(0, 6),
      });
    } catch {
      res.json({
        configured: true,
        live: false,
        departures: [],
      });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false, ws: false },
      appType: 'spa',
    });
    app.get('/@vite/client', async (_req: Request, res: Response, next) => {
      try {
        const result = await vite.transformRequest('/@vite/client');
        if (!result) return next();
        const patched = result.code.replace(
          'transport.connect(createHMRHandler(handleMessage));',
          '/* HMR WebSocket disabled */'
        );
        res.type('application/javascript').send(patched);
      } catch (err) {
        next(err);
      }
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build missing');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`keekeeje server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
