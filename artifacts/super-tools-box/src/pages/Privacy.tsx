import { useTranslation } from "@/hooks/useTranslation";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

function ExternalLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary underline">
      {children}
    </a>
  );
}

export default function Privacy() {
  const { t } = useTranslation();

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <Link href="/">
        <Button variant="ghost" className="mb-8 -ml-4 hover:bg-transparent hover:text-primary">
          <ArrowLeft className="mr-2 h-4 w-4" />
          {t("back.home")}
        </Button>
      </Link>

      <motion.div
        initial={false}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold mb-8">{t("page.privacy.title")}</h1>

        <div className="prose dark:prose-invert max-w-none space-y-6">
          <p>Last updated: 31 December 2026</p>
          <p className="text-lg font-medium text-primary">
            The short version: the files and text you work on in our tools are generally processed in
            your browser. We use Google Analytics to understand site usage and Google AdSense to show
            advertising, and these services may use cookies.
          </p>

          <h3>Data Processing in Our Tools</h3>
          <p>
            Pocket Tools Kit tools are designed to run in your browser. For example, when you compress an
            image or generate a PDF, we do not upload your file to our servers. Some features use outside
            services or create links that contain what you typed, as described below.
          </p>

          <h3>Links You Create and Third-Party Services</h3>
          <ul>
            <li>
              Shareable links (such as Bio Link cards and fun simulator links) include the details you enter in the web
              address. When such a link is opened, those details may be received by our hosting and
              analytics providers. Do not include sensitive information.
            </li>
            <li>The YouTube Thumbnail tool requests images from YouTube.</li>
            <li>WhatsApp buttons open WhatsApp with the number or message you chose.</li>
            <li>
              Fonts, some script libraries and images added by link are loaded from third-party servers,
              which receive standard technical details such as your IP address.
            </li>
          </ul>

          <h3>Hosting</h3>
          <p>
            Our website is hosted on Vercel, which may process technical information such as your IP
            address, browser type and requested page in order to deliver and protect the site.
          </p>

          <h3>Local Storage</h3>
          <p>We use your browser's Local Storage to save:</p>
          <ul>
            <li>Theme preference (Dark/Light mode)</li>
            <li>Language preference (English/Malayalam)</li>
            <li>Notes you write in Quick Notes, which stay on your device</li>
          </ul>

          <h3>Analytics</h3>
          <p>
            We use Google Analytics to measure visits and improve the site. It uses cookies and collects
            information such as pages viewed, device and browser type, and approximate location.
          </p>

          <h3>Advertising</h3>
          <p>We use Google AdSense to display advertisements.</p>
          <ul>
            <li>
              Third-party vendors, including Google, use cookies to serve ads based on your prior visits
              to this website or other websites.
            </li>
            <li>
              Google's advertising cookies enable it and its partners to serve ads to you based on your
              visits to this site and/or other sites on the Internet.
            </li>
            <li>
              Third-party vendors and ad networks may also use cookies, web beacons, IP addresses or
              similar technologies to deliver and measure ads.
            </li>
          </ul>

          <h3>Your Choices</h3>
          <ul>
            <li>
              Opt out of personalised advertising in{" "}
              <ExternalLink href="https://adssettings.google.com">Google Ads Settings</ExternalLink>.
            </li>
            <li>
              Opt out of some third-party vendors' cookies for personalised advertising at{" "}
              <ExternalLink href="https://www.aboutads.info">aboutads.info</ExternalLink>.
            </li>
            <li>
              Learn{" "}
              <ExternalLink href="https://policies.google.com/technologies/partner-sites">
                how Google uses information from sites that use its services
              </ExternalLink>
              .
            </li>
            <li>You can block or delete cookies in your browser settings.</li>
          </ul>

          <h3>Contact</h3>
          <p>
            For questions about this policy or your privacy, write to{" "}
            <a href="mailto:pockettoolskit@gmail.com" className="text-primary underline">
              pockettoolskit@gmail.com
            </a>
            .
          </p>

          <h3>Changes to This Policy</h3>
          <p>We may update this policy from time to time. The date above shows the latest revision.</p>
        </div>
      </motion.div>
    </div>
  );
}
