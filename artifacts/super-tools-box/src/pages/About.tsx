import { useTranslation } from "@/hooks/useTranslation";
import { useAppContext } from "@/context/AppContext";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

function EnglishAbout() {
  return (
    <>
      <p className="text-lg">
        Pocket Tools Kit is a free collection of secure, browser-based tools for daily use. It brings
        small everyday jobs together in one place, so you do not have to install an app or create an
        account for each of them.
      </p>
      <h3>What you can do here</h3>
      <ul>
        <li>Compress and convert images, turn photos into a PDF, and join PDF files.</li>
        <li>Calculate EMI, GST, percentages, ages, dates and freelance rates.</li>
        <li>Create QR codes, UPI payment codes, invoices and strong passwords.</li>
        <li>Relax with a few light games made for friends.</li>
      </ul>
      <h3>How the tools work</h3>
      <p>
        The image, PDF and calculator tools do their work in your browser, and your files are not
        uploaded to our servers. A few features open other services, such as WhatsApp or YouTube, or
        create a link that contains what you typed. The <Link href="/privacy">Privacy Policy</Link>{" "}
        explains these.
      </p>
      <p>
        Every tool is free. The website is supported by advertising. You can use it in English or
        Malayalam, and our <Link href="/guides">guides</Link> explain the topics behind the tools.
      </p>
      <h3>Founder</h3>
      <p>Founder: Adhil Ramees</p>
      <p>
        Have a question or an idea for a new tool? <Link href="/contact">Contact us</Link>.
      </p>
    </>
  );
}

function MalayalamAbout() {
  return (
    <>
      <p className="text-lg">
        ദൈനംദിന ആവശ്യങ്ങൾക്കായുള്ള, സൗജന്യവും സുരക്ഷിതവുമായ, ബ്രൗസറിൽ തന്നെ പ്രവർത്തിക്കുന്ന
        ടൂളുകളുടെ ശേഖരമാണ് Pocket Tools Kit. ഓരോ ചെറിയ ആവശ്യത്തിനും വേറെ ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യുകയോ
        അക്കൗണ്ട് ഉണ്ടാക്കുകയോ വേണ്ട.
      </p>
      <h3>ഇവിടെ ചെയ്യാവുന്നത്</h3>
      <ul>
        <li>ചിത്രങ്ങളുടെ വലുപ്പം കുറയ്ക്കാം, ഫോർമാറ്റ് മാറ്റാം, ഫോട്ടോകൾ PDF ആക്കാം, PDF ഫയലുകൾ ഒന്നിപ്പിക്കാം.</li>
        <li>EMI, GST, ശതമാനം, വയസ്സ്, തീയതി എന്നിവ കണക്കാക്കാം.</li>
        <li>QR കോഡ്, UPI പേയ്മെന്റ് കോഡ്, ഇൻവോയ്സ്, ശക്തമായ പാസ്‌വേഡ് എന്നിവ ഉണ്ടാക്കാം.</li>
        <li>സുഹൃത്തുക്കൾക്കൊപ്പം ചില ലഘുവായ കളികളും ആസ്വദിക്കാം.</li>
      </ul>
      <h3>ടൂളുകൾ പ്രവർത്തിക്കുന്ന രീതി</h3>
      <p>
        ഇമേജ്, PDF, കാൽക്കുലേറ്റർ ടൂളുകൾ നിങ്ങളുടെ ബ്രൗസറിലാണ് പ്രവർത്തിക്കുന്നത്. നിങ്ങളുടെ ഫയലുകൾ ഞങ്ങളുടെ
        സെർവറിലേക്ക് അപ്‌ലോഡ് ചെയ്യുന്നില്ല. ചില ടൂളുകൾ WhatsApp, YouTube പോലുള്ള സേവനങ്ങൾ തുറക്കുകയോ നിങ്ങൾ ടൈപ്പ്
        ചെയ്തത് ഉൾപ്പെടുന്ന ലിങ്ക് ഉണ്ടാക്കുകയോ ചെയ്യും. വിശദാംശങ്ങൾ{" "}
        <Link href="/privacy">സ്വകാര്യതാ നയത്തിൽ</Link> വായിക്കാം.
      </p>
      <p>എല്ലാ ടൂളുകളും സൗജന്യമാണ്. പരസ്യങ്ങളിലൂടെയാണ് ഈ വെബ്സൈറ്റ് നിലനിർത്തുന്നത്.</p>
      <h3>സ്ഥാപകൻ</h3>
      <p>Founder: Adhil Ramees</p>
      <p>
        ചോദ്യങ്ങളോ പുതിയ ടൂളിനുള്ള ആശയങ്ങളോ ഉണ്ടോ? <Link href="/contact">ഞങ്ങളെ ബന്ധപ്പെടുക</Link>.
      </p>
    </>
  );
}

export default function About() {
  const { t } = useTranslation();
  const { language } = useAppContext();

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <Link href="/">
        <Button variant="ghost" className="mb-8 -ml-4 hover:bg-transparent hover:text-primary">
          <ArrowLeft className="mr-2 h-4 w-4" />
          {t("back.home")}
        </Button>
      </Link>
      <h1 className="text-4xl font-bold mb-8">{t("page.about.title")}</h1>
      <div className="prose dark:prose-invert max-w-none space-y-6">
        {language === "ml" ? <MalayalamAbout /> : <EnglishAbout />}
      </div>
    </div>
  );
}
