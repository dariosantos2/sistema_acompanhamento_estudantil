import { VisitStatus } from "../types";
import { IconCheckCircle, IconClock } from "./Icons";

export const StatusBadge = ({ status }: { status: VisitStatus }) => {
  if (status === "visited") {
    return (
      <span
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border"
        style={{ background: "#DCFCE7", color: "#166534", borderColor: "#BBF7D0" }}
        role="status"
        aria-label="Status: Visitado"
      >
        <IconCheckCircle size={13} />
        Visitado
      </span>
    );
  }
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border"
      style={{ background: "#F3F4F6", color: "#374151", borderColor: "#E5E7EB" }}
      role="status"
      aria-label="Status: Pendente"
    >
      <IconClock size={13} />
      Pendente
    </span>
  );
};