import { Link, useLocation } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { guideList } from "@/data/guideList";
import { guides } from "@/data/guides";
import { toolsData } from "@/data/tools";
import { cleanPath } from "@/routes";
import NotFound from "@/pages/not-found";

export default function Guide() {
  const [location] = useLocation();
  const slug = cleanPath(location).split("/").pop();
  const index = guideList.findIndex((item) => item.slug === slug);
  const guide = guideList[index];
  if (!guide) return <NotFound />;

  const tool = toolsData.find((item) => item.id === guide.toolId);
  const more = [1, 2, 3].map((step) => guideList[(index + step) % guideList.length]);

  return (
    <div lang="en" className="container mx-auto px-4 py-12 max-w-3xl">
      <Link href="/guides">
        <Button variant="ghost" className="mb-8 -ml-4 hover:bg-transparent hover:text-primary">
          <ArrowLeft className="mr-2 h-4 w-4" />
          All guides
        </Button>
      </Link>

      <article>
        <h1 className="text-3xl md:text-4xl font-bold mb-4">{guide.title}</h1>
        <p className="text-sm text-muted-foreground mb-8">Published 31 December 2026 · Pocket Tools Kit</p>
        <div className="prose dark:prose-invert max-w-none">
          <p className="lead">{guide.description}</p>
          {guides[guide.slug].map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.body.map((part, i) =>
                typeof part === "string" ? (
                  <p key={i}>{part}</p>
                ) : (
                  <ul key={i}>
                    {part.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}
        </div>
      </article>

      {tool && (
        <Link
          href={`/tools/${tool.id}`}
          className="mt-10 flex items-center gap-4 p-5 rounded-2xl border bg-card hover:border-primary/50 transition-colors"
        >
          <span className={`p-3 rounded-xl text-white shrink-0 ${tool.color}`}>
            <tool.icon className="h-6 w-6" />
          </span>
          <span>
            <span className="block text-sm text-muted-foreground">Try the free tool</span>
            <span className="block font-bold">{tool.title.en}</span>
          </span>
        </Link>
      )}

      <h2 className="text-xl font-bold mt-12 mb-4">More guides</h2>
      <ul className="space-y-3">
        {more.map((item) => (
          <li key={item.slug}>
            <Link href={`/guides/${item.slug}`} className="text-primary underline">{item.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
