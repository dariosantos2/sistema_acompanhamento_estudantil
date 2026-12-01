import { useState } from "react";
import { Student } from "../types";
import { IconSearch, IconChevronRight } from "../components/Icons";
import { StatusBadge } from "../components/StatusBadge";

export const StudentListScreen = ({
  students,
  onSelect,
  darkMode = false,
}: {
  students: Student[];
  onSelect: (s: Student) => void;
  darkMode?: boolean;
}) => {
  const [search, setSearch] = useState("");
  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.grade.toLowerCase().includes(search.toLowerCase())
  );
  const pendingCount = students.filter((s) => s.status === "pending").length;
  const visitedCount = students.filter((s) => s.status === "visited").length;

  const todayFormatted = new Intl.DateTimeFormat("pt-BR", {
    weekday: "short",
    day: "2-digit",
    month: "short",
  }).format(new Date());

  return (
    <div className={`flex flex-col flex-1 min-h-0 ${darkMode ? "bg-[#0B1120] text-[#F8FAFC]" : "bg-white text-[#111111]"}`}>
      <div className={`px-4 pt-4 pb-3 border-b-2 ${darkMode ? "bg-[#0B1120] border-[#334155]" : "bg-white border-[#E5E7EB]"}`}>
        <div className="flex items-end justify-between mb-1">
          <h1 className="text-xl font-extrabold tracking-tight leading-tight">Estudantes</h1>
          <p className={`text-sm font-medium pb-0.5 capitalize ${darkMode ? "text-[#CBD5E1]" : "text-[#4B5563]"}`}>
            {todayFormatted}
          </p>
        </div>
        <p className={`text-sm mb-3 ${darkMode ? "text-[#CBD5E1]" : "text-[#4B5563]"}`}>
          <span className={`font-bold ${darkMode ? "text-[#F8FAFC]" : "text-[#111111]"}`}>{pendingCount}</span> pendentes{" · "}
          <span className={`font-bold ${darkMode ? "text-[#4ADE80]" : "text-[#166534]"}`}>{visitedCount}</span> visitados
        </p>
        <div className="relative">
          <div
            className={`absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none ${darkMode ? "text-[#CBD5E1]" : "text-[#4B5563]"}`}
            aria-hidden="true"
          >
            <IconSearch />
          </div>
          <input
            id="student-search-input"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar aluno ou turma... (Alt + 2)"
            className={`w-full min-h-[48px] pl-11 pr-4 py-2.5 text-base border-2 rounded-xl transition-colors focus:outline-none focus:border-[#3B82F6] ${
              darkMode
                ? "bg-[#111827] border-[#475569] text-[#F8FAFC] placeholder-[#94A3B8] focus:bg-[#1E293B]"
                : "bg-[#F9FAFB] border-[#D1D5DB] text-[#111111] placeholder-[#4B5563] focus:bg-white"
            }`}
            aria-label="Buscar estudante por nome ou turma"
            autoComplete="off"
          />
        </div>
      </div>

      <main className="flex-1 overflow-y-auto px-4 py-4">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center" role="status">
            <div
              className={`w-14 h-14 rounded-full flex items-center justify-center mb-3 ${
                darkMode ? "bg-[#1E293B] text-[#CBD5E1]" : "bg-[#F3F4F6] text-[#4B5563]"
              }`}
              aria-hidden="true"
            >
              <IconSearch />
            </div>
            <p className="text-base font-semibold">Nenhum resultado encontrado</p>
            <p className={`text-sm mt-1 ${darkMode ? "text-[#CBD5E1]" : "text-[#4B5563]"}`}>
              Tente um nome ou turma diferente.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filtered.map((student) => (
              <button
                key={student.id}
                onClick={() => onSelect(student)}
                className={`w-full text-left border-2 rounded-2xl p-4 flex items-start gap-3.5 active:scale-[0.98] transition-all focus:outline-none focus:ring-4 focus:ring-[#3B82F6]/35 focus:border-[#3B82F6] ${
                  darkMode
                    ? "bg-[#111827] border-[#334155] hover:border-[#60A5FA] hover:bg-[#1E293B]"
                    : "bg-white border-[#E5E7EB] hover:border-[#1A56DB] hover:bg-[#F8FAFF]"
                }`}
                aria-label={`${student.name}, ${student.grade}, status ${
                  student.status === "pending" ? "Pendente" : "Visitado"
                }. Toque para ver detalhes.`}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold text-[#1A56DB]"
                  style={{ background: student.color }}
                  aria-hidden="true"
                >
                  {student.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-base font-bold leading-tight truncate">{student.name}</p>
                      <p className={`text-sm mt-0.5 ${darkMode ? "text-[#CBD5E1]" : "text-[#4B5563]"}`}>
                        {student.grade}
                      </p>
                    </div>
                    <div className={`flex-shrink-0 ${darkMode ? "text-[#CBD5E1]" : "text-[#4B5563]"}`} aria-hidden="true">
                      <IconChevronRight />
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between">
                    <StatusBadge status={student.status} />
                    <span className={`text-xs font-semibold ${darkMode ? "text-[#93C5FD]" : "text-[#4B5563]"}`}>
                      Ver detalhes →
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
        <div className="h-4" aria-hidden="true" />
      </main>
    </div>
  );
};