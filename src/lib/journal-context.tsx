import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type JournalProfile = "you" | "partner";

type JournalContextValue = {
  activeProfile: JournalProfile;
  setActiveProfile: (profile: JournalProfile) => void;
  darkMode: boolean;
  setDarkMode: (enabled: boolean) => void;
};

const JournalContext = createContext<JournalContextValue | null>(null);

export function JournalProvider({ children }: { children: ReactNode }) {
  const [activeProfile, setActiveProfile] = useState<JournalProfile>("you");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <JournalContext.Provider value={{ activeProfile, setActiveProfile, darkMode, setDarkMode }}>
      {children}
    </JournalContext.Provider>
  );
}

export function useJournalContext() {
  const value = useContext(JournalContext);
  if (!value) throw new Error("JournalContext must be used inside JournalProvider.");
  return value;
}