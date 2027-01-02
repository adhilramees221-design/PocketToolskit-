import { useState } from "react";
import { indianAmount, todayIso } from "@/lib/format";
import { ToolLayout } from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Download, Plus, Trash2 } from "lucide-react";

interface LineItem {
  id: number;
  desc: string;
  qty: string;
  rate: string;
}

export default function InvoiceGenerator() {
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [yourName, setYourName] = useState("");
  const [invoiceNo, setInvoiceNo] = useState(`INV-${Date.now().toString().slice(-6)}`);
  const [date, setDate] = useState(todayIso());
  const [items, setItems] = useState<LineItem[]>([{ id: 1, desc: "", qty: "1", rate: "" }]);
  const [notes, setNotes] = useState("");
  const [taxPct, setTaxPct] = useState("");
  const [generating, setGenerating] = useState(false);

  const addItem = () => setItems((p) => [...p, { id: Date.now(), desc: "", qty: "1", rate: "" }]);
  const removeItem = (id: number) => setItems((p) => p.filter((i) => i.id !== id));
  const updateItem = (id: number, field: keyof LineItem, val: string) =>
    setItems((p) => p.map((i) => (i.id === id ? { ...i, [field]: val } : i)));

  // The built-in PDF fonts can only print Western European letters.
  const hasUnprintable = [yourName, clientName, clientEmail, invoiceNo, notes, ...items.map((i) => i.desc)]
    .some((value) => /[^\u0000-\u00ff]/.test(value));

  const round = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;
  const subtotal = round(items.reduce((s, i) => s + (parseFloat(i.qty) || 0) * (parseFloat(i.rate) || 0), 0));
  const taxRate = Math.min(100, Math.max(0, parseFloat(taxPct) || 0));
  const tax = round((subtotal * taxRate) / 100);
  const total = round(subtotal + tax);
  const fmt = (n: number) => "₹" + indianAmount(n);

  const generatePDF = async () => {
    setGenerating(true);
    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF();
      const margin = 20;
      let y = margin;

      doc.setFontSize(22);
      doc.setTextColor(79, 70, 229);
      doc.text("INVOICE", margin, y);
      doc.setTextColor(0, 0, 0);

      doc.setFontSize(10);
      doc.text(`Invoice No: ${invoiceNo}`, 140, y);
      y += 7;
      doc.text(`Date: ${date}`, 140, y);
      y += 15;

      doc.setFontSize(11);
      doc.setFont("helvetica", "bold");
      doc.text("From:", margin, y);
      doc.setFont("helvetica", "normal");
      doc.text(yourName || "Your Name / Business", margin + 15, y);
      y += 8;

      doc.setFont("helvetica", "bold");
      doc.text("Bill To:", margin, y);
      doc.setFont("helvetica", "normal");
      doc.text(clientName || "Client Name", margin + 20, y);
      if (clientEmail) { y += 6; doc.text(clientEmail, margin + 20, y); }
      y += 15;

      // Table header
      doc.setFillColor(237, 233, 254);
      doc.rect(margin, y, 170, 9, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.text("Description", margin + 2, y + 6);
      doc.text("Qty", 120, y + 6);
      doc.text("Rate (Rs)", 156, y + 6, { align: "right" });
      doc.text("Amount (Rs)", 188, y + 6, { align: "right" });
      y += 15;

      doc.setFont("helvetica", "normal");
      const nextPageIfNeeded = (height: number) => {
        if (y + height > 280) {
          doc.addPage();
          y = margin;
        }
      };
      items.forEach((item) => {
        const amt = (parseFloat(item.qty) || 0) * (parseFloat(item.rate) || 0);
        const lines: string[] = doc.splitTextToSize(item.desc || "-", 90);
        nextPageIfNeeded(lines.length * 5 + 5);
        doc.text(lines, margin + 2, y);
        doc.text(item.qty || "0", 122, y);
        doc.text(indianAmount(parseFloat(item.rate) || 0), 156, y, { align: "right" });
        doc.text(indianAmount(amt), 188, y, { align: "right" });
        y += lines.length * 5 + 3;
        doc.setDrawColor(220, 220, 220);
        doc.line(margin, y - 2, 190, y - 2);
        y += 3;
      });
      nextPageIfNeeded(taxRate > 0 ? 35 : 20);
      y += 5;
      // The built-in PDF fonts have no rupee sign.
      if (taxRate > 0) {
        doc.setFontSize(10);
        doc.text("Subtotal", 118, y);
        doc.text(`Rs. ${indianAmount(subtotal)}`, 188, y, { align: "right" });
        y += 6;
        doc.text(`GST / Tax (${taxRate}%)`, 118, y);
        doc.text(`Rs. ${indianAmount(tax)}`, 188, y, { align: "right" });
        y += 4;
      }
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.setFillColor(237, 233, 254);
      doc.rect(115, y, 75, 10, "F");
      doc.text(taxRate > 0 ? "Grand Total" : "Total", 118, y + 7);
      doc.text(`Rs. ${indianAmount(total)}`, 188, y + 7, { align: "right" });
      y += 20;

      if (notes) {
        doc.setFontSize(10);
        const lines: string[] = doc.splitTextToSize(notes, 170);
        nextPageIfNeeded(lines.length * 5 + 6);
        doc.text("Notes:", margin, y);
        doc.setFont("helvetica", "normal");
        doc.text(lines, margin, y + 6);
      }

      doc.save(`Invoice_${invoiceNo}.pdf`);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <ToolLayout
      toolId="invoice"
      instructions={
        <ul className="list-disc pl-5 space-y-1">
          <li>Fill in your name, client name, and line items.</li>
          <li>Add multiple items using "Add Line Item".</li>
          <li>Enter a GST / Tax % if you charge it. Leave it blank for an invoice without tax.</li>
          <li>Click "Download Invoice PDF". The PDF is made in your browser, and your details are not uploaded.</li>
        </ul>
      }
    >
      <div className="space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-4">
            <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">From (You)</h3>
            <div className="space-y-2">
              <Label htmlFor="yourName">Your Name / Business</Label>
              <Input id="yourName" placeholder="Your Name or Business" value={yourName} onChange={(e) => setYourName(e.target.value)} />
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Bill To (Client)</h3>
            <div className="space-y-2">
              <Label htmlFor="clientName">Client Name</Label>
              <Input id="clientName" placeholder="Client Name" value={clientName} onChange={(e) => setClientName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="clientEmail">Client Email (Optional)</Label>
              <Input id="clientEmail" type="email" placeholder="client@email.com" value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} />
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="invoiceNo">Invoice Number</Label>
            <Input id="invoiceNo" value={invoiceNo} onChange={(e) => setInvoiceNo(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="invoiceDate">Invoice Date</Label>
            <Input id="invoiceDate" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-semibold">Line Items</h3>
          <div className="space-y-2">
            {items.map((item) => (
              <div key={item.id} className="grid grid-cols-12 gap-2 items-center">
                <Input className="col-span-12 sm:col-span-6" placeholder="Item / Service description" value={item.desc} onChange={(e) => updateItem(item.id, "desc", e.target.value)} />
                <Input aria-label="Quantity" className="col-span-4 sm:col-span-2" type="number" min="1" placeholder="Qty" value={item.qty} onChange={(e) => updateItem(item.id, "qty", e.target.value)} />
                <Input aria-label="Rate" className="col-span-6 sm:col-span-3" type="number" min="0" placeholder="Rate (₹)" value={item.rate} onChange={(e) => updateItem(item.id, "rate", e.target.value)} />
                <Button variant="ghost" size="icon" aria-label="Remove item" className="col-span-2 sm:col-span-1" onClick={() => removeItem(item.id)} disabled={items.length === 1}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            ))}
          </div>
          <Button variant="outline" size="sm" onClick={addItem} className="gap-1">
            <Plus className="h-4 w-4" /> Add Line Item
          </Button>
        </div>

        <div className="space-y-2">
          <Label htmlFor="taxPct">GST / Tax % (Optional)</Label>
          <Input id="taxPct" type="number" min="0" max="100" step="any" inputMode="decimal" placeholder="e.g. 18 (leave blank for no tax)" value={taxPct} onChange={(e) => setTaxPct(e.target.value)} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="notes">Notes (Optional)</Label>
          <Input id="notes" placeholder="Payment terms, bank details, thank you message..." value={notes} onChange={(e) => setNotes(e.target.value)} />
        </div>

        <div className="p-4 bg-primary/10 rounded-xl space-y-2">
          {taxRate > 0 && (
            <>
              <div className="flex items-center justify-between gap-4">
                <span>Subtotal</span>
                <span className="font-semibold">{fmt(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-primary/20 pb-2">
                <span>GST / Tax ({taxRate}%)</span>
                <span className="font-semibold">{fmt(tax)}</span>
              </div>
            </>
          )}
          <div className="flex flex-wrap items-center justify-between gap-x-4">
            <span className="font-bold text-lg">{taxRate > 0 ? "Grand Total" : "Total Amount"}</span>
            <span className="font-bold text-2xl text-primary">{fmt(total)}</span>
          </div>
        </div>

        {hasUnprintable && (
          <p role="alert" className="text-sm rounded-lg bg-amber-500/10 border border-amber-500/30 px-3 py-2">
            The PDF can print English letters only. Please write Malayalam text, emoji and the ₹ sign in English.
          </p>
        )}

        <Button className="w-full gap-2" size="lg" onClick={generatePDF} disabled={generating}>
          <Download className="h-5 w-5" />
          {generating ? "Generating PDF..." : "Download Invoice PDF"}
        </Button>
      </div>
    </ToolLayout>
  );
}
