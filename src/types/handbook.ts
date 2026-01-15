import type { ReactNode } from 'react';

export interface HandbookSection {
  id: string;
  title: string;
  icon: string;
  description?: string;
  content?: ReactNode;
  subsections?: HandbookSubsection[];
}

export interface HandbookSubsection {
  id: string;
  title: string;
  icon: string;
  content: ReactNode;
}

export interface QualityCriterion {
  c: string;
  icon: string;
  description: string;
  checklist: string[];
  bad_example: string;
  good_example: string;
  color: string;
}

export interface BestPractice {
  title: string;
  description: string;
  techniques?: string[];
  tip?: string;
  success_rate?: string;
  benefits?: string[];
  template?: string;
  tools?: string[];
}

export interface HierarchyLevel {
  name: string;
  icon: string;
  description: string;
  questions: string[];
  template: string;
  examples: string[];
  stakeholders: string[];
  document: string;
  validation: string;
  categories?: string[];
}

export interface SMARTCriteria {
  letter: string;
  name: string;
  description: string;
  question: string;
  example: string;
  color: string;
  icon: string;
}
