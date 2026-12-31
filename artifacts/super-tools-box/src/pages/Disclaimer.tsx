import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/useTranslation";

export default function Disclaimer() {
  const { t } = useTranslation();

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <Link href="/">
        <Button variant="ghost" className="mb-8 -ml-4 hover:bg-transparent hover:text-primary">
          <ArrowLeft className="mr-2 h-4 w-4" />
          {t("back.home")}
        </Button>
      </Link>
      <h1 className="text-4xl font-bold mb-8">Disclaimer</h1>
      <div className="prose dark:prose-invert max-w-none space-y-6">
        <p>Last updated: 31 December 2026</p>
        <h3>General information</h3>
        <p>
          The results and explanations on this website are for general information only. They may contain errors. Check important results independently.
        </p>
        <h3>Money and tax</h3>
        <p>
          Loan, GST, percentage and rate calculators give estimates. They are not financial, tax or legal advice.
        </p>
        <h3>Fun tools</h3>
        <p>
          The movie terminal simulator, flag score and spinning wheels are made for entertainment. The simulator is only an animation: no device, account or data is accessed.
        </p>
        <h3>Copyright and trademarks</h3>
        <p>
          YouTube thumbnails and other content belong to their creators and owners. Our tools help you save
          and work with files; please use other people's work with their permission or as the law allows.
          YouTube, WhatsApp and other names are trademarks of their owners, and Pocket Tools Kit is an
          independent website. If you own content and have a concern, <Link href="/contact">contact us</Link>
          {" "}and we will look into it.
        </p>
        <h3>Identity documents and payments</h3>
        <p>
          Check masked images before sharing them, and check the payee details of any payment QR code before using it. We are not connected with any government body, bank or payment app.
        </p>
        <h3>External links and advertising</h3>
        <p>
          We do not control outside websites or the products shown in advertisements, and showing them is not an endorsement.
        </p>
        <p>
          Questions? <Link href="/contact">Contact us</Link>.
        </p>
      </div>
    </div>
  );
}
