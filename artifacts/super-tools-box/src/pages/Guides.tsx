import { Link } from "wouter";
import { guideList } from "@/data/guideList";
import { useTranslation } from "@/hooks/useTranslation";

export default function Guides() {
  const { t } = useTranslation();

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-4xl font-bold mb-4">{t("nav.guides")}</h1>
      <div lang="en">
        <p className="text-lg text-muted-foreground mb-10 max-w-2xl">
          Short, practical articles on the everyday jobs behind our tools: preparing files for a form,
          understanding a loan, billing with GST and keeping personal details safe.
        </p>
        <ul className="grid md:grid-cols-2 gap-4">
          {guideList.map((guide) => (
            <li key={guide.slug}>
              <Link
                href={`/guides/${guide.slug}`}
                className="group block h-full p-6 rounded-2xl border bg-card hover:border-primary/50 hover:shadow-md transition-all"
              >
                <h2 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{guide.title}</h2>
                <p className="text-muted-foreground">{guide.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
