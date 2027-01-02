import { useState } from "react";
import { ToolLayout } from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Copy, RefreshCw, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type Options = { uppercase: boolean; lowercase: boolean; numbers: boolean; symbols: boolean };

const selectedSets = (options: Options) => [
  options.uppercase ? "ABCDEFGHIJKLMNOPQRSTUVWXYZ" : "",
  options.lowercase ? "abcdefghijklmnopqrstuvwxyz" : "",
  options.numbers ? "0123456789" : "",
  options.symbols ? "!@#$%^&*()_+~`|}{[]:;?><,./-=" : "",
].filter(Boolean);

function createPassword(length: number, options: Options) {
  const sets = selectedSets(options);
  const charset = sets.join("");
  if (!charset) return "";

  let password = "";
  // Repeat until every selected type appears, because many sites insist on it.
  do {
    const array = new Uint32Array(length);
    window.crypto.getRandomValues(array);
    password = Array.from(array, (value) => charset[value % charset.length]).join("");
  } while (!sets.every((set) => [...password].some((char) => set.includes(char))));
  return password;
}

const DEFAULT_LENGTH = 16;
const DEFAULT_OPTIONS: Options = { uppercase: true, lowercase: true, numbers: true, symbols: true };

export default function PasswordGenerator() {
  const [length, setLength] = useState([DEFAULT_LENGTH]);
  const [options, setOptions] = useState(DEFAULT_OPTIONS);
  // Ready on the very first screen. The page is also built ahead of time, where no password is made.
  const [password, setPassword] = useState(() =>
    typeof window === "undefined" ? "" : createPassword(DEFAULT_LENGTH, DEFAULT_OPTIONS),
  );
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const generate = (newLength: number, newOptions: Options) => {
    setPassword(createPassword(newLength, newOptions));
    setCopied(false);
  };

  const changeLength = (value: number[]) => {
    setLength(value);
    generate(value[0], options);
  };

  const changeOption = (key: keyof Options, on: boolean) => {
    const next = { ...options, [key]: on };
    setOptions(next);
    generate(length[0], next);
  };

  const noneSelected = selectedSets(options).length === 0;

  const copyToClipboard = async () => {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      toast({
        title: "Copied!",
        description: "Password copied to clipboard.",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  // Bits of randomness: length times log2 of the number of possible characters
  const bits = password ? password.length * Math.log2(selectedSets(options).join("").length || 1) : 0;
  const strength = [45, 60, 75, 95].filter((limit) => bits >= limit).length;
  const strengthColor = ["bg-red-500", "bg-orange-500", "bg-yellow-500", "bg-emerald-500", "bg-emerald-600"][strength];
  const strengthLabel = ["Weak", "Fair", "Good", "Strong", "Very Strong"][strength];

  return (
    <ToolLayout toolId="pass-gen" 
      instructions={
        <ul className="list-disc pl-5">
          <li>Select the desired length for your password (6-64 characters).</li>
          <li>Toggle character types to include (uppercase, lowercase, numbers, symbols).</li>
          <li>Click 'New' to generate another password with the same settings.</li>
          <li>Click 'Copy' to copy the password securely to your clipboard.</li>
        </ul>
      }
    >
      <div className="space-y-8">
        <div className="bg-muted border p-4 sm:p-6 rounded-2xl shadow-inner flex flex-col sm:flex-row items-center gap-4">
          <div className="flex-1 w-full min-h-[48px] flex items-center justify-center text-center font-mono text-xl sm:text-2xl md:text-3xl break-all sm:tracking-wider select-all">
            {password || (
              <span className="text-base text-muted-foreground tracking-normal font-sans">
                {noneSelected ? "Turn on at least one option below" : "Creating your password…"}
              </span>
            )}
          </div>
          <div className="flex gap-2 shrink-0">
            <Button variant="outline" onClick={() => generate(length[0], options)} title="Regenerate" disabled={noneSelected} className="gap-2">
              <RefreshCw className="h-4 w-4" /> New
            </Button>
            <Button onClick={copyToClipboard} disabled={!password} className={copied ? "gap-2 bg-emerald-700 hover:bg-emerald-800 text-white" : "gap-2"}>
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied!" : "Copy"}
            </Button>
          </div>
        </div>

        {password && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-medium text-muted-foreground">Password Strength</span>
              <span className={`font-bold ${strength > 2 ? 'text-emerald-500' : 'text-orange-500'}`}>{strengthLabel}</span>
            </div>
            <div className="flex gap-1 h-2">
              {[0, 1, 2, 3, 4].map(level => (
                <div 
                  key={level} 
                  className={`flex-1 rounded-full ${level <= strength ? strengthColor : 'bg-muted'}`}
                />
              ))}
            </div>
          </div>
        )}

        <div className="space-y-6 pt-6 border-t">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Label className="text-base font-medium">Password Length</Label>
              <span className="text-lg font-bold bg-muted px-3 py-1 rounded-md">{length[0]}</span>
            </div>
            <Slider 
              value={length} 
              aria-label="Password length"
              onValueChange={changeLength} 
              max={64} 
              min={6} 
              step={1}
              className="py-4"
            />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            <div className="flex items-center justify-between p-4 rounded-xl border bg-card shadow-sm">
              <Label htmlFor="uppercase" className="text-base cursor-pointer">Uppercase (A-Z)</Label>
              <Switch 
                id="uppercase" 
                checked={options.uppercase} 
                onCheckedChange={(c) => changeOption("uppercase", c)} 
              />
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl border bg-card shadow-sm">
              <Label htmlFor="lowercase" className="text-base cursor-pointer">Lowercase (a-z)</Label>
              <Switch 
                id="lowercase" 
                checked={options.lowercase} 
                onCheckedChange={(c) => changeOption("lowercase", c)} 
              />
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl border bg-card shadow-sm">
              <Label htmlFor="numbers" className="text-base cursor-pointer">Numbers (0-9)</Label>
              <Switch 
                id="numbers" 
                checked={options.numbers} 
                onCheckedChange={(c) => changeOption("numbers", c)} 
              />
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl border bg-card shadow-sm">
              <Label htmlFor="symbols" className="text-base cursor-pointer">Symbols (!@#)</Label>
              <Switch 
                id="symbols" 
                checked={options.symbols} 
                onCheckedChange={(c) => changeOption("symbols", c)} 
              />
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
