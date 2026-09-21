// ─── Shared enums and types used by both frontend and backend ───────────────

export enum Role {
  STUDENT = 'STUDENT',
  ADMIN = 'ADMIN',
}

export enum Difficulty {
  BEGINNER = 'BEGINNER',
  INTERMEDIATE = 'INTERMEDIATE',
  ADVANCED = 'ADVANCED',
}

export interface UserPublic {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: Role;
  xp: number;
  createdAt: string;
}

export interface LessonSummary {
  id: string;
  title: string;
  slug: string;
  difficulty: Difficulty;
  order: number;
  durationMinutes: number;
  completed?: boolean;
}

export interface CourseProgress {
  courseId: string;
  completedLessons: number;
  totalLessons: number;
  xpEarned: number;
  certificateUrl?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: string[];
}
