import { useAppContext } from "@/context/AppContext";

export const translations = {
  en: {
    "nav.home": "Home",
    "nav.tools": "Tools",
    "loading": "Loading…",
    "nav.guides": "Guides",
    "nav.terms": "Terms",
    "nav.disclaimer": "Disclaimer",
    "page.tools.title": "All Tools by Category",
    "page.tools.intro": "Every tool on Pocket Tools Kit, grouped by the job it helps with. All of them are free and open in your browser.",
    "nav.about": "About",
    "nav.privacy": "Privacy",
    "nav.contact": "Contact",
    "hero.trust": "Your files stay in your browser.",
    "hero.title": "Your Daily Utility Toolkit",
    "hero.subtitle": "Powerful, private, and lightning-fast browser tools. Everything runs locally on your device.",
    "search.placeholder": "Search tools...",
    "tabs.all": "All Tools",
    "tabs.categories": "Categories",
    "footer.text": "© 2026 Pocket Tools Kit. Free browser-based tools for daily use.",
    "back.home": "Back to Dashboard",
    "tool.use": "How to Use",
    "cat.media": "Media",
    "cat.utilities": "Utilities",
    "cat.documents": "Documents",
    "cat.security": "Security",
    "cat.calculators": "Calculators",
    "page.about.title": "About Pocket Tools Kit",
    "page.privacy.title": "Privacy Policy",
    "page.contact.title": "Contact Us",
  },
  ml: {
    "nav.home": "ഹോം",
    "nav.tools": "ടൂളുകൾ",
    "loading": "ലോഡ് ചെയ്യുന്നു…",
    "nav.guides": "ഗൈഡുകൾ",
    "nav.terms": "നിബന്ധനകൾ",
    "nav.disclaimer": "നിരാകരണം",
    "page.tools.title": "എല്ലാ ടൂളുകളും വിഭാഗം തിരിച്ച്",
    "page.tools.intro": "Pocket Tools Kit-ലെ എല്ലാ ടൂളുകളും ആവശ്യമനുസരിച്ച് തരംതിരിച്ചിരിക്കുന്നു. എല്ലാം സൗജന്യമാണ്, ബ്രൗസറിൽ തന്നെ തുറക്കാം.",
    "nav.about": "കുറിച്ച്",
    "nav.privacy": "സ്വകാര്യത",
    "nav.contact": "ബന്ധപ്പെടുക",
    "hero.trust": "നിങ്ങളുടെ ഫയലുകൾ ഞങ്ങളുടെ സെർവറിലേക്ക് അപ്‌ലോഡ് ചെയ്യുന്നില്ല.",
    "hero.title": "നിങ്ങളുടെ ദൈനംദിന ടൂൾകിറ്റ്",
    "hero.subtitle": "വേഗതയേറിയതും സുരക്ഷിതവുമായ ബ്രൗസർ ടൂളുകൾ. എല്ലാം നിങ്ങളുടെ ഉപകരണത്തിൽ തന്നെ പ്രവർത്തിക്കുന്നു.",
    "search.placeholder": "ടൂളുകൾ തിരയുക...",
    "tabs.all": "എല്ലാ ടൂളുകളും",
    "tabs.categories": "വിഭാഗങ്ങൾ",
    "footer.text": "© 2026 Pocket Tools Kit. ദൈനംദിന ആവശ്യങ്ങൾക്കുള്ള സൗജന്യ ബ്രൗസർ ടൂളുകൾ.",
    "back.home": "ഡാഷ്‌ബോർഡിലേക്ക് മടങ്ങുക",
    "tool.use": "എങ്ങനെ ഉപയോഗിക്കാം",
    "cat.media": "മീഡിയ",
    "cat.utilities": "യൂട്ടിലിറ്റീസ്",
    "cat.documents": "രേഖകൾ",
    "cat.security": "സുരക്ഷ",
    "cat.calculators": "കാൽക്കുലേറ്ററുകൾ",
    "page.about.title": "Pocket Tools Kit-നെക്കുറിച്ച്",
    "page.privacy.title": "സ്വകാര്യതാ നയം",
    "page.contact.title": "ഞങ്ങളെ ബന്ധപ്പെടുക",
  }
} as const;

export type TranslationKey = keyof typeof translations.en;

export function useTranslation() {
  const { language } = useAppContext();
  
  return {
    t: (key: TranslationKey | string) => {
      // @ts-ignore
      return translations[language][key] || translations.en[key] || key;
    }
  };
}
