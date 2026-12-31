export interface GuideSection {
  heading: string;
  /** A string is a paragraph. A list of strings is a bullet list. */
  body: (string | string[])[];
}

export const guides: Record<string, GuideSection[]> = {
  "reduce-photo-size-for-online-forms": [
    { heading: "Why forms reject photos", body: [
      "A phone photo is often 3 to 8 MB, while an application form may accept only 50 KB or 200 KB. The limit is there so that thousands of applications can be stored and opened quickly. The form usually checks two separate things: the file size in KB, and the width and height in pixels. Read both before you start, because fixing one does not always fix the other.",
    ] },
    { heading: "Crop before you compress", body: [
      "Most of a photo's size comes from the number of pixels in it. If the form wants a face photo, crop away the wall, the chair and everything else first. A cropped picture has fewer pixels, so it needs much less compression and the face stays sharper. Your phone's gallery app can do this.",
      "For a signature, write with a dark pen on plain white paper, photograph it in daylight and crop close to the ink. Plain areas compress very well, so a signature can become very small and still look clear.",
    ] },
    { heading: "Compress in steps", body: [
      "Start with the lightest setting that might work, not the strongest one.",
      [
        "Try High Quality and look at the new file size.",
        "If it is still above the limit, start again from the original and choose Medium.",
        "Use Low only when the limit is very small. It also reduces the dimensions, so check them against the form.",
      ],
      "Always go back to the original for each attempt. Compressing a file that is already compressed adds new damage on top of the old.",
    ] },
    { heading: "Check before you upload", body: [
      "Open the finished file and zoom in. Eyes, printed names and signature lines should be easy to make out. Then confirm the file type: a form that asks for JPG may refuse a PNG even when the size is right. Keep the original photo as well, since another form will probably ask for a different size.",
    ] },
  ],
  "jpg-png-or-webp": [
    { heading: "The short answer", body: [
      [
        "Photo to send or upload: JPG.",
        "Logo, screenshot or anything with a transparent background: PNG.",
        "Picture for your own website: WebP.",
      ],
      "The reasons are worth knowing, because they explain why a picture sometimes looks worse, or grows larger, after converting it.",
    ] },
    { heading: "JPG: made for photographs", body: [
      "JPG makes files small by throwing away detail that eyes rarely notice. In a photo of a beach or a face the loss is hard to see. Around sharp edges, such as black text on white, it can leave faint smudges. JPG cannot store transparency, so a transparent area must be filled with a solid colour.",
    ] },
    { heading: "PNG: exact and transparent", body: [
      "PNG keeps every pixel as it was, and it supports transparent backgrounds. That makes it a good choice for logos, diagrams and screenshots with text. The price is size: a photograph saved as PNG can be several times larger than the same photograph as JPG, with no visible benefit.",
    ] },
    { heading: "WebP: small files for the web", body: [
      "WebP can do both jobs. It has a mode that discards some detail and a mode that keeps everything, and it supports transparency. Files are usually smaller than a similar JPG, which helps a page open faster on mobile data. All current major browsers show WebP, but some older programs, printers and government forms do not accept it, so it is safer to send JPG or PNG to other people.",
    ] },
    { heading: "What converting cannot do", body: [
      "Changing a blurry JPG into PNG does not bring back lost detail. It only stores the blur exactly, in a larger file. Converting also does not remove a white background; that needs an editing tool. When you have a choice, convert from the best original you own, and do it once.",
    ] },
  ],
  "phone-photos-to-clean-pdf": [
    { heading: "A good PDF starts with a good photo", body: [
      "When a scanner is not available, a phone camera is enough for most applications and records. The part that decides whether the result is readable is the photo itself, so spend a minute there.",
      [
        "Lay the page flat on a dark, plain surface so that its edges stand out.",
        "Use daylight from a window. Keep your hand and phone from casting a shadow on the paper.",
        "Hold the phone directly above the page, not at an angle, so the lines stay straight.",
        "Turn the flash off for glossy or laminated papers. It leaves a white patch over the text.",
        "Tap on the text to focus, then wait a moment before taking the picture.",
      ],
    ] },
    { heading: "Crop and rotate first", body: [
      "Trim each photo to the edge of the paper and turn it the right way up in your gallery app. A page that is cropped well fills the PDF page, so the text appears larger when somebody opens it.",
    ] },
    { heading: "Add the pages in order", body: [
      "Our Images to PDF tool puts each picture on its own page, in the order you add them. If you select many photos together, your phone may hand them over in an unexpected order, so look at the page numbers in the preview before you download. For two-sided documents, add the front and then the back of each sheet.",
    ] },
    { heading: "Keep the file a sensible size", body: [
      "Ten full-size photos can produce a very large PDF. If the form or email has a limit, compress the pictures first with the Medium setting and then build the PDF. If you already have separate PDF files, for example a filled form and its certificates, join them with the PDF Merger instead of taking new photos.",
    ] },
    { heading: "Final check", body: [
      "Open the PDF and read a line of the smallest print on every page. Give the file a clear name, such as Income-Certificate.pdf. The person receiving it may have hundreds of files called document.pdf.",
    ] },
  ],
  "share-id-copies-safely": [
    { heading: "Why a plain copy is a risk", body: [
      "Hotels, rental agents, phone shops and employers often ask for a copy of an identity card. Once you send it, you cannot control where it is stored or forwarded. A clear copy that shows everything can be misused in your name. The aim is simple: share only what is needed, with a copy that is awkward to reuse.",
    ] },
    { heading: "First, ask what they need", body: [
      "Sometimes showing the original is enough and no copy is needed. Sometimes only your name and photo matter, not the full number. Asking is normal, and the answer tells you what you may hide. Some organisations do need the full details, so check before you mask a copy for an official process.",
    ] },
    { heading: "What to hide", body: [
      [
        "Part of the identity number. For Aadhaar, the usual masked form shows only the last four digits.",
        "The QR code, which can hold personal details even when the printed number is covered.",
        "Your address, date of birth and parents' names, when they are not required.",
        "The back of the card, if only the front was asked for.",
      ],
      "For Aadhaar, UIDAI lets you download an official masked version. Where that is accepted, it is a better choice than a photo you have edited yourself.",
    ] },
    { heading: "Cover it properly", body: [
      "Use solid black boxes. Blur, light scribbles and a semi-transparent marker can sometimes be read through. Save the result as a new picture, open it and zoom in to confirm that nothing shows at the edges of the boxes. Our masking tool has an automatic option, but it only places a box where the number usually is. It does not read your card, so always check it yourself.",
    ] },
    { heading: "Write the purpose on the copy", body: [
      "Across a printed copy, write who it is for, why, and the date, for example: For room rent at ABC Lodge only, 5 January 2027. Let the writing cross part of the card without covering what they need to read. It does not make misuse impossible, but it makes the copy much harder to reuse elsewhere.",
      "Afterwards, delete the photos from your chat and gallery if you no longer need them, and never send one-time passwords along with a document.",
    ] },
  ],
  "upi-qr-code-for-small-shops": [
    { heading: "What the QR code contains", body: [
      "A UPI QR code is a payment address written as a picture. It holds your UPI ID, and it can also hold your name, an amount and a note. When a customer scans it, their own UPI app opens with those details filled in. The money moves between the banks. The code itself does not hold money or a password, so displaying it in public is normal.",
    ] },
    { heading: "Fixed amount or open amount", body: [
      "Leave the amount blank for a code that stays on the counter, because each bill is different. Fill it in when everyone pays the same, such as a ticket, a class fee or one particular invoice. The note is useful for matching payments later, for example Invoice 123.",
    ] },
    { heading: "Test before you print", body: [
      [
        "Scan the code with a phone that uses a different UPI app from yours.",
        "Read the name shown on the screen. It should be the account holder you expect.",
        "Send one rupee and confirm that it reaches the right bank account.",
      ],
      "One wrong letter in a UPI ID could send money to a stranger, so do not skip this step.",
    ] },
    { heading: "Protect yourself at the counter", body: [
      "Check that a payment has arrived in your own app, bank message or sound box. A customer's screen is not proof, because payment screenshots and fake success screens are easy to make.",
      "Look at your printed code regularly. Dishonest people have been known to paste their own QR sticker over a shop's code. Laminating the print and scanning it yourself now and then is a simple habit.",
      "Remember that you enter your UPI PIN only to send money. If anyone says you must scan a code or enter your PIN to receive a payment or a refund, it is a trick.",
    ] },
    { heading: "For a growing business", body: [
      "A personal UPI ID is convenient when you are starting. As sales grow, ask your bank or payment app about a merchant account, which can offer separate records and may have different limits. An accountant can tell you how to record these payments for tax.",
    ] },
  ],
  "how-emi-works": [
    { heading: "One payment, two parts", body: [
      "EMI stands for equated monthly instalment. The amount stays the same every month, but what it pays for changes. One part covers the interest for that month. The rest reduces the loan itself, which is called the principal.",
      "Interest is charged on the balance still owed. At the beginning the balance is large, so interest takes a bigger share. As the balance falls, more of each EMI goes towards the principal. This is known as the reducing balance method.",
    ] },
    { heading: "A worked example", body: [
      "Take a loan of ₹5,00,000 at 10% a year for 5 years. The EMI comes to about ₹10,624.",
      [
        "The monthly interest rate is 10% divided by 12, or about 0.833%.",
        "Interest for the first month is about ₹4,167.",
        "So only about ₹6,457 of the first EMI reduces the loan.",
        "Over 60 months the total interest is about ₹1,37,411.",
      ],
    ] },
    { heading: "How the period changes the cost", body: [
      "Here is the same loan over three different periods:",
      [
        "3 years: EMI about ₹16,134, total interest about ₹80,809.",
        "5 years: EMI about ₹10,624, total interest about ₹1,37,411.",
        "7 years: EMI about ₹8,301, total interest about ₹1,97,250.",
      ],
      "A longer loan is easier each month but costs more overall. The right balance is an EMI you could still pay in a difficult month, over the shortest period that allows.",
    ] },
    { heading: "Compare offers fairly", body: [
      "Ask whether the quoted rate is flat or reducing. A flat rate charges interest on the full original amount for the whole period, even though you are paying it back, so a flat rate costs considerably more than a reducing rate with the same number.",
      "Then ask about processing fees, insurance and the charge for paying early. Two loans with the same EMI can differ by thousands of rupees once these are added.",
    ] },
    { heading: "Paying a little extra", body: [
      "An extra payment goes further in the early years, because it removes principal that would have collected interest for the rest of the loan. Check with your lender whether part payments are allowed, whether they are free, and whether they shorten the loan or lower the EMI. This guide is general information and not financial advice.",
    ] },
  ],
  "add-or-remove-gst": [
    { heading: "Two different questions", body: [
      "Most GST sums are one of two kinds. Either you have a price without tax and want the final bill, or you have a final bill and want to know how much of it is tax. They need different calculations, and mixing them up is a common billing mistake.",
    ] },
    { heading: "Adding GST", body: [
      "Multiply the price by the rate and add the result. For ₹1,000 at 18%, the tax is ₹180 and the bill is ₹1,180. For ₹500 at 5%, the tax is ₹25 and the bill is ₹525.",
    ] },
    { heading: "Taking GST out of an inclusive price", body: [
      "Suppose the bill of ₹1,180 already includes 18% GST. It is tempting to take 18% of ₹1,180, which gives ₹212.40. That is wrong, because the 18% was charged on the smaller price before tax.",
      "Instead, divide by 1.18. The answer is ₹1,000, so the tax is ₹180. For a 5% rate, divide by 1.05. The general rule is to divide the bill by 1 plus the rate.",
    ] },
    { heading: "CGST, SGST and IGST", body: [
      "For a sale within one state, the tax is shown in two equal halves: CGST for the central government and SGST for the state. On ₹180 of tax, that is ₹90 each. In a union territory without its own legislature, UTGST takes the place of SGST. For a sale from one state to another, a single IGST line normally shows the full ₹180. The customer pays the same total in each case.",
    ] },
    { heading: "Where a discount fits", body: [
      "A discount shown on the bill is normally taken off before GST is worked out. For an item of ₹1,000 with 10% off and 18% GST, tax is charged on ₹900. That is ₹162, and the customer pays ₹1,062.",
    ] },
    { heading: "Check the rate first", body: [
      "Rates change. In September 2025 most goods and services in India moved to two main rates, 5% and 18%, with a higher rate for a small group of items. You may still need 12% or 28% to check an older bill. Confirm the current rate for your item on the official GST website or with a tax professional before you issue an invoice.",
    ] },
  ],
  "strong-passwords-you-can-manage": [
    { heading: "Length does most of the work", body: [
      "A password is guessed by trying many combinations, and every extra character multiplies the number of combinations. That is why a random password of 16 characters is far stronger than one of 8, even if the short one has a symbol in it. Swapping letters for look-alikes, such as P@ssw0rd, adds very little, because guessing programs try those swaps early.",
    ] },
    { heading: "The bigger danger is reuse", body: [
      "When a website is breached, criminals try the leaked email and password on other sites. If you use one password everywhere, a leak at a small forum can open your email. A different password for each account keeps the damage in one place.",
    ] },
    { heading: "You only need to remember a few", body: [
      "Nobody can remember fifty random passwords, so do not try. Use a password manager. Many phones and browsers already include one, and there are separate apps too. Let it store a random password for each site, and remember just two things yourself: your phone lock and the password for the manager or main email account.",
      "For those few, a phrase of four or five unrelated words is easier to type and recall than a jumble of symbols. Choose the words at random, not from a song, a film or your family's names.",
    ] },
    { heading: "Start with the important accounts", body: [
      [
        "Email first. Anyone who controls it can reset your other passwords.",
        "Next, banking and payment apps, then social media and shopping.",
        "Turn on two-step verification for each of these. An authenticator app or passkey is stronger than a code by SMS, but SMS is better than nothing.",
        "Save the backup codes somewhere safe and offline.",
      ],
    ] },
    { heading: "When to change a password", body: [
      "There is no need to change a strong, unique password every month. Change it when a service reports a breach, when you typed it on a page you now doubt, or when you shared it with someone. No bank or support worker needs your password or one-time code, so treat any request for one as a warning sign.",
    ] },
  ],
  "set-a-freelance-hourly-rate": [
    { heading: "Why a salary divided by hours is too low", body: [
      "A common first step is to take an old monthly salary and divide it by the hours in a month. This leaves out what an employer used to cover: equipment, software, internet, paid holidays and the quiet days between projects. It also assumes that a client pays for every hour you work, which is rarely true.",
    ] },
    { heading: "Count only billable hours", body: [
      "Writing proposals, answering messages, sending invoices and learning are real work, but nobody is billed for them. Someone who works 40 hours a week may be able to bill only 20 to 28. Track one ordinary week honestly and use that number.",
    ] },
    { heading: "Work backwards", body: [
      "Suppose you want ₹40,000 a month for yourself and your work costs ₹6,000 a month.",
      [
        "Together you need ₹46,000.",
        "To keep 10% aside for tax and slow months, divide by 0.90. That gives about ₹51,111.",
        "At 25 billable hours a week you have about 108 billable hours in a month.",
        "The rate comes to about ₹473 an hour.",
      ],
      "With 40 billable hours the same sum gives only about ₹296. That difference is the reason to be realistic about your time.",
    ] },
    { heading: "Compare with the market", body: [
      "The calculated figure is the least you can charge and still meet your needs. It is not automatically the right price. Ask other freelancers in your field what similar work earns. If the market pays more, charge more. If it pays less, look at faster ways of working, a narrower specialism or different clients before you cut your income.",
    ] },
    { heading: "Quoting a whole project", body: [
      "Many clients prefer one price. Estimate the hours for each part, multiply by your rate and add some time for changes, because there are nearly always some. Write down what is included, how many rounds of changes are covered and when payment is due. For a new client, asking for part of the payment in advance is a normal request.",
      "Review the rate once or twice a year, and whenever you are too busy to accept new work. A full diary is often a sign that the price can rise.",
    ] },
  ],
  "print-qr-codes-that-scan": [
    { heading: "Keep the content short", body: [
      "The more text a QR code holds, the smaller and more crowded its squares become. A short web address gives a simple pattern that cameras read easily, even from a poor print. If your link is very long, look for a shorter page address on your own site before you create the code.",
    ] },
    { heading: "Print it large enough", body: [
      "A useful rule of thumb is one tenth of the scanning distance. A code on a visiting card, scanned from about 20 cm, should be at least 2 cm wide. A poster read from 2 metres away needs a code of about 20 cm. When you are unsure, go larger.",
    ] },
    { heading: "Leave a clear margin", body: [
      "The empty border around a code helps the camera find where it begins. Keep a plain white space about four small squares wide on every side. Text, a photo or the edge of the paper touching the code is a frequent reason for a failed scan.",
    ] },
    { heading: "Choose colours carefully", body: [
      "Cameras look for dark squares on a light background. Black, navy, dark green or maroon on white all work. Yellow, light grey and pastel shades often fail. Avoid reversing it to white on black, since some scanner apps cannot read that.",
    ] },
    { heading: "Tell people what will happen", body: [
      "A code alone gives no reason to scan it. Add a few words, such as See today's menu or Save my contact. For safety, many people also like to see the web address printed below, and it helps anyone whose camera is not working.",
    ] },
    { heading: "Test the real print", body: [
      [
        "Scan the printed copy, not the picture on your computer screen.",
        "Try at least two phones, including an older one.",
        "Stand where your customer will stand, in the same light.",
        "Check for reflections if the print is laminated or behind glass.",
      ],
      "Finally, remember that an ordinary QR code cannot be edited after printing. If it points to a web page, keep that page alive, and change the page's content rather than its address.",
    ] },
  ],
};
