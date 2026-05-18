export interface ProblemItem {
  id: string;
  title: string;
  description: string;
  example: string;
  icon: string;
}

export interface SolutionItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface FormData {
  userType: 'parent' | 'student';
  grade?: string;
  problem: string;
  engMathTerms: boolean;
  betaInterest: boolean;
  priceAcceptable: boolean;
  idealPrice?: string;
  contactEmail: string;
  message?: string;
}
