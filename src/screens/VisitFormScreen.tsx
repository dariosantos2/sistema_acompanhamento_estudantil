import { useState, useEffect, useRef } from "react";
import { Student } from "../types";
import { VISIT_CHECKLIST_TOPICS } from "../utils/visitHistory";
import { IconArrowLeft, IconClock, IconSave, IconCheckCircle } from "../components/Icons";

export const VisitFormScreen = ({
  student,
  onBack,
  onSave,
  darkMode = false,
}: {
  student: Student;
  onBack: () => void;
  onSave: (payload: { checklist: string[]; notes: string }) => void;
  darkMode?: boolean;
}) => {
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [saved, setSaved] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const continueBtnRef = useRef<HTMLButtonElement>(null);

  const wordCount = notes.trim() ? notes.trim().split(/\s+/).length : 0;
  const hasContent = selectedTopics.length > 0 || notes.trim().length > 0;
  const canSave = hasContent && !saved;

  const nowFormatted = new Intl.DateTimeFormat("pt-BR", {
    weekday: "short",
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());

  useEffect(() => {
    if (!showCancelModal) return;
    continueBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowCancelModal(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showCancelModal]);

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((item) => item !== topic) : [...prev, topic]
    );
  };

  const handleSave = () => {
    if (!canSave) return;
    setSaved(true);
    setTimeout(() => onSave({ checklist: selectedTopics, notes }), 600);
  };

  const handleCancelRequest = () => {
    if (hasContent && !saved) {
      setShowCancelModal(true);
      return;
    }
    onBack();
  };

  const borderClass = darkMode ? "border-[#334155]" : "border-[#E5E7EB]";
  const mutedText = darkMode ? "text-[#CBD5E1]" : "text-[#4B5563]";

  return (
    <div className={`flex flex-col flex-1 min-h-0 relative ${darkMode ? "bg-[#0B1120] text-[#F8FAFC]" : "bg-white text-[#111111]"}`}>
      <div className={`px-4 pt-4 pb-4 border-b-2 ${borderClass}`}>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleCancelRequest}
            className={`w-12 h-12 flex items-center justify-center rounded-2xl border-2 active:scale-95 transition-all focus:outline-none focus:ring-4 focus:ring-[#3B82F6]/35 flex-shrink-0 ${
              darkMode
                ? "border-[#475569] text-[#F8FAFC] hover:bg-[#1E293B]"
                : "border-[#D1D5DB] text-[#111111] hover:bg-[#F3F4F6]"
            }`}
            aria-label="Voltar para a ficha do estudante"
          >
            <IconArrowLeft />
          </button>
          <div className="min-w-0">
            <h1 className="text-lg font-extrabold">Registrar Nova Visita</h1>
            <p className={`text-sm truncate ${mutedText}`}>{student.name}</p>
          </div>
        </div>
      </div>

      <main className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
        <div
          className={`flex items-center gap-2 px-4 py-3 rounded-2xl border ${
            darkMode
              ? "border-[#334155] bg-[#111827] text-[#E2E8F0]"
              : "border-[#D1D5DB] bg-[#F9FAFB] text-[#374151]"
          }`}
          aria-label="Data e hora do registro"
        >
          <IconClock size={16} />
          <span className="text-sm font-medium capitalize">{nowFormatted}</span>
        </div>

        {/* Checklist Acessível com 4 Tópicos */}
        <fieldset className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <legend className={`text-xs font-bold uppercase tracking-widest ${mutedText}`}>
              Ações realizadas na visita
            </legend>
            <span
              className={`text-xs font-semibold tabular-nums ${mutedText}`}
              aria-live="polite"
            >
              {selectedTopics.length} de {VISIT_CHECKLIST_TOPICS.length} marcados
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {VISIT_CHECKLIST_TOPICS.map((topic, index) => {
              const checked = selectedTopics.includes(topic);
              const inputId = `visit-topic-${index}`;

              return (
                <label
                  key={topic}
                  htmlFor={inputId}
                  className={`min-h-[56px] p-3.5 rounded-2xl border-2 flex items-center gap-3.5 cursor-pointer select-none transition-all focus-within:ring-4 focus-within:ring-[#3B82F6]/40 ${
                    checked
                      ? darkMode
                        ? "bg-[#1E3A8A]/40 border-[#60A5FA] text-[#F8FAFC]"
                        : "bg-[#EFF6FF] border-[#1A56DB] text-[#111111]"
                      : darkMode
                      ? "bg-[#111827] border-[#334155] text-[#E2E8F0] hover:border-[#64748B]"
                      : "bg-[#F9FAFB] border-[#D1D5DB] text-[#111111] hover:border-[#9CA3AF]"
                  }`}
                >
                  <input
                    id={inputId}
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleTopic(topic)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                      checked
                        ? "bg-[#1A56DB] border-[#1A56DB] text-white"
                        : darkMode
                        ? "bg-[#0F172A] border-[#64748B]"
                        : "bg-white border-[#6B7280]"
                    }`}
                  >
                    {checked && (
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </span>
                  <span className="text-sm sm:text-base font-semibold leading-snug">
                    {topic}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* Anotação Livre */}
        <div>
          <label
            htmlFor="visit-notes"
            className={`block text-xs font-bold uppercase tracking-widest mb-2.5 ${mutedText}`}
          >
            Observações livres da visita
          </label>
          <textarea
            id="visit-notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Escreva livremente os detalhes observados durante a visita..."
            rows={6}
            className={`w-full px-4 py-4 text-base border-2 rounded-2xl resize-none focus:outline-none focus:border-[#3B82F6] transition-colors leading-relaxed ${
              darkMode
                ? "bg-[#111827] border-[#475569] text-[#F8FAFC] placeholder-[#94A3B8]"
                : "bg-white border-[#9CA3AF] text-[#111111] placeholder-[#4B5563]"
            }`}
            aria-describedby="notes-hint"
          />
          <div className="flex items-start justify-between mt-2 gap-2" id="notes-hint">
            <p className={`text-xs flex-1 ${mutedText}`}>
              Marque ao menos um item acima ou escreva uma observação para salvar o registro.
            </p>
            <p
              className={`text-xs font-medium flex-shrink-0 tabular-nums ${mutedText}`}
              aria-live="polite"
              aria-atomic="true"
            >
              {wordCount} {wordCount === 1 ? "palavra" : "palavras"}
            </p>
          </div>
        </div>
      </main>

      <div className={`border-t-2 px-5 py-4 space-y-3 ${borderClass}`}>
        <button
          type="button"
          onClick={handleSave}
          disabled={!canSave}
          className={`w-full flex items-center justify-center gap-3 py-4 px-6 text-base font-bold rounded-2xl transition-all focus:outline-none focus:ring-4 focus:ring-offset-2 min-h-[60px] ${
            saved
              ? "bg-[#166534] text-white focus:ring-[#166534]/30"
              : canSave
              ? darkMode
                ? "bg-[#F8FAFC] text-[#0F172A] hover:bg-[#E2E8F0] active:scale-[0.98] focus:ring-[#3B82F6]/40"
                : "bg-[#111111] text-white hover:bg-[#222222] active:scale-[0.98] focus:ring-[#1A56DB]/30"
              : darkMode
              ? "bg-[#1E293B] text-[#64748B] cursor-not-allowed focus:ring-transparent"
              : "bg-[#E5E7EB] text-[#4B5563] cursor-not-allowed focus:ring-transparent"
          }`}
          aria-label={
            saved
              ? "Registro salvo com sucesso"
              : hasContent
              ? "Salvar registro da visita no histórico"
              : "Marque um tópico ou escreva uma observação para liberar o salvamento"
          }
          aria-disabled={!canSave}
        >
          {saved ? <IconCheckCircle size={20} /> : <IconSave />}
          {saved ? "Registro Salvo!" : "Salvar Registro"}
        </button>

        <button
          type="button"
          onClick={handleCancelRequest}
          className={`w-full flex items-center justify-center py-4 px-6 text-base font-semibold border-2 rounded-2xl active:scale-[0.98] transition-all focus:outline-none focus:ring-4 focus:ring-[#3B82F6]/30 focus:ring-offset-2 min-h-[60px] ${
            darkMode
              ? "bg-[#111827] text-[#F8FAFC] border-[#475569] hover:bg-[#1E293B]"
              : "bg-white text-[#111111] border-[#9CA3AF] hover:bg-[#F3F4F6]"
          }`}
          aria-label="Cancelar e voltar à ficha do estudante"
        >
          Cancelar
        </button>
      </div>

      {showCancelModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-5"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="cancel-dialog-title"
          aria-describedby="cancel-dialog-desc"
        >
          <div
            className={`w-full max-w-sm rounded-2xl p-6 shadow-2xl border-2 ${
              darkMode
                ? "bg-[#111827] border-[#334155] text-[#F8FAFC]"
                : "bg-white border-[#E5E7EB] text-[#111111]"
            }`}
          >
            <h2 id="cancel-dialog-title" className="text-lg font-extrabold">
              Descartar registro?
            </h2>
            <p
              id="cancel-dialog-desc"
              className={`text-base mt-2 leading-relaxed ${darkMode ? "text-[#CBD5E1]" : "text-[#374151]"}`}
            >
              Você marcou itens ou escreveu detalhes que ainda não foram salvos. Se sair agora, esse registro será perdido.
            </p>
            <div className="mt-6 space-y-3">
              <button
                ref={continueBtnRef}
                type="button"
                onClick={() => setShowCancelModal(false)}
                className={`w-full min-h-[52px] px-5 py-3 text-base font-bold rounded-2xl active:scale-[0.98] transition-all focus:outline-none focus:ring-4 focus:ring-[#3B82F6]/40 focus:ring-offset-2 ${
                  darkMode
                    ? "bg-[#F8FAFC] text-[#0F172A] hover:bg-[#E2E8F0]"
                    : "bg-[#111111] text-white hover:bg-[#222222]"
                }`}
              >
                Continuar editando
              </button>
              <button
                type="button"
                onClick={onBack}
                className={`w-full min-h-[52px] px-5 py-3 border-2 text-base font-bold rounded-2xl active:scale-[0.98] transition-all focus:outline-none focus:ring-4 focus:ring-[#DC2626]/35 focus:ring-offset-2 ${
                  darkMode
                    ? "bg-[#450A0A] text-[#FEE2E2] border-[#F87171] hover:bg-[#7F1D1D]"
                    : "bg-[#FEF2F2] text-[#991B1B] border-[#FCA5A5] hover:bg-[#FEE2E2]"
                }`}
              >
                Descartar e sair
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};