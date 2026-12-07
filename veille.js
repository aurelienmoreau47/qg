'use strict';
// Veille des recruteurs du Tour de France 2027.
// Ce fichier est tenu par Claude : la tâche planifiée du lundi (« Veille recruteurs Tour 2027 ») le réécrit puis publie le site.
// « nouveautes » = offres apparues depuis la dernière vérification. L'encart de l'accueil perso les montre
// tant qu'Aurélien n'a pas touché « Vu » (réglage « vv-<id> »). Une liste vide = pas d'encart.
const VEILLE = {
  verifie: '2026-12-07',
  prochaine: '2026-12-14',
  nouveautes: [
    {
      id: 'panenka-tdf2027',
      qui: 'Agence Panenka',
      quoi: 'Équipes Tour de France 2027 (postes détaillés sur leur LinkedIn)',
      condition: 'Permis B depuis 3 ans, CV + lettre + permis par mail à mercato@agence-panenka.com',
      limite: '2027-01-15',
      lien: 'https://agence-panenka.com/recrutement/'
    },
    {
      id: 'alentours-tdf2027',
      qui: 'Alentours Événementiel',
      quoi: 'Intendance logistique, conduite de char, ligne d\'arrivée, fan park, navettes',
      condition: 'Dispo du 30/06 au 25/07/2027 (option TDF Femmes 28/07-09/08), permis depuis 3 ans',
      lien: 'https://alentoursevenementiel.com/recrutement-roadshow/'
    },
    {
      id: 'ideactif-tdf2027',
      qui: 'Ideactif (Théobora)',
      quoi: 'Hôte, régisseur, animateur, hôte volant sur la caravane',
      condition: 'Dispo du 27/06 au 26/07/2027, permis B 3 ans, passeport valide',
      lien: 'https://www.plany.jobs/offres-emploi/34985-tour-de-france-2027'
    },
    {
      id: 'uzyne-tdf2027',
      qui: 'L\'Uzyne',
      quoi: '7 offres TDF & TDFF 2027 (intendant, régisseur, animateur, chauffeur, distributeur, speaker)',
      condition: '21 ans mini, permis B 3 ans en juin 2027, dates non affichées',
      lien: 'https://www.welcometothejungle.com/fr/companies/l-uzyne/jobs'
    },
    {
      id: 'bbn-tdf2027',
      qui: 'Agence BBN',
      quoi: 'Conducteur caravane, hôte distribution, hôte animation dispositif fixe',
      condition: 'Dispo du 28/06 au 27/07/2027, permis B 3 ans (préciser le type)',
      limite: '2027-03-31',
      lien: 'https://www.linkedin.com/company/agence-de-communication-bbn/posts/'
    },
    {
      id: 'spoutnik-tdf2027',
      qui: 'Agence Spoutnik',
      quoi: 'Candidatures Tour de France 2027 ouvertes, sélections en mars ou avril',
      condition: 'CV + photo du permis, sur le site ou par mail',
      lien: 'https://www.agence-spoutnik.com/tour-de-france'
    }
  ]
};
