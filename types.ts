export interface LessonPlanRequest {
  subject: string;
  phase: string;
  grade: string;
  topic: string;
  duration: string;
  learningModel: string;
  characteristics: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export interface GeneratedContent {
  markdown: string;
}