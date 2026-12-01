import { useEffect, useRef } from "react";

interface ShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
}

const SHORTCUTS = [
  { keys: ["Alt", "1"], description: "Ir para a lista de estudantes (Início)" },
  { keys: ["Alt", "2"], description: "Ir para o campo de busca de estudantes" },
  { keys: ["Alt", "3"], description: "Abrir aba de perfil do usuário" },
  { keys: ["Alt", "4"], description: "Alternar entre tema claro e tema escuro" },
  { keys: ["Alt", "5"], description: "Diminuir tamanho da fonte (A-)" },
  { keys: ["Alt", "6"], description: "Aumentar tamanho da fonte (A+)" },
  { keys: ["Alt", "0"], description: "Abrir ou fechar esta janela de atalhos" },
  { keys: ["Tab"], description: "Avançar o foco entre botões e campos" },
  { keys: ["Shift", "Tab"], description: "Voltar o foco para o elemento anterior" },
  { keys: ["Enter"], description: "Ativar o botão ou item selecionado" },
  { keys: ["Esc"], description: "Fechar janelas modais abertas" },
];

export const ShortcutsModal = ({ isOpen, onClose, darkMode }: ShortcutsModalProps) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortcuts-title"
      aria-describedby="shortcuts-desc"
      onClick={onClose}
    >
      <div
        className={`w-full max-w-lg max-h-[85vh] flex flex-col rounded-2xl shadow-2xl border-2 overflow-hidden ${
          darkMode
            ? "bg-[#111827] border-[#334155] text-[#F8FAFC]"
            : "bg-white border-[#D1D5DB] text-[#111111]"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`px-6 py-4 border-b-2 flex items-center justify-between gap-3 ${
            darkMode ? "border-[#334155]" : "border-[#E5E7EB]"
          }`}
        >
          <div>
            <h2 id="shortcuts-title" className="text-lg font-extrabold">
              Acessibilidade
            </h2>
            <p
              id="shortcuts-desc"
              className={`text-sm mt-0.5 ${darkMode ? "text-[#CBD5E1]" : "text-[#4B5563]"}`}
            >
              Navegue pelo sistema sem precisar do mouse (padrão eMAG).
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border-2 font-bold text-lg transition-colors focus:outline-none focus:ring-4 focus:ring-[#3B82F6]/40 ${
              darkMode
                ? "border-[#475569] text-[#F8FAFC] hover:bg-[#1E293B]"
                : "border-[#D1D5DB] text-[#111111] hover:bg-[#F3F4F6]"
            }`}
            aria-label="Fechar janela de atalhos de teclado"
          >
            ✕
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-4">
          <ul className="divide-y divide-[#334155]/20 space-y-1">
            {SHORTCUTS.map((item) => (
              <li
                key={item.description}
                className="py-2.5 flex items-center justify-between gap-4"
              >
                <span className={`text-sm font-medium ${darkMode ? "text-[#E2E8F0]" : "text-[#1F2937]"}`}>
                  {item.description}
                </span>
                <div className="flex items-center gap-1 flex-shrink-0">
                  {item.keys.map((key, idx) => (
                    <span key={key} className="inline-flex items-center gap-1">
                      {idx > 0 && (
                        <span className={`text-xs font-bold ${darkMode ? "text-[#94A3B8]" : "text-[#4B5563]"}`}>
                          +
                        </span>
                      )}
                      <kbd
                        className={`px-2.5 py-1 text-xs font-extrabold rounded-lg border-2 ${
                          darkMode
                            ? "bg-[#1E293B] border-[#64748B] text-[#F8FAFC]"
                            : "bg-[#F3F4F6] border-[#9CA3AF] text-[#111111]"
                        }`}
                      >
                        {key}
                      </kbd>
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div
          className={`px-6 py-4 border-t-2 ${
            darkMode ? "border-[#334155]" : "border-[#E5E7EB]"
          }`}
        >
          <button
            type="button"
            onClick={onClose}
            className={`w-full min-h-[48px] px-5 py-3 rounded-xl font-bold text-base transition-colors focus:outline-none focus:ring-4 focus:ring-[#3B82F6]/40 ${
              darkMode
                ? "bg-[#F8FAFC] text-[#0F172A] hover:bg-[#E2E8F0]"
                : "bg-[#111111] text-white hover:bg-[#222222]"
            }`}
          >
            Entendi (Fechar)
          </button>
        </div>
      </div>
    </div>
  );
};