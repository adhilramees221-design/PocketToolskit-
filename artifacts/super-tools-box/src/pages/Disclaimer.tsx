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
        <p>Last updated: 30 December 2026</p>
        <h3>General information</h3>
        <p>
          The results and explanations on this website are for general information only. They may contain errors. Check important results independently.
        </p>
        <h3>Money and tax</h3>
        <p>
          Loan, GST, percentage and rate calculators give estimates. They are not financial, tax or legal advice.
        </p>
        <h3>Simulated and entertainment features</h3>
        <p>
          The Speed Tester shows randomly generated figures and does not measure your connection. The hacker screen is an animation and accesses nothing. The flag score and spinning wheels are for fun only.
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
