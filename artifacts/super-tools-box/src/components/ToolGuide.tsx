import { Link } from "wouter";
import { toolGuides } from "@/data/toolGuides";
import { guideList } from "@/data/guideList";

export function ToolGuide({ toolId }: { toolId: string }) {
  const guide = toolGuides[toolId];
  if (!guide) return null;
  const article = guideList.find((item) => item.toolId === toolId);

  return (
    <section lang="en" className="mt-8 border rounded-2xl bg-card p-6 md:p-8 space-y-4">
      <h2 className="text-2xl font-bold">About this tool</h2>
      {guide.about.map((text) => (
        <p key={text} className="text-muted-foreground leading-relaxed">{text}</p>
      ))}
      <h2 className="text-2xl font-bold pt-4">Frequently asked questions</h2>
      {guide.faqs.map(([question, answer]) => (
        <div key={question}>
          <h3 className="font-semibold">{question}</h3>
          <p className="text-muted-foreground leading-relaxed">{answer}</p>
        </div>
      ))}
      {article && (
        <p className="pt-4 border-t">
          Read more: <Link href={`/guides/${article.slug}`} className="text-primary underline">{article.title}</Link>
        </p>
      )}
    </section>
  );
}
