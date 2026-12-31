import { Link } from "wouter";
import { ChevronRight } from "lucide-react";
import { toolsData, type ToolCategory } from "@/data/tools";
import { useTranslation } from "@/hooks/useTranslation";
import { useAppContext } from "@/context/AppContext";

const CATEGORIES: { name: ToolCategory; intro: { en: string; ml: string } }[] = [
  {
    name: "Media",
    intro: {
      en: "Make photos smaller or change their format before you upload, send or publish them.",
      ml: "ചിത്രങ്ങൾ അപ്‌ലോഡ് ചെയ്യുന്നതിനോ അയയ്ക്കുന്നതിനോ മുമ്പ് വലുപ്പം കുറയ്ക്കാനും ഫോർമാറ്റ് മാറ്റാനും.",
    },
  },
  {
    name: "Documents",
    intro: {
      en: "Turn photos into PDF pages, join PDF files, prepare an invoice, or tidy and count text.",
      ml: "ഫോട്ടോകൾ PDF ആക്കാനും PDF ഫയലുകൾ ഒന്നിപ്പിക്കാനും ഇൻവോയ്സ് തയ്യാറാക്കാനും വാക്കുകൾ എണ്ണാനും.",
    },
  },
  {
    name: "Calculators",
    intro: {
      en: "Work out loan payments, GST, percentages, dates, ages, unit conversions and hourly rates.",
      ml: "ലോൺ EMI, GST, ശതമാനം, തീയതി, വയസ്സ്, അളവുകൾ എന്നിവ കണക്കാക്കാൻ.",
    },
  },
  {
    name: "Security",
    intro: {
      en: "Create strong passwords and hide private details on ID copies before sharing them.",
      ml: "ശക്തമായ പാസ്‌വേഡുകൾ ഉണ്ടാക്കാനും ID പകർപ്പിലെ സ്വകാര്യ വിവരങ്ങൾ മറയ്ക്കാനും.",
    },
  },
  {
    name: "Utilities",
    intro: {
      en: "QR codes, quick notes, messaging shortcuts, text to speech and a few games for friends.",
      ml: "QR കോഡ്, കുറിപ്പുകൾ, മെസേജ് ഷോർട്ട്കട്ട്, ടെക്സ്റ്റ് ടു സ്പീച്ച്, സുഹൃത്തുക്കൾക്കൊപ്പം കളിക്കാൻ ചില രസങ്ങളും.",
    },
  },
];

export default function Tools() {
  const { t } = useTranslation();
  const { language } = useAppContext();

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <h1 className="text-4xl font-bold mb-4">{t("page.tools.title")}</h1>
      <p className="text-lg text-muted-foreground mb-8 max-w-3xl">{t("page.tools.intro")}</p>

      <nav aria-label={t("page.tools.title")} className="flex flex-wrap gap-2 mb-12">
        {CATEGORIES.map(({ name }) => (
          <a
            key={name}
            href={`#${name.toLowerCase()}`}
            className="px-4 py-2 rounded-full border bg-card text-sm font-medium hover:border-primary/50 hover:text-primary transition-colors"
          >
            {t(`cat.${name.toLowerCase()}`)}
          </a>
        ))}
      </nav>

      {CATEGORIES.map(({ name, intro }) => (
        <section key={name} id={name.toLowerCase()} className="mb-12 scroll-mt-24">
          <h2 className="text-2xl font-bold mb-2">{t(`cat.${name.toLowerCase()}`)}</h2>
          <p className="text-muted-foreground mb-6">{intro[language]}</p>
          <ul className="grid md:grid-cols-2 gap-4">
            {toolsData.filter((tool) => tool.category === name).map((tool) => (
              <li key={tool.id}>
                <Link
                  href={`/tools/${tool.id}`}
                  className="group h-full p-4 rounded-xl border bg-card hover:border-primary/50 hover:shadow-md transition-all flex items-center gap-4"
                >
                  <span className={`p-2.5 rounded-lg text-white shrink-0 ${tool.color}`}>
                    <tool.icon className="h-5 w-5" />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-medium group-hover:text-primary transition-colors">{tool.title[language]}</span>
                    <span className="block text-sm text-muted-foreground">{tool.description[language]}</span>
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
