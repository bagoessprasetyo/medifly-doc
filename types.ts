export interface Diagnosis {
  name: string;
  probability: number;
  description: string;
}

export interface MedicalReport {
  reportType?: 'assessment' | 'emergency' | 'medicalTourismInquiry';
  
  // Assessment fields
  diagnoses?: Diagnosis[];
  treatmentPlan?: string[];
  redFlags?: string[];
  medicalTourismRelevant?: boolean;
  suggestedSpecialist?: string;

  // Emergency fields
  emergencyType?: string;
  urgency?: string;
  reasoning?: string;
  immediateActions?: string[];
  doNotDo?: string[];

  // Medical Tourism fields
  procedure?: string;
  recommendedDestinations?: { country: string; strengths: string; estimatedSavings: string; }[];
  considerations?: string[];
  typicalTimeline?: string;
  nextSteps?: string[];

  // Common fields (mostly Assessment/Emergency)
  soapNote?: {
    subjective: string;
    objective: string;
    assessment: string;
    plan: string;
  };
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
  report?: MedicalReport; // Optional structured data for the final output
}

export interface ChatSession {
  id: string;
  title: string;
  createdAt: number;
  messages: Message[];
}
