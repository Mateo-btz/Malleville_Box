// Questions du quiz.
// Pour en ajouter une, copie un bloc { ... } et adapte-le :
//   question     : le texte de la question
//   answers      : les réponses proposées (2 à 4 conseillées)
//   correctIndex : la position de la bonne réponse dans `answers` (0 = la première)
//   sampleId     : (facultatif) l'id d'une réplique de constants/samples.ts,
//                  qu'on pourra écouter une fois la question répondue
//   explanation  : (facultatif) un petit commentaire affiché après la réponse
//
// Les questions sont mélangées à chaque partie, et l'ordre des réponses aussi.
// Les questions ci-dessous sont des exemples : remplace-les par les tiennes.

export type QuizQuestion = {
  question: string;
  answers: string[];
  correctIndex: number;
  sampleId?: number;
  explanation?: string;
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: "Complète la réplique : « Équipe de… »",
    answers: ["perlimpimpin", "bras cassés", "guignols", "bisounours"],
    correctIndex: 0,
    sampleId: 17,
  },
  {
    question: "Qu'est-ce que René a regardé ?",
    answers: ["Derrick", "Zorro", "Columbo", "Thalassa"],
    correctIndex: 1,
    sampleId: 21,
  },
  {
    question: "Il a le cucul tout rouge comme…",
    answers: ["une tomate", "un homard", "les babouins", "un camion de pompiers"],
    correctIndex: 2,
    sampleId: 12,
  },
  {
    question: "Selon René, le mercato était…",
    answers: ["exceptionnel", "de merde", "honnête", "trop cher"],
    correctIndex: 1,
    sampleId: 26,
  },
];
