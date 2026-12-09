export type Phase = {
  number: number;
  title: string;
  duration: string;
  goal: string;
  topics: string[];
  outcome: string;
  milestone: string;
};

export type Milestone = {
  week: string;
  title: string;
  criteria: string;
};

export type DialogueLine = {
  speaker: "सेल्सपर्सन" | "कस्टमर";
  text: string;
};

export type QuizQuestion = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

export type Lesson = {
  number: number;
  title: string;
  phase: string;
  duration: string;
  objectives: string[];
  whyMatters: string[];
  simple: string[];
  professional: { point: string; detail: string }[];
  visualAnalogy: { text: string[]; diagram: string };
  solarExample: string[];
  realLifeExample: string[];
  salesExample: {
    context: string;
    wrong: DialogueLine[];
    wrongDebrief: string;
    right: DialogueLine[];
    rightDebrief: string;
  };
  mistakes: { mistake: string; fix: string }[];
  bestPractices: string[];
  takeaways: string[];
  memoryTricks: { trick: string; meaning: string }[];
  glossary: { term: string; meaning: string }[];
  flashcards: { front: string; back: string }[];
  quiz: QuizQuestion[];
  knowledgeCheck: { type: string; question: string; hint: string }[];
  homework: string[];
  roleplay: {
    persona: string;
    setup: string;
    customerOpening: string;
    yourTask: string[];
    evaluation: string[];
  };
  summary: string[];
  nextPreview: string;
};
