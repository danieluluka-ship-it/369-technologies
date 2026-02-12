
export enum ModuleId {
  FUNDAMENTALS = 'fundamentals',
  ETHICS = 'ethics',
  RISK_MANAGEMENT = 'risk',
  PSYCHOLOGY = 'psychology',
  FUND_MANAGEMENT = 'funds'
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

export interface ModuleContent {
  id: ModuleId;
  title: string;
  icon: string;
  description: string;
  content: string;
  keyTakeaways: string[];
  quiz?: QuizQuestion[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface CalculationResult {
  positionSize: number;
  riskAmount: number;
}
