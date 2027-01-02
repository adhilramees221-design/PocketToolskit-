import { useState } from "react";
import { ToolLayout } from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Check, Copy, ExternalLink } from "lucide-react";

const COUNTRY_CODES = [
  { code: "91", name: "🇮🇳 India (+91)" },
  { code: "1", name: "🇺🇸 USA/Canada (+1)" },
  { code: "44", name: "🇬🇧 UK (+44)" },
  { code: "971", name: "🇦🇪 UAE (+971)" },
  { code: "966", name: "🇸🇦 Saudi Arabia (+966)" },
  { code: "60", name: "🇲🇾 Malaysia (+60)" },
  { code: "65", name: "🇸🇬 Singapore (+65)" },
  { code: "61", name: "🇦🇺 Australia (+61)" },
  { code: "49", name: "🇩🇪 Germany (+49)" },
  { code: "33", name: "🇫🇷 France (+33)" },
];

export default function WhatsAppChat() {
  const [countryCode, setCountryCode] = useState("91");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [copied, setCopied] = useState(false);

  // Accept "+91 98765 43210" and "098765 43210" as well as the plain number.
  const compact = phone.replace(/[^\d+]/g, "");
  const international = [`+${countryCode}`, `00${countryCode}`].find((prefix) => compact.startsWith(prefix));
  const digits = (international ? compact.slice(international.length) : compact)
    .replace(/\D/g, "")
    .replace(/^0+/, "");
  const link = `https://wa.me/${countryCode}${digits}${message.trim() ? `?text=${encodeURIComponent(message)}` : ""}`;

  const isValid = () => {
    if (digits.length < 6) {
      setError("Please enter a valid phone number.");
      return false;
    }
    setError("");
    return true;
  };

  const handleOpen = () => {
    if (isValid()) window.open(link, "_blank", "noopener");
  };

  const copyLink = async () => {
    if (!isValid()) return;
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("The link could not be copied. Please select it and copy it yourself.");
    }
  };

  return (
    <ToolLayout
      toolId="wa-chat"
      instructions={
        <ul className="list-disc pl-5">
          <li>Select country code and enter phone number (no need to save the contact).</li>
          <li>Optionally type a pre-filled message.</li>
          <li>Click "Open WhatsApp Chat" to start, or "Copy Link" to share the link.</li>
        </ul>
      }
    >
      <div className="max-w-md mx-auto space-y-6">
        <div className="space-y-2">
          <Label>Country</Label>
          <select
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value)}
            className="w-full h-11 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {COUNTRY_CODES.map((c) => (
              <option key={c.code} value={c.code}>{c.name}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="98765 43210"
            value={phone}
            onChange={(e) => { setPhone(e.target.value); setError(""); }}
            className="h-12 text-lg tracking-widest"
          />
          {error && <p className="text-sm text-destructive">{error}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="msg">Pre-filled Message <span className="text-muted-foreground font-normal">(optional)</span></Label>
          <textarea
            id="msg"
            rows={3}
            placeholder="Hi! I got your number from..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring resize-none"
          />
        </div>

        {digits && (
          <div className="space-y-2">
            <div className="text-xs text-muted-foreground bg-muted rounded-lg px-3 py-2 font-mono break-all">
              {link.replace("https://", "")}
            </div>
            <Button variant="outline" onClick={copyLink} className="w-full gap-2">
              {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied!" : "Copy Link"}
            </Button>
          </div>
        )}

        <Button onClick={handleOpen} size="lg" className="w-full gap-2 text-base font-semibold bg-[#25D366] hover:bg-[#1ebe5a] text-slate-950">
          <ExternalLink className="h-5 w-5" /> Open WhatsApp Chat
        </Button>
      </div>
    </ToolLayout>
  );
}
