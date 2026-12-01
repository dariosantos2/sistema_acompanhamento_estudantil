import { Student } from "../types";
import { parseVisitHistory } from "../utils/visitHistory";
import { IconArrowLeft, IconHome, IconUser, IconPencil, IconClock } from "../components/Icons";
import { StatusBadge } from "../components/StatusBadge";

export const StudentProfileScreen = ({
  student,
  onBack,
  onRegister,
  darkMode = false,
}: {
  student: Student;
  onBack: () => void;
  onRegister: () => void;
  darkMode?: boolean;
}) => {
  const fullAddress = `${student.address}, ${student.neighborhood}, ${student.city}`;
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(fullAddress)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  const visitHistory = parseVisitHistory(student.notes);

  const borderClass = darkMode ? "border-[#334155]" : "border-[#E5E7EB]";
  const mutedText = darkMode ? "text-[#CBD5E1]" : "text-[#4B5563]";

  return (
    <div className={`flex flex-col flex-1 min-h-0 ${darkMode ? "bg-[#0B1120] text-[#F8FAFC]" : "bg-white text-[#111111]"}`}>
      <div className={`px-4 pt-4 pb-4 border-b-2 ${borderClass}`}>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className={`w-12 h-12 flex items-center justify-center rounded-2xl border-2 active:scale-95 transition-all focus:outline-none focus:ring-4 focus:ring-[#3B82F6]/35 flex-shrink-0 ${
              darkMode
                ? "border-[#475569] text-[#F8FAFC] hover:bg-[#1E293B]"
                : "border-[#D1D5DB] text-[#111111] hover:bg-[#F3F4F6]"
            }`}
            aria-label="Voltar para a lista de estudantes"
          >
            <IconArrowLeft />
          </button>
          <div className="min-w-0 flex-1">
            <h1 className="text-lg font-extrabold leading-tight truncate">{student.name}</h1>
            <p className={`text-sm ${mutedText}`}>{student.grade}</p>
          </div>
        </div>
      </div>

      <main className="flex-1 overflow-y-auto">
        <div className={`flex items-center justify-between px-5 py-4 border-b ${borderClass}`}>
          <span className={`text-xs font-bold uppercase tracking-widest ${mutedText}`}>Status</span>
          <StatusBadge status={student.status} />
        </div>

        <section className={`px-5 py-5 border-b ${borderClass}`} aria-label="Endereço">
          <div className="flex items-center gap-2 mb-2.5">
            <div className={mutedText} aria-hidden="true">
              <IconHome />
            </div>
            <h2 className={`text-xs font-bold uppercase tracking-widest ${mutedText}`}>Endereço</h2>
          </div>
          <div
            className={`border-2 rounded-2xl p-4 ${
              darkMode ? "bg-[#111827] border-[#334155]" : "bg-[#F9FAFB] border-[#E5E7EB]"
            }`}
          >
            <p className="text-xl font-bold leading-tight">{student.address}</p>
            <p className={`text-base mt-1 ${darkMode ? "text-[#E2E8F0]" : "text-[#374151]"}`}>
              {student.neighborhood}
            </p>
            <p className={`text-base ${darkMode ? "text-[#E2E8F0]" : "text-[#374151]"}`}>
              {student.city}
            </p>
          </div>
        </section>

        <section className={`px-5 py-5 border-b ${borderClass}`} aria-label="Responsável">
          <div className="flex items-center gap-2 mb-2.5">
            <div className={mutedText} aria-hidden="true">
              <IconUser />
            </div>
            <h2 className={`text-xs font-bold uppercase tracking-widest ${mutedText}`}>Responsável</h2>
          </div>
          <p className="text-lg font-bold">{student.guardian}</p>
          <p className={`text-base mt-0.5 ${darkMode ? "text-[#E2E8F0]" : "text-[#374151]"}`}>
            {student.phone}
          </p>
        </section>

        {/* Histórico Completo de Visitas */}
        <section className={`px-5 py-5 border-b ${borderClass}`} aria-labelledby="visit-history-heading">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2
              id="visit-history-heading"
              className={`text-xs font-bold uppercase tracking-widest ${mutedText}`}
            >
              Histórico de Visitas
            </h2>
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
                darkMode
                  ? "bg-[#1E293B] border-[#475569] text-[#E2E8F0]"
                  : "bg-[#F3F4F6] border-[#D1D5DB] text-[#111111]"
              }`}
            >
              {visitHistory.length} {visitHistory.length === 1 ? "registro" : "registros"}
            </span>
          </div>

          {visitHistory.length === 0 ? (
            <div
              className={`rounded-2xl border-2 border-dashed p-5 text-center ${
                darkMode ? "border-[#334155] text-[#CBD5E1]" : "border-[#D1D5DB] text-[#4B5563]"
              }`}
            >
              <p className="text-sm font-medium">
                Nenhuma visita registrada para este estudante ainda.
              </p>
              <p className="text-xs mt-1">
                Use o botão abaixo para criar o primeiro registro com checklist e anotações.
              </p>
            </div>
          ) : (
            <ol className="space-y-4">
              {visitHistory.map((visit, idx) => (
                <li
                  key={visit.id}
                  className={`rounded-2xl border-2 p-4 space-y-3 ${
                    darkMode
                      ? "bg-[#111827] border-[#334155]"
                      : "bg-[#F9FAFB] border-[#D1D5DB]"
                  }`}
                >
                  <div className={`flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b ${borderClass}`}>
                    <div className="flex items-center gap-2">
                      <span className={darkMode ? "text-[#93C5FD]" : "text-[#1A56DB]"} aria-hidden="true">
                        <IconClock size={16} />
                      </span>
                      <time className="text-sm font-extrabold">
                        {visit.date}
                      </time>
                    </div>
                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                        idx === 0
                          ? darkMode
                            ? "bg-[#1E3A8A] text-[#DBEAFE]"
                            : "bg-[#DBEAFE] text-[#1E3A8A]"
                          : darkMode
                          ? "bg-[#1E293B] text-[#CBD5E1]"
                          : "bg-[#E5E7EB] text-[#374151]"
                      }`}
                    >
                      {idx === 0 ? "Mais recente" : `Visita #${visitHistory.length - idx}`}
                    </span>
                  </div>

                  {visit.checklist.length > 0 && (
                    <div>
                      <p className={`text-xs font-bold uppercase tracking-wider mb-2 ${mutedText}`}>
                        Itens realizados
                      </p>
                      <ul className="space-y-1.5" aria-label={`Itens realizados na visita de ${visit.date}`}>
                        {visit.checklist.map((item) => (
                          <li
                            key={item}
                            className={`flex items-start gap-2 text-sm font-semibold px-3 py-2 rounded-xl border ${
                              darkMode
                                ? "bg-[#052E16]/70 border-[#4ADE80]/50 text-[#DCFCE7]"
                                : "bg-[#DCFCE7] border-[#86EFAC] text-[#14532D]"
                            }`}
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="flex-shrink-0 mt-0.5"
                              aria-hidden="true"
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {visit.notes && (
                    <div>
                      <p className={`text-xs font-bold uppercase tracking-wider mb-1.5 ${mutedText}`}>
                        Observações
                      </p>
                      <p
                        className={`text-base leading-relaxed whitespace-pre-wrap rounded-xl p-3 border ${
                          darkMode
                            ? "bg-[#0F172A] border-[#334155] text-[#F8FAFC]"
                            : "bg-white border-[#E5E7EB] text-[#111111]"
                        }`}
                      >
                        {visit.notes}
                      </p>
                    </div>
                  )}
                </li>
              ))}
            </ol>
          )}
        </section>

        <section className="px-5 py-5 pb-6" aria-label="Localização no mapa">
          <h2 className={`text-xs font-bold uppercase tracking-widest block mb-3 ${mutedText}`}>
            Localização no Mapa
          </h2>
          <div className={`w-full h-56 rounded-2xl overflow-hidden border-2 ${borderClass} bg-[#1E293B]`}>
            <iframe
              title={`Mapa da residência de ${student.name}: ${fullAddress}`}
              src={mapUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </main>

      <div className={`border-t-2 px-5 py-4 ${borderClass}`}>
        <button
          type="button"
          onClick={onRegister}
          className={`w-full flex items-center justify-center gap-3 py-4 px-6 text-base font-bold rounded-2xl active:scale-[0.98] transition-all focus:outline-none focus:ring-4 focus:ring-[#3B82F6]/40 focus:ring-offset-2 min-h-[60px] ${
            darkMode
              ? "bg-[#F8FAFC] text-[#0F172A] hover:bg-[#E2E8F0]"
              : "bg-[#111111] text-white hover:bg-[#222222]"
          }`}
          aria-label={`Registrar nova visita para ${student.name}`}
        >
          <IconPencil /> Registrar Nova Visita
        </button>
      </div>
    </div>
  );
};