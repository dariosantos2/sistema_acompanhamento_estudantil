export type VisitStatus = "pending" | "visited";

export interface VisitRecord {
  id: string;
  date: string;
  checklist: string[];
  notes: string;
}

export interface Student {
  id: number;
  name: string;
  grade: string;
  address: string;
  neighborhood: string;
  city: string;
  status: VisitStatus;
  phone: string;
  guardian: string;
  initials: string;
  color: string;
  notes?: string;
}

export interface UserProfile {
  name: string;
  role: string;
  photo: string | null;
}