/** Names and summaries of the guides. The text of each one is in guides.ts. */
export interface GuideInfo {
  slug: string;
  title: string;
  description: string;
  toolId: string;
}

export const guideList: GuideInfo[] = [
  { slug: "reduce-photo-size-for-online-forms", toolId: "img-comp", title: "How to Reduce a Photo's Size for an Online Form", description: "Meet a KB limit without ruining the picture: crop first, then compress, then check the result." },
  { slug: "jpg-png-or-webp", toolId: "img-conv", title: "JPG, PNG or WebP: Which Image Format Should You Use?", description: "A plain comparison of three common image formats, with a quick rule for photos, logos and websites." },
  { slug: "phone-photos-to-clean-pdf", toolId: "pdf-conv", title: "Turn Phone Photos of Documents into a Clean PDF", description: "How to photograph papers so that they are easy to read, then combine the pages into one PDF." },
  { slug: "share-id-copies-safely", toolId: "id-mask", title: "How to Share a Copy of Your ID More Safely", description: "What to hide, what to write on the copy and what to check before you send an identity document." },
  { slug: "upi-qr-code-for-small-shops", toolId: "upi-qr", title: "Using a UPI QR Code in a Small Shop", description: "Set up a payment QR code, test it, and avoid the common tricks played on shopkeepers." },
  { slug: "how-emi-works", toolId: "fin-calc", title: "How a Loan EMI Works, with a Worked Example", description: "Why early EMIs carry the most interest, and how the loan period changes the total you pay." },
  { slug: "add-or-remove-gst", toolId: "gst-calc", title: "How to Add GST to a Price or Take It Out", description: "The two GST calculations, the mistake people often make with inclusive prices, and CGST, SGST and IGST." },
  { slug: "strong-passwords-you-can-manage", toolId: "pass-gen", title: "Strong Passwords You Can Actually Manage", description: "Why length matters, why reuse is risky, and a simple routine for looking after many accounts." },
  { slug: "set-a-freelance-hourly-rate", toolId: "fl-rate", title: "How to Set a Freelance Hourly Rate", description: "Work backwards from the income you need, counting only the hours that clients pay for." },
  { slug: "print-qr-codes-that-scan", toolId: "qr-code", title: "Printing QR Codes That Scan the First Time", description: "Size, colour, margin and testing tips for QR codes on posters, menus and visiting cards." },
];
