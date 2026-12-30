import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/useTranslation";

export default function Terms() {
  const { t } = useTranslation();

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <Link href="/">
        <Button variant="ghost" className="mb-8 -ml-4 hover:bg-transparent hover:text-primary">
          <ArrowLeft className="mr-2 h-4 w-4" />
          {t("back.home")}
        </Button>
      </Link>
      <h1 className="text-4xl font-bold mb-8">Terms of Use</h1>
      <div className="prose dark:prose-invert max-w-none space-y-6">
        <p>Last updated: 30 December 2026</p>
        <h3>Using this website</h3>
        <p>
          By using Pocket Tools Kit you agree to these terms. If you do not agree, please do not use the website.
        </p>
        <h3>Acceptable use</h3>
        <p>
          Use the tools only for lawful purposes. Do not use them to deceive, harass or threaten anyone, to create false or forged documents, to collect money dishonestly, or to disrupt the website.
        </p>
        <h3>Your content</h3>
        <p>
          You are responsible for the files and text you use with the tools and for having the right to use them.
        </p>
        <h3>Availability</h3>
        <p>
          The tools are provided free of charge and as they are. We may change, pause or remove any of them without notice.
        </p>
        <h3>Third-party services</h3>
        <p>
          Some features rely on services such as YouTube or WhatsApp, which have their own terms. Their names belong to their owners, and we are not affiliated with them. Advertisements are supplied by third parties.
        </p>
        <h3>Liability</h3>
        <p>
          To the extent the law allows, we are not responsible for loss or damage arising from the use of the tools or their results. Keep copies of important files.
        </p>
        <h3>Changes</h3>
        <p>
          We may update these terms. Continuing to use the website means you accept the current version.
        </p>
        <p>
          Questions? <Link href="/contact">Contact us</Link>.
        </p>
      </div>
    </div>
  );
}
