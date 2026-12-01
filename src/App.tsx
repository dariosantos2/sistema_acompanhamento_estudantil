import { useState, useEffect } from "react";
import { Student, UserProfile, VisitRecord } from "./types";
import { supabase } from "./lib/supabase";
import { parseVisitHistory, serializeVisitHistory } from "./utils/visitHistory";
import { StudentListScreen } from "./screens/StudentListScreen";
import { StudentProfileScreen } from "./screens/StudentProfileScreen";
import { VisitFormScreen } from "./screens/VisitFormScreen";
import { UserProfileScreen } from "./screens/UserProfileScreen";
import { Header } from "./components/Header";
import { ShortcutsModal } from "./components/ShortcutsModal";

type Screen = "list" | "profile" | "form" | "user-profile";

const DEFAULT_PROFILE: UserProfile = {
  name: "Agente Escolar",
  role: "Agente de Acompanhamento Escolar",
  photo: null,
};

export default function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [screen, setScreen] = useState<Screen>("list");
  const [selected, setSelected] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [showShortcuts, setShowShortcuts] = useState(false);

  const [fontScale, setFontScale] = useState(100);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem("sae-dark-mode") === "true";
  });
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem("sae-user-profile");
      return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontScale}%`;
  }, [fontScale]);

  useEffect(() => {
    localStorage.setItem("sae-dark-mode", String(darkMode));
    document.body.style.backgroundColor = darkMode ? "#0B1120" : "#FFFFFF";
  }, [darkMode]);

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    if (!successMsg) return;
    const timer = setTimeout(() => setSuccessMsg(null), 4000);
    return () => clearTimeout(timer);
  }, [successMsg]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!e.altKey || e.ctrlKey || e.metaKey) return;

      switch (e.key) {
        case "1":
          e.preventDefault();
          setShowShortcuts(false);
          setScreen("list");
          break;
        case "2":
          e.preventDefault();
          setShowShortcuts(false);
          setScreen("list");
          setTimeout(() => {
            document.getElementById("student-search-input")?.focus();
          }, 60);
          break;
        case "3":
          e.preventDefault();
          setShowShortcuts(false);
          setScreen("user-profile");
          break;
        case "4":
          e.preventDefault();
          setDarkMode((prev) => !prev);
          break;
        case "5":
          e.preventDefault();
          setFontScale((prev) => Math.max(85, prev - 10));
          break;
        case "6":
          e.preventDefault();
          setFontScale((prev) => Math.min(130, prev + 10));
          break;
        case "0":
          e.preventDefault();
          setShowShortcuts((prev) => !prev);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const fetchStudents = async () => {
    setLoading(true);
    setErrorMsg(null);
    const { data, error } = await supabase.from("students").select("*").order("name");
    if (error) {
      console.error("Erro ao buscar alunos:", error);
      setErrorMsg("Não foi possível carregar a lista de estudantes. Verifique sua conexão.");
    } else if (data) {
      setStudents(data);
    }
    setLoading(false);
  };

  const handleSelect = (s: Student) => {
    setSelected(s);
    setScreen("profile");
  };

  const handleSaveVisit = async (payload: { checklist: string[]; notes: string }) => {
    if (!selected) return;
    setErrorMsg(null);

    const formattedDate = new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());

    const newRecord: VisitRecord = {
      id: `${Date.now()}`,
      date: formattedDate,
      checklist: payload.checklist,
      notes: payload.notes.trim(),
    };

    const existingHistory = parseVisitHistory(selected.notes);
    const updatedHistory = [newRecord, ...existingHistory];
    const serializedNotes = serializeVisitHistory(updatedHistory);

    const { error } = await supabase
      .from("students")
      .update({ status: "visited", notes: serializedNotes })
      .eq("id", selected.id);

    if (error) {
      console.error("Erro ao salvar visita:", error);
      setErrorMsg("Erro ao salvar o registro da visita. Tente novamente.");
      return;
    }

    await fetchStudents();
    const updatedStudent: Student = {
      ...selected,
      status: "visited",
      notes: serializedNotes,
    };
    setSelected(updatedStudent);
    setScreen("profile");
    setSuccessMsg("Visita adicionada ao histórico com sucesso!");
  };

  const handleSaveUserProfile = (updated: UserProfile) => {
    setUserProfile(updated);
    try {
      localStorage.setItem("sae-user-profile", JSON.stringify(updated));
    } catch {
    }
    setScreen("list");
    setSuccessMsg("Perfil atualizado com sucesso!");
  };

  return (
    <div
      className={`w-full h-screen flex flex-col transition-colors ${
        darkMode ? "bg-[#0B1120] text-[#F8FAFC]" : "bg-white text-[#111111]"
      }`}
    >
      <Header
        fontScale={fontScale}
        onDecreaseFont={() => setFontScale((prev) => Math.max(85, prev - 10))}
        onIncreaseFont={() => setFontScale((prev) => Math.min(130, prev + 10))}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        onOpenShortcuts={() => setShowShortcuts(true)}
        onOpenProfile={() => setScreen("user-profile")}
        onGoHome={() => setScreen("list")}
        userProfile={userProfile}
        isProfileActive={screen === "user-profile"}
      />

      <div className="flex flex-col flex-1 min-h-0 w-full max-w-[1440px] mx-auto px-0 sm:px-4">
        {successMsg && (
          <div
            role="status"
            aria-live="polite"
            className={`mx-4 mt-3 px-4 py-3 rounded-xl border-2 text-sm font-bold flex items-center justify-between gap-3 ${
              darkMode
                ? "bg-[#052E16] border-[#4ADE80] text-[#DCFCE7]"
                : "bg-[#DCFCE7] border-[#166534] text-[#14532D]"
            }`}
          >
            <span>{successMsg}</span>
            <button
              type="button"
              onClick={() => setSuccessMsg(null)}
              className="min-w-[36px] min-h-[36px] px-2 rounded-lg font-bold focus:outline-none focus:ring-2 focus:ring-current"
              aria-label="Fechar aviso de sucesso"
            >
              ✕
            </button>
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className={`mx-4 mt-3 px-4 py-3 rounded-xl border-2 text-sm font-semibold flex items-center justify-between gap-3 ${
              darkMode
                ? "bg-[#450A0A] border-[#F87171] text-[#FEE2E2]"
                : "bg-[#FEF2F2] border-[#B91C1C] text-[#991B1B]"
            }`}
          >
            <span>{errorMsg}</span>
            <button
              type="button"
              onClick={fetchStudents}
              className="min-h-[40px] px-3 py-1.5 rounded-lg bg-[#991B1B] text-white font-bold text-xs flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-white"
            >
              Tentar novamente
            </button>
          </div>
        )}

        {loading && screen === "list" ? (
          <main className="flex-1 flex flex-col items-center justify-center p-6 text-center" role="status" aria-live="polite">
            <div className="w-10 h-10 border-4 border-[#334155]/30 border-t-[#3B82F6] rounded-full animate-spin mb-3" aria-hidden="true" />
            <p className={`text-base font-semibold ${darkMode ? "text-[#CBD5E1]" : "text-[#374151]"}`}>
              Carregando estudantes...
            </p>
          </main>
        ) : (
          <>
            {screen === "list" && (
              <StudentListScreen students={students} onSelect={handleSelect} darkMode={darkMode} />
            )}
            {screen === "profile" && selected && (
              <StudentProfileScreen
                student={selected}
                onBack={() => setScreen("list")}
                onRegister={() => setScreen("form")}
                darkMode={darkMode}
              />
            )}
            {screen === "form" && selected && (
              <VisitFormScreen
                student={selected}
                onBack={() => setScreen("profile")}
                onSave={handleSaveVisit}
                darkMode={darkMode}
              />
            )}
            {screen === "user-profile" && (
              <UserProfileScreen
                profile={userProfile}
                onBack={() => setScreen("list")}
                onSave={handleSaveUserProfile}
                darkMode={darkMode}
              />
            )}
          </>
        )}
      </div>

      <ShortcutsModal
        isOpen={showShortcuts}
        onClose={() => setShowShortcuts(false)}
        darkMode={darkMode}
      />
    </div>
  );
}