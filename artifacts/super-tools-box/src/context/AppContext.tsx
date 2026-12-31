import { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light";
type Language = "en" | "ml";

interface AppContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

/** Pages are also rendered at build time, where there is no browser storage. */
const saved = (key: string) => (typeof window === "undefined" ? null : localStorage.getItem(key));

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(
    () => (saved("theme") as Theme) || "light"
  );
  
  const [language, setLanguage] = useState<Language>(
    () => (saved("language") as Language) || "en"
  );

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem("language", language);
    // Set in index.html while a saved language or a shared card is loading.
    document.documentElement.removeAttribute("data-wait");
  }, [language]);

  return (
    <AppContext.Provider value={{ theme, setTheme, language, setLanguage }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
}
