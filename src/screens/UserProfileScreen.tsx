import { useState, useRef, ChangeEvent } from "react";
import { UserProfile } from "../types";
import { IconArrowLeft, IconSave, IconCheckCircle } from "../components/Icons";

interface UserProfileScreenProps {
  profile: UserProfile;
  onBack: () => void;
  onSave: (updated: UserProfile) => void;
  darkMode: boolean;
}

export const UserProfileScreen = ({
  profile,
  onBack,
  onSave,
  darkMode,
}: UserProfileScreenProps) => {
  const [name, setName] = useState(profile.name);
  const [role, setRole] = useState(profile.role);
  const [photo, setPhoto] = useState<string | null>(profile.photo);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("") || "AG";

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrorMsg("Selecione um arquivo de imagem válido (PNG, JPG ou WebP).");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setErrorMsg("A imagem deve ter no máximo 2 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    setPhoto(null);
    setErrorMsg(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg("Por favor, informe o seu nome antes de salvar.");
      return;
    }
    setErrorMsg(null);
    setSaved(true);
    setTimeout(() => {
      onSave({ name: name.trim(), role: role.trim() || "Agente Escolar", photo });
    }, 500);
  };

  return (
    <div className={`flex flex-col flex-1 min-h-0 ${darkMode ? "bg-[#0B1120] text-[#F8FAFC]" : "bg-white text-[#111111]"}`}>
      <div className={`px-4 pt-4 pb-4 border-b-2 ${darkMode ? "bg-[#0B1120] border-[#334155]" : "bg-white border-[#E5E7EB]"}`}>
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
          <div className="min-w-0">
            <h1 className="text-lg font-extrabold leading-tight">Meu Perfil</h1>
            <p className={`text-sm ${darkMode ? "text-[#CBD5E1]" : "text-[#4B5563]"}`}>
              Personalize seu nome e foto neste dispositivo
            </p>
          </div>
        </div>
      </div>

      <main className="flex-1 overflow-y-auto px-5 py-6">
        <form id="user-profile-form" onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-6" noValidate>
          {errorMsg && (
            <div
              role="alert"
              className={`px-4 py-3 rounded-xl border-2 text-sm font-semibold ${
                darkMode
                  ? "bg-[#450A0A] border-[#F87171] text-[#FEE2E2]"
                  : "bg-[#FEF2F2] border-[#B91C1C] text-[#991B1B]"
              }`}
            >
              {errorMsg}
            </div>
          )}

          <section
            aria-label="Foto de perfil"
            className={`p-5 rounded-2xl border-2 flex flex-col sm:flex-row items-center gap-5 ${
              darkMode ? "bg-[#111827] border-[#334155]" : "bg-[#F9FAFB] border-[#E5E7EB]"
            }`}
          >
            <div className="w-24 h-24 rounded-full overflow-hidden flex items-center justify-center flex-shrink-0 bg-[#1A56DB] text-white text-2xl font-extrabold border-4 border-[#3B82F6]/30">
              {photo ? (
                <img
                  src={photo}
                  alt={`Foto de perfil de ${name || "usuário"}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span aria-hidden="true">{initials}</span>
              )}
            </div>

            <div className="flex-1 text-center sm:text-left space-y-3">
              <div>
                <h2 className="text-base font-bold">Foto do perfil</h2>
                <p className={`text-sm ${darkMode ? "text-[#CBD5E1]" : "text-[#4B5563]"}`}>
                  Formatos JPG, PNG ou WebP (máx. 2 MB).
                </p>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="sr-only"
                id="profile-photo-input"
                aria-label="Escolher nova foto de perfil"
              />

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className={`min-h-[48px] px-4 py-2.5 rounded-xl font-bold text-sm border-2 transition-colors focus:outline-none focus:ring-4 focus:ring-[#3B82F6]/35 ${
                    darkMode
                      ? "bg-[#1E293B] border-[#60A5FA] text-[#F8FAFC] hover:bg-[#334155]"
                      : "bg-white border-[#1A56DB] text-[#1A56DB] hover:bg-[#EFF6FF]"
                  }`}
                >
                  {photo ? "Trocar foto" : "Escolher foto"}
                </button>

                {photo && (
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    className={`min-h-[48px] px-4 py-2.5 rounded-xl font-bold text-sm border-2 transition-colors focus:outline-none focus:ring-4 focus:ring-[#DC2626]/35 ${
                      darkMode
                        ? "bg-[#450A0A] border-[#F87171] text-[#FEE2E2] hover:bg-[#7F1D1D]"
                        : "bg-[#FEF2F2] border-[#FCA5A5] text-[#991B1B] hover:bg-[#FEE2E2]"
                    }`}
                  >
                    Remover foto
                  </button>
                )}
              </div>
            </div>
          </section>

          <div>
            <label
              htmlFor="user-name"
              className={`block text-xs font-bold uppercase tracking-widest mb-2 ${
                darkMode ? "text-[#CBD5E1]" : "text-[#4B5563]"
              }`}
            >
              Nome completo <span className={darkMode ? "text-[#F87171]" : "text-[#DC2626]"} aria-label="campo obrigatório">*</span>
            </label>
            <input
              id="user-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex.: Ana Paula Silva"
              required
              aria-required="true"
              className={`w-full min-h-[52px] px-4 py-3 text-base rounded-2xl border-2 transition-colors focus:outline-none focus:border-[#3B82F6] ${
                darkMode
                  ? "bg-[#111827] border-[#475569] text-[#F8FAFC] placeholder-[#94A3B8]"
                  : "bg-white border-[#9CA3AF] text-[#111111] placeholder-[#4B5563]"
              }`}
            />
          </div>

          <div>
            <label
              htmlFor="user-role"
              className={`block text-xs font-bold uppercase tracking-widest mb-2 ${
                darkMode ? "text-[#CBD5E1]" : "text-[#4B5563]"
              }`}
            >
              Função / Cargo
            </label>
            <input
              id="user-role"
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Ex.: Agente de Acompanhamento Escolar"
              className={`w-full min-h-[52px] px-4 py-3 text-base rounded-2xl border-2 transition-colors focus:outline-none focus:border-[#3B82F6] ${
                darkMode
                  ? "bg-[#111827] border-[#475569] text-[#F8FAFC] placeholder-[#94A3B8]"
                  : "bg-white border-[#9CA3AF] text-[#111111] placeholder-[#4B5563]"
              }`}
            />
          </div>
        </form>
      </main>

      <div className={`border-t-2 px-5 py-4 ${darkMode ? "bg-[#0B1120] border-[#334155]" : "bg-white border-[#E5E7EB]"}`}>
        <div className="max-w-xl mx-auto">
          <button
            type="submit"
            form="user-profile-form"
            disabled={saved}
            className={`w-full flex items-center justify-center gap-3 py-4 px-6 text-base font-bold rounded-2xl transition-all focus:outline-none focus:ring-4 focus:ring-[#3B82F6]/40 focus:ring-offset-2 min-h-[60px] ${
              saved
                ? "bg-[#166534] text-white"
                : darkMode
                ? "bg-[#F8FAFC] text-[#0F172A] hover:bg-[#E2E8F0] active:scale-[0.98]"
                : "bg-[#111111] text-white hover:bg-[#222222] active:scale-[0.98]"
            }`}
          >
            {saved ? <IconCheckCircle size={20} /> : <IconSave />}
            {saved ? "Perfil Salvo!" : "Salvar Alterações"}
          </button>
        </div>
      </div>
    </div>
  );
};