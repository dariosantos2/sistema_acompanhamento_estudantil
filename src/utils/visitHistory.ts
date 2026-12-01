import { VisitRecord } from "../types";

export const VISIT_CHECKLIST_TOPICS = [
  "Contato realizado com o responsável",
  "Frequência e rotina escolar verificadas",
  "Orientações ou encaminhamentos entregues",
  "Necessita de nova visita de acompanhamento",
] as const;

export function parseVisitHistory(rawNotes?: string | null): VisitRecord[] {
  if (!rawNotes || !rawNotes.trim()) return [];

  try {
    const parsed = JSON.parse(rawNotes);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (item): item is VisitRecord =>
          typeof item === "object" &&
          item !== null &&
          typeof item.id === "string" &&
          typeof item.date === "string"
      );
    }
  } catch {
  }

  return [
    {
      id: "legacy-note",
      date: "Registro anterior",
      checklist: [],
      notes: rawNotes,
    },
  ];
}

export function serializeVisitHistory(records: VisitRecord[]): string {
  return JSON.stringify(records);
}