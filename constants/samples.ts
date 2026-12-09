export type Sample = {
  id: number;
  name: string;
  source: number; // module renvoyé par require()
};

export const SAMPLES: Sample[] = [
  { id: 1, name: "ce putain de vestiaire", source: require('../assets/Sounds/ce_putain_de_vestiaire.wav') },
  { id: 2, name: "ça me met les gallons", source: require('../assets/Sounds/ca_me_met_les_gallons.wav') },
  { id: 3, name: "bougez-vous le cul", source: require('../assets/Sounds/bougez_vous_le_cul.wav') },
  { id: 4, name: "battez-vous", source: require('../assets/Sounds/battez_vous.wav') },
  { id: 5, name: "ça va néné ?", source: require('../assets/Sounds/ca_va_nene.wav') },
  { id: 6, name: "ça va néné (2) ?", source: require('../assets/Sounds/ca_va_nene_2.wav') },
  { id: 7, name: "cassez pas les couilles", source: require('../assets/Sounds/cassez_pas_les_couilles.wav') },
  { id: 8, name: "ce putain de mitroglou", source: require('../assets/Sounds/ce_putain_de_mitroglou.wav') },
  { id: 9, name: "c'est honteux", source: require('../assets/Sounds/cest_honteux.wav') },
  { id: 10, name: "colère noire", source: require('../assets/Sounds/colere_noire.wav') },
  { id: 11, name: "combinaisons de merde", source: require('../assets/Sounds/combinaisons_de_merde.wav') },
  { id: 12, name: "cucul tout rouge", source: require('../assets/Sounds/cul_rouge_comme_les_babouins.wav') },
  { id: 13, name: "Dégun les a demandé", source: require('../assets/Sounds/degun_les_a_demande_ailleurs.wav') },
  { id: 14, name: "combinaison mes couilles", source: require('../assets/Sounds/combinaisons_mes_couilles.wav') },
  { id: 15, name: "dispute avec ma femme", source: require('../assets/Sounds/dispute_avec_ma_femme.wav') },
  { id: 16, name: "enervé à un point", source: require('../assets/Sounds/enerve_a_un_point.wav') },
  { id: 17, name: "équipe de perlimpimpim", source: require('../assets/Sounds/equipe_de_perlimpimpin.wav') },
  { id: 18, name: "impardonnables", source: require('../assets/Sounds/impardonnable.wav') },
  { id: 19, name: "inadmissible", source: require('../assets/Sounds/inadmissible.wav') },
  { id: 20, name: "j'ai pas passé une bonne nuit", source: require('../assets/Sounds/jai_pas_passé_une_bonne_nuit.mp3') },
  { id: 21, name: "j'ai regardé Zorro", source: require('../assets/Sounds/jai_regarde_zorro.wav') },
  { id: 22, name: "je me chie dessus", source: require('../assets/Sounds/je_me_chie_dessus.wav') },
  { id: 23, name: "joueurs de merde", source: require('../assets/Sounds/joueurs_de_merde.wav') },
  { id: 24, name: "les couilles à l'envers", source: require('../assets/Sounds/les_couilles_a_lenvers.wav') },
  { id: 25, name: "mais tu es fou", source: require('../assets/Sounds/mais_ty_es_fou.wav') },
  { id: 26, name: "mercato de merde", source: require('../assets/Sounds/mercato_de_merde.wav') },
  { id: 27, name: "on se fait chier", source: require('../assets/Sounds/on_se_fait_chier.wav') },
  { id: 28, name: "on s'en bat les couilles des critères", source: require('../assets/Sounds/on_sen_bat_les_couilles_des_criteres.wav') },
  { id: 29, name: "on s'est fait défoncer", source: require('../assets/Sounds/on_sest_fait_defoncer.wav') },
  { id: 30, name: "on va pas parler du match", source: require('../assets/Sounds/on_va_pas_parler_du_match.wav') },
  { id: 31, name: "pas dormi de la nuit", source: require('../assets/Sounds/pas_dormi_de_la_nuit.wav') },
  { id: 32, name: "le patin le couffin", source: require('../assets/Sounds/patin_couffin.wav') },
  { id: 33, name: "René bafouille", source: require('../assets/Sounds/rené_baffouille.wav') },
  { id: 34, name: "tu es nul", source: require('../assets/Sounds/tu_es_nul.wav') },
  { id: 35, name: "vous allez me faire crever", source: require('../assets/Sounds/vous_allez_me_faire_crever.wav') },
  { id: 36, name: "vous êtes des pitres", source: require('../assets/Sounds/vous_etes_des_pitres.wav') },
  { id: 37, name: "vous n'avez pas été bons", source: require('../assets/Sounds/vous_navez_pas_ete_bons.wav') },
  { id: 38, name: "vous nous prenez pour des cons", source: require('../assets/Sounds/vous_nous_prenez_pour_des_cons.wav') },
];

export function getSample(id: number): Sample | undefined {
  return SAMPLES.find(sample => sample.id === id);
}
