export interface StudyPlanDay {
  day: number;
  date: string;
  focus: string;
  tasks: string[];
  durationMinutes: number;
}

export interface StudyPlanContent {
  days: StudyPlanDay[];
  tips: string[];
}

export interface StudyPlanRecord {
  id: string;
  subject: string;
  topics: string;
  exam_date: string;
  plan: StudyPlanContent;
  created_at: string;
}
