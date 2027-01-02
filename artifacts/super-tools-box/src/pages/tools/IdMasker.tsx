import { useRef, useState } from "react";
import { ToolLayout } from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Upload, Download, Square, RotateCcw } from "lucide-react";

type Box = { x: number; y: number; w: number; h: number };

export default function IdMasker() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [fileError, setFileError] = useState("");
  const imgRef = useRef<HTMLImageElement | null>(null);
  const boxesRef = useRef<Box[]>([]);
  const draftRef = useRef<Box | null>(null);

  /** Draws the picture with every box, so a hidden part can never show again by accident. */
  const redraw = () => {
    const canvas = canvasRef.current;
    if (!canvas || !imgRef.current) return;
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(imgRef.current, 0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#000000";
    const boxes = draftRef.current ? [...boxesRef.current, draftRef.current] : boxesRef.current;
    boxes.forEach((box) => ctx.fillRect(box.x, box.y, box.w, box.h));
  };

  const loadImage = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        imgRef.current = img;
        const canvas = canvasRef.current!;
        const maxW = 640;
        const scale = img.width > maxW ? maxW / img.width : 1;
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        boxesRef.current = [];
        draftRef.current = null;
        redraw();
        setFileError("");
        setImgLoaded(true);
      };
      img.onerror = () => setFileError("This image could not be opened. Please try a JPG, PNG or WebP file.");
      img.src = e.target!.result as string;
    };
    reader.readAsDataURL(file);
  };

  const getCanvasPos = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!imgLoaded || !e.isPrimary) return;
    // Keep following the finger or mouse even when it leaves the picture.
    e.currentTarget.setPointerCapture(e.pointerId);
    draftRef.current = { ...getCanvasPos(e.clientX, e.clientY), w: 0, h: 0 };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const draft = draftRef.current;
    if (!draft || !e.isPrimary) return;
    const pos = getCanvasPos(e.clientX, e.clientY);
    draft.w = pos.x - draft.x;
    draft.h = pos.y - draft.y;
    redraw();
  };

  const onPointerEnd = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const draft = draftRef.current;
    if (!draft || !e.isPrimary) return;
    draftRef.current = null;
    // A plain tap is not a box.
    if (Math.abs(draft.w) > 3 && Math.abs(draft.h) > 3) boxesRef.current.push(draft);
    redraw();
  };

  const undo = () => {
    boxesRef.current.pop();
    redraw();
  };

  const addAutoMask = () => {
    const canvas = canvasRef.current!;
    // Aadhaar number area (bottom-center)
    boxesRef.current.push({
      x: canvas.width * 0.1,
      y: canvas.height * 0.63,
      w: canvas.width * 0.55,
      h: canvas.height * 0.13,
    });
    redraw();
  };

  const download = () => {
    const canvas = canvasRef.current!;
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "masked-id.png";
    a.click();
  };

  return (
    <ToolLayout
      toolId="id-mask"
      instructions={
        <ul className="list-disc pl-5 space-y-1">
          <li>Upload your Aadhaar, PAN, Passport, or Voter ID image.</li>
          <li><strong>Desktop:</strong> Click and drag on the image to draw a black redaction box.</li>
          <li><strong>Mobile:</strong> Touch and drag on the image to draw a blackout box.</li>
          <li>"Auto-Mask" covers the usual place of the Aadhaar number. Check that it covers yours.</li>
          <li>Use "Undo" to remove the last mask. Download to save. <strong>100% private — no server upload.</strong></li>
        </ul>
      }
    >
      <div className="space-y-5">
        <div
          className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:bg-muted/40 transition-colors"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) loadImage(f); }}
          onClick={() => document.getElementById("idFileInput")?.click()}
        >
          <Upload className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground font-medium">Click or drag &amp; drop your ID image here</p>
          <p className="text-xs text-muted-foreground mt-1">Aadhaar / PAN Card / Passport / Voter ID</p>
          <input id="idFileInput" type="file" accept="image/*" className="hidden"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) loadImage(f); }} />
        </div>

        {fileError && <p role="alert" className="text-sm text-destructive">{fileError}</p>}

        {imgLoaded && (
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={addAutoMask} className="gap-2">
              <Square className="h-4 w-4" /> Auto-Mask Number
            </Button>
            <Button variant="outline" onClick={undo} className="gap-2">
              <RotateCcw className="h-4 w-4" /> Undo
            </Button>
            <Button onClick={download} className="gap-2">
              <Download className="h-4 w-4" /> Download Masked Image
            </Button>
          </div>
        )}

        {imgLoaded && (
          <p className="text-xs text-muted-foreground">
            💡 <strong>Desktop:</strong> Click &amp; drag to draw boxes &nbsp;|&nbsp; <strong>Mobile:</strong> Touch &amp; drag to redact
          </p>
        )}

        <canvas
          ref={canvasRef}
          className={`max-w-full rounded-xl border shadow-sm touch-none ${imgLoaded ? "cursor-crosshair" : "hidden"}`}
          style={{ maxHeight: "500px" }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
        />
      </div>
    </ToolLayout>
  );
}
