export enum Difficulty {
  Junior = "初级",
  Intermediate = "中级",
  Senior = "高级",
}

export enum Category {
  NonFinite = "非谓语动词",
  RelativeClause = "定语从句",
  AdverbialClause = "状语从句",
  Conjunction = "连词辨析",
  NounClause = "名词性从句",
}

export interface Option {
  id: string;
  text: string;
}

export interface Explanation {
  correctAnswer: string;
  rule: string;
  example: string;
  commonMistake: string;
}

export interface Question {
  id: number;
  sentence: string; // Use "____" as placeholder
  options: Option[];
  correctOptionId: string;
  difficulty: Difficulty;
  category: Category;
  explanation: Explanation;
}

export interface QuizResult {
  score: number;
  total: number;
  wrongQuestions: number[];
}
