import { UserProfile } from "../types";

interface HeaderProps {
  fontScale: number;
  onDecreaseFont: () => void;
  onIncreaseFont: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenShortcuts: () => void;
  onOpenProfile: () => void;
  onGoHome: () => void;
  userProfile: UserProfile;
  isProfileActive: boolean;
}

export const Header = ({
  fontScale,
  onDecreaseFont,
  onIncreaseFont,
  darkMode,
  onToggleDarkMode,
  onOpenShortcuts,
  onOpenProfile,
  onGoHome,
  userProfile,
  isProfileActive,
}: HeaderProps) => {
  const initials =
    userProfile.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("") || "AG";

  return (
    <div
      className={`w-full flex-shrink-0 z-20 px-3 sm:px-6 pt-3 pb-2 transition-colors ${
        darkMode
          ? "bg-gradient-to-b from-[#1E293B] to-[#0B1120]"
          : "bg-gradient-to-b from-[#EFF6FF]/90 to-white"
      }`}
    >
      <header
        className={`w-full max-w-[1440px] mx-auto backdrop-blur-md border shadow-[0_8px_24px_rgba(15,23,42,0.12)] rounded-2xl md:rounded-full px-3.5 sm:px-5 py-2 flex flex-wrap items-center justify-between gap-2.5 transition-colors ${
          darkMode
            ? "bg-[#111827]/95 border-[#334155] text-[#F8FAFC]"
            : "bg-white/95 border-[#D1D5DB] text-[#111111]"
        }`}
      >
        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center gap-3 min-w-0 text-left rounded-full pr-2 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2"
          aria-label="Ir para a página inicial: Sistema de Acompanhamento Estudantil"
        >
          <div
            className="w-10 h-10 rounded-full bg-[#1A56DB] text-white flex items-center justify-center flex-shrink-0 shadow-sm"
            aria-hidden="true"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c3 3 9 3 12 0v-5" />
            </svg>
          </div>
          <span className="text-sm sm:text-lg font-extrabold tracking-tight truncate">
            Sistema de Acompanhamento Estudantil
          </span>
        </button>

        <nav
          aria-label="Ferramentas de acessibilidade e perfil"
          className="flex items-center flex-wrap gap-1.5 sm:gap-2 ml-auto"
        >
          {/* Controle de Fonte A- / A+ */}
          <div
            className={`flex items-center gap-1 p-1 rounded-full border ${
              darkMode
                ? "bg-[#1E293B] border-[#334155]"
                : "bg-[#F3F4F6] border-[#E5E7EB]"
            }`}
            role="group"
            aria-label="Controle de tamanho da fonte"
          >
            <button
              type="button"
              onClick={onDecreaseFont}
              disabled={fontScale <= 85}
              className={`min-w-[44px] min-h-[44px] px-2.5 flex items-center justify-center rounded-full border font-bold text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#3B82F6] ${
                darkMode
                  ? "bg-[#0F172A] border-[#475569] text-[#F8FAFC] hover:bg-[#334155]"
                  : "bg-white border-[#D1D5DB] text-[#111111] hover:bg-[#1A56DB] hover:text-white hover:border-[#1A56DB]"
              }`}
              aria-label="Diminuir tamanho da fonte (Atalho: Alt + 5)"
              title="Diminuir fonte (Alt + 5)"
            >
              A-
            </button>
            <button
              type="button"
              onClick={onIncreaseFont}
              disabled={fontScale >= 130}
              className={`min-w-[44px] min-h-[44px] px-2.5 flex items-center justify-center rounded-full font-bold text-base transition-colors disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#3B82F6] ${
                darkMode
                  ? "bg-[#F8FAFC] text-[#0F172A] hover:bg-[#E2E8F0]"
                  : "bg-[#111111] text-white hover:bg-[#1A56DB]"
              }`}
              aria-label="Aumentar tamanho da fonte (Atalho: Alt + 6)"
              title="Aumentar fonte (Alt + 6)"
            >
              A+
            </button>
          </div>

          {/* Botão Tema Claro / Escuro */}
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-pressed={darkMode}
            aria-label={
              darkMode
                ? "Ativar tema claro (Atalho: Alt + 4)"
                : "Ativar tema escuro (Atalho: Alt + 4)"
            }
            title={darkMode ? "Tema claro (Alt + 4)" : "Tema escuro (Alt + 4)"}
            className={`min-w-[44px] min-h-[44px] px-3 flex items-center justify-center gap-1.5 rounded-full border font-bold text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6] ${
              darkMode
                ? "bg-[#1E293B] border-[#475569] text-[#FDE047] hover:bg-[#334155]"
                : "bg-white border-[#D1D5DB] text-[#111111] hover:bg-[#F3F4F6]"
            }`}
          >
            {darkMode ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
            <span className="hidden lg:inline">{darkMode ? "Claro" : "Escuro"}</span>
          </button>

          {/* Botão Atalhos de Teclado */}
          <button
            type="button"
            onClick={onOpenShortcuts}
            aria-label="Ver atalhos de teclado funcionais (Atalho: Alt + 0)"
            title="Atalhos de teclado (Alt + 0)"
            className={`min-w-[44px] min-h-[44px] px-3 flex items-center justify-center gap-1.5 rounded-full border font-bold text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6] ${
              darkMode
                ? "bg-[#1E293B] border-[#475569] text-[#F8FAFC] hover:bg-[#334155]"
                : "bg-white border-[#D1D5DB] text-[#111111] hover:bg-[#F3F4F6]"
            }`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10" />
            </svg>
            <span className="hidden lg:inline">Acessibilidade</span>
          </button>

          {/* Botão Perfil do Usuário */}
          <button
            type="button"
            onClick={onOpenProfile}
            aria-current={isProfileActive ? "page" : undefined}
            aria-label={`Abrir meu perfil: ${userProfile.name} (Atalho: Alt + 3)`}
            title={`Perfil: ${userProfile.name} (Alt + 3)`}
            className={`min-h-[44px] pl-1.5 pr-3 py-1 flex items-center gap-2 rounded-full border-2 font-bold text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6] ${
              isProfileActive
                ? "bg-[#1A56DB] border-[#1A56DB] text-white"
                : darkMode
                ? "bg-[#1E293B] border-[#475569] text-[#F8FAFC] hover:border-[#60A5FA]"
                : "bg-white border-[#D1D5DB] text-[#111111] hover:border-[#1A56DB]"
            }`}
          >
            <div className="w-8 h-8 rounded-full overflow-hidden bg-[#1A56DB] text-white flex items-center justify-center text-xs font-extrabold flex-shrink-0 border border-white/30">
              {userProfile.photo ? (
                <img
                  src={userProfile.photo}
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span aria-hidden="true">{initials}</span>
              )}
            </div>
            <span className="hidden sm:inline max-w-[120px] truncate">
              {userProfile.name.split(" ")[0]}
            </span>
          </button>
        </nav>
      </header>
    </div>
  );
};