export type UserRole = 'student' | 'faculty';

export interface ClassSession {
  id: string;
  subject: string;
  startTime: string; // HH:mm
  endTime: string;   // HH:mm
  location: string;
  type?: 'lecture' | 'lab' | 'meeting' | 'office-hours' | 'exam-duty';
  batch?: string; // e.g. "BE-CSE-2022-A"
  group?: string; // e.g. "G1"
}

export interface Gap {
  startTime: string;
  endTime: string;
  durationMinutes: number;
}

export interface ActivitySuggestion {
  id: string;
  title: string;
  description: string;
  minDuration: number; // minutes
  category: 'study' | 'social' | 'rest' | 'admin' | 'research' | 'prep' | 'grading' | 'mentorship' | 'design';
  location?: string;
  details?: string[];
  role?: UserRole;
}

export interface CampusLocation {
  id: string;
  name: string;
  type: 'library' | 'cafe' | 'park' | 'lab';
  block: string;
  amenities: string[];
}
