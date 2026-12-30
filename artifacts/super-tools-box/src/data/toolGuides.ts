/** Help text shown under each tool. Keep it in step with what the tool really does. */
export interface ToolGuide {
  about: string[];
  faqs: [question: string, answer: string][];
}

export const toolGuides: Record<string, ToolGuide> = {
  "img-comp": {
    about: [
      "Large photos are slow to email, upload and publish. This compressor re-saves a picture as a smaller JPEG inside your browser and shows the original and the result side by side, with both file sizes, so you can judge the trade-off before downloading.",
      "Pick High Quality when detail matters, Medium for web pages and chat, and Low when the smallest file is more important than sharpness. Medium and Low also limit the longest side of the picture to 1600 and 900 pixels. How much space you save depends on the photo: busy, detailed images usually shrink less than plain ones.",
    ],
    faqs: [
      ["Why did my PNG lose its transparency?", "The output is always JPEG, which has no transparency. Use the Image Format Converter and choose PNG or WebP if you need a transparent background."],
      ["Should I keep the original?", "Yes. JPEG compression discards detail permanently, so keep your original file and compress a copy."],
    ],
  },
  "yt-thumb": {
    about: [
      "A thumbnail is the preview picture shown before a YouTube video plays. Paste a watch link or a youtu.be link and this tool finds the video ID and requests the largest preview image from YouTube. If the maximum resolution version does not exist, a smaller one is shown.",
      "Thumbnails belong to the people who made them. Use this for your own videos, or with the owner's permission. It is not affiliated with or endorsed by YouTube.",
    ],
    faqs: [
      ["Why is the image small or missing?", "YouTube does not create a maximum resolution thumbnail for every video, and private or deleted videos may have none."],
      ["Does it download the video?", "No. It only retrieves the preview image."],
    ],
  },
  "pdf-conv": {
    about: [
      "Turn photos of notes, receipts, certificates or forms into one PDF. Each picture becomes its own A4 page, scaled to fit without stretching, in the order you added them.",
      "The PDF is built in your browser. Images are saved as JPEG inside the document to keep the file size reasonable, so very fine text is easiest to read when the original photo is sharp and well lit.",
    ],
    faqs: [
      ["Can I change the page order?", "Remove images and add them again in the order you want."],
      ["Which image types work?", "JPG, PNG and WebP."],
    ],
  },
  "pass-gen": {
    about: [
      "A strong password is long, random and used for only one account. This generator picks characters using your browser's cryptographic random number generator, with a length from 6 to 64 and your choice of upper case, lower case, numbers and symbols.",
      "For important accounts, use at least 16 characters and store them in a password manager. Turn on two-step verification wherever it is offered. The strength bar is a simple guide based on length and character types, not a guarantee.",
    ],
    faqs: [
      ["Is my password saved by this page?", "No. It is created on your device and disappears when you leave the page unless you copy it."],
      ["Why use a different password everywhere?", "If one website is breached, reused passwords let attackers try the same login on your other accounts."],
    ],
  },
  "qr-code": {
    about: [
      "A QR code stores text, such as a web address, that a phone camera can read. Type your content, add an optional title and colour, and download a PNG for posters, menus or visiting cards.",
      "The Scanner tab reads a code with your camera or from a saved picture. Check the decoded address before opening it, because a QR code can point anywhere. Use a dark colour on the white background so that cameras can read it easily.",
    ],
    faqs: [
      ["Do these codes expire?", "No. The content is written into the code itself. A link inside it stops working only if that web page goes away."],
      ["Why does the camera not open?", "Your browser needs camera permission. You can upload a picture of the code instead."],
    ],
  },
  "unit-conv": {
    about: [
      "Convert length, weight, temperature and area. Choose a category, pick the units to convert from and to, and type a value; the answer updates immediately.",
      "Example: 5 kilometers is about 3.11 miles, and 37 degrees Celsius is 98.6 degrees Fahrenheit. For land records, check which local unit and definition your document uses, because traditional units differ between regions.",
    ],
    faqs: [
      ["How is temperature converted?", "Fahrenheit is Celsius multiplied by 9/5, plus 32. Kelvin is Celsius plus 273.15."],
      ["Are results rounded?", "Yes. Results are limited to a few decimal places for readability."],
    ],
  },
  "fin-calc": {
    about: [
      "An EMI is the fixed amount you pay every month to repay a loan. It depends on the amount borrowed, the interest rate and the number of months. This calculator uses the standard reducing balance formula and also shows total interest and total payment.",
      "Example: ₹1,00,000 at 10.5% a year for 5 years gives an EMI of about ₹2,149 and about ₹28,963 in interest. A longer term lowers the monthly payment but usually raises the total interest.",
    ],
    faqs: [
      ["Will my bank's figure be the same?", "It may differ. Lenders can add processing fees, insurance or a different calculation date. Confirm the terms with your lender."],
      ["Is this financial advice?", "No. It is an estimate to help you compare options."],
    ],
  },
  "text-cnt": {
    about: [
      "Count words, characters, characters without spaces and lines as you type or paste. This helps with essays, job applications, captions and any field with a length limit.",
      "You can also change the whole text to upper case, lower case, title case, sentence case or alternating case. Case changes apply to languages that have upper and lower case letters; Malayalam text is counted but has no case to change.",
    ],
    faqs: [
      ["How are words counted?", "Words are groups of characters separated by spaces or line breaks."],
      ["Can I undo a case change?", "Keep a copy of your original text before converting if you may need it again."],
    ],
  },
  "age-calc": {
    about: [
      "Find an exact age in years, months and days from a date of birth, along with total months and total days lived. By default the age is worked out up to today.",
      "Change the second date to check your age on a particular day, for example the cut-off date in an exam, job or admission notice.",
    ],
    faqs: [
      ["What if I was born on 29 February?", "The calculation follows the calendar, but official rules for leap day birthdays vary. Check the rule of the organisation asking."],
      ["Why is no result shown?", "The date of birth must be on or before the comparison date."],
    ],
  },
  "speed-tst": {
    about: [
      "Please note: this page is a visual demonstration. It does not measure your internet connection. The download speed and ping shown are randomly generated and should not be used to judge your network or to complain to a provider.",
      "For a real measurement, use a speed test that transfers data from a server, such as the one offered by your internet provider. Close other downloads first and test more than once.",
    ],
    faqs: [
      ["Are the numbers real?", "No. They are simulated."],
      ["What affects real speed?", "Signal strength, distance from the router, the number of connected devices and network congestion."],
    ],
  },
  "wa-chat": {
    about: [
      "Message someone on WhatsApp without adding them to your contacts. Choose the country code, enter the number, type an optional message and open the chat. The page builds a wa.me link, and WhatsApp handles the conversation.",
      "Only contact people who expect to hear from you. This site is not affiliated with WhatsApp.",
    ],
    faqs: [
      ["Do I need to type the country code in the number?", "No. Select it from the list and enter only the rest of the number."],
      ["Is the message sent automatically?", "No. It is filled in for you, and you press send in WhatsApp."],
    ],
  },
  "fancy-font": {
    about: [
      "Social media bios do not offer font choices, but Unicode contains many letter-like symbols. This tool swaps your letters for those symbols to give bold, italic, circled, small capital, upside down and other effects that you can copy and paste.",
      "These are symbols and not real fonts. Screen readers may read them badly or skip them, and some phones show empty boxes. Use them for short decoration, never for important information.",
    ],
    faqs: [
      ["Does it work with Malayalam?", "The effects are mainly for English letters. Other scripts usually stay unchanged or look odd."],
      ["Why can some apps not find my name?", "Search usually does not treat stylised symbols as ordinary letters."],
    ],
  },
  "tts": {
    about: [
      "Listen to typed or pasted text using the voices already installed on your device. Choose a voice and adjust speed and pitch. It is useful for proofreading, pronunciation practice and resting your eyes.",
      "The list of voices comes from your browser and operating system, so it differs between phones and computers. Some voices are provided online by the browser maker and may send the text to that provider.",
    ],
    faqs: [
      ["Why is there no Malayalam voice?", "Your device may not have one installed. You can often add languages in the text-to-speech settings of your system."],
      ["Can I download the audio?", "No. This tool plays speech but does not create an audio file."],
    ],
  },
  "gst-calc": {
    about: [
      "Add GST to a price, or extract the GST already included in a price, with an optional discount applied first. The tax is also split equally into CGST and SGST, as used for sales within a state.",
      "Example: adding 18% to ₹1,000 gives ₹180 tax and a total of ₹1,180. GST rates are revised from time to time, so confirm the current rate for your goods or service with official sources before billing.",
    ],
    faqs: [
      ["How is tax extracted from an inclusive price?", "The price is divided by 1 plus the rate. The difference between the price and that base amount is the tax."],
      ["What about sales between states?", "Those normally attract IGST, which is a single amount equal to the total tax shown."],
    ],
  },
  "pdf-merge": {
    about: [
      "Combine two or more PDF files into one document, for example application forms and supporting certificates. Add your files, arrange them with the arrows and download the merged copy.",
      "Merging happens in your browser. Password-protected or damaged files may fail. Open the merged PDF and check every page before you submit it.",
    ],
    faqs: [
      ["Does merging reduce quality?", "Pages are copied into the new document rather than converted into pictures."],
      ["Will digital signatures stay valid?", "Do not rely on it. Changing a signed PDF usually invalidates the signature."],
    ],
  },
  "id-mask": {
    about: [
      "Before sharing a copy of an identity document, hide the details the receiver does not need. Open a photo of the document, drag to draw black boxes over numbers or addresses, and download the masked picture. The image is processed in your browser.",
      "Auto-Mask places a box where the number often appears on an Aadhaar card. It does not read the card, so the box can miss. Always zoom in and check the downloaded image before sharing it, including any QR code, which can also contain personal details. This tool is independent and not connected with UIDAI or any government body.",
    ],
    faqs: [
      ["Is a masked copy accepted everywhere?", "Not always. Ask the organisation what it requires. Official masked Aadhaar is available from UIDAI."],
      ["Is the original file changed?", "No. You download a new image."],
    ],
  },
  "upi-qr": {
    about: [
      "Create a payment QR code from a UPI ID, with an optional name, amount and note. Anyone can scan it with a UPI app, or you can copy the payment link.",
      "Check the UPI ID carefully, then scan the code yourself and confirm the payee name before printing or sharing it. You never need to enter a UPI PIN to receive money. This site does not process payments.",
    ],
    faqs: [
      ["Can this tool see my payments?", "No. Payments happen inside the payer's UPI app and your bank."],
      ["Should I set an amount?", "Set it for a fixed bill. Leave it blank if the payer decides the amount."],
    ],
  },
  "invoice": {
    about: [
      "Make a simple invoice with your name, the client's details, line items, a total and notes, then download it as a PDF. The invoice is generated in your browser and is not stored by this page, so save the file.",
      "This is a basic invoice and does not calculate tax. If you are GST registered, a tax invoice has extra requirements such as your GSTIN and tax breakup; check the rules or ask an accountant.",
    ],
    faqs: [
      ["Can I add several items?", "Yes. Use Add Line Item for each product or service."],
      ["What should the notes contain?", "Payment terms, due date and how to pay are useful."],
    ],
  },
  "fl-rate": {
    about: [
      "Work out an hourly rate from the income you want, your monthly business expenses, a buffer for tax and savings, and the hours you can actually bill each week.",
      "Example: ₹50,000 income, ₹5,000 expenses, a 10% buffer and 30 billable hours a week give about ₹471 an hour. Enter only billable hours; finding clients, meetings and revisions also take time.",
    ],
    faqs: [
      ["Is this the rate I must charge?", "No. Treat it as a starting point and compare it with your experience, market and project risk."],
      ["Does it calculate my tax?", "No. The percentage is a buffer that you choose."],
    ],
  },
  "img-conv": {
    about: [
      "Convert a picture to WebP, PNG or JPG in your browser. WebP files are usually small and suit websites, PNG keeps sharp edges and transparency, and JPG works almost everywhere for photos.",
      "The quality slider affects JPG and WebP. Converting a low quality picture to PNG will not restore lost detail. Animated images become a single still frame.",
    ],
    faqs: [
      ["What happens to transparent areas in JPG?", "JPG cannot store transparency, so those areas are filled with a solid colour."],
      ["Does conversion keep the dimensions?", "Yes. Width and height stay the same."],
    ],
  },
  "data-est": {
    about: [
      "Enter the mobile data you have left to see roughly how long you can spend on video, music and calls. The tool divides your balance by a typical hourly data use for each activity.",
      "Example: at about 500 MB an hour for 720p video, 1 GB lasts around 2 hours. Real use changes with video quality, app settings and background updates, so keep a margin.",
    ],
    faqs: [
      ["Why does my data finish sooner?", "Automatic HD quality, autoplay, cloud backups and app updates all use data."],
      ["How can I save data?", "Lower the video quality, turn on your phone's data saver and download on Wi-Fi."],
    ],
  },
  "pct-calc": {
    about: [
      "Four everyday percentage calculations in one place: a discounted price, a marked-up selling price, a percentage of a number, and what percentage one number is of another.",
      "Examples: 20% off ₹1,000 is ₹800. A 30% markup on a ₹500 cost is ₹650. 200 out of 800 is 25%.",
    ],
    faqs: [
      ["Is markup the same as profit margin?", "No. Markup is measured against cost, while margin is measured against the selling price."],
      ["Do two 10% discounts equal 20%?", "No. Applied one after the other they equal 19%."],
    ],
  },
  "quick-note": {
    about: [
      "A plain notepad for lists and ideas. What you type is saved automatically in this browser's local storage, and you can copy it or download it as a text file.",
      "Notes do not sync between devices. Clearing browser data or using private browsing can delete them, so download anything important. Do not keep passwords here, especially on a shared computer.",
    ],
    faqs: [
      ["Can I read my notes on another phone?", "No. Download or copy them and move them yourself."],
      ["Does it need an account?", "No."],
    ],
  },
  "date-diff": {
    about: [
      "Count the days between two dates, with weeks, approximate months and years, and Monday to Friday working days. Useful for notice periods, project plans and countdowns.",
      "The total is the gap between the two dates, while the working day count includes both the start and end dates, so for short ranges compare the figures carefully. Public holidays are not excluded.",
    ],
    faqs: [
      ["Why are months approximate?", "Months have different lengths, so an average length is used."],
      ["Does the order of dates matter?", "No. The difference is calculated either way."],
    ],
  },
  "bio-link": {
    about: [
      "Make one shareable card with your name, a short description, contact buttons, social links and UPI details, for your social media bio.",
      "Your details are stored inside the link itself, not in an account. Anyone with the link can read them, and they may appear in hosting or analytics records, so include only what you are happy to make public. To change the card, generate a new link and replace the old one.",
    ],
    faqs: [
      ["Can I delete a link after sharing it?", "No. Copies of the link keep working, which is why you should not include private information."],
      ["How do I add a photo?", "Paste the web address of an image that is already online."],
    ],
  },
  "food-spin": {
    about: [
      "When nobody can decide what to eat, spin the wheel. It starts with popular dishes, and you can remove them or add your own before spinning.",
      "Each dish on the wheel has the same chance of being picked. Check allergies and dietary needs before agreeing to follow the result.",
    ],
    faqs: [
      ["Can one dish have a higher chance?", "Every entry is equal, and the same name cannot be added twice."],
      ["Are my dishes saved?", "The list is meant for the current visit."],
    ],
  },
  "bill-wheel": {
    about: [
      "Pick someone at random to pay for tea, wash the dishes or take on a chore. Enter at least two names separated by commas, choose a scenario and spin.",
      "Each name has an equal chance, so agree on the rules before the spin. It is meant for friendly fun and not for gambling or serious disputes.",
    ],
    faqs: [
      ["Can I share the result?", "Yes. Copy it or send it through WhatsApp."],
      ["Can the same person be picked twice in a row?", "Yes. Each spin is independent."],
    ],
  },
  "flag-score": {
    about: [
      "A light-hearted checklist. Select the habits that fit a person, and the card shows the share of positive and warning traits you chose.",
      "This is entertainment, not a psychological assessment, and it should not be used to judge or shame anyone. Share a card about another person only if they are comfortable with it. If someone makes you feel unsafe, speak to a person you trust or a professional.",
    ],
    faqs: [
      ["How is the percentage calculated?", "It is the number of selected traits of each colour divided by all selected traits."],
      ["What does yellow mean?", "You selected equal numbers of both."],
    ],
  },
  "ott-calc": {
    about: [
      "See how long a series will take from the number of episodes and their average length, and how much time faster playback would save.",
      "Example: 62 episodes of 47 minutes is about 2 days and 34 minutes of viewing. At 1.5x it is about 1 day, 8 hours and 23 minutes. Quick-fill figures for popular shows are approximate.",
    ],
    faqs: [
      ["Are intros and credits counted?", "Only the episode length you enter is counted."],
      ["Does every app support faster playback?", "No. Available speeds depend on the streaming app and device."],
    ],
  },
  "hacker": {
    about: [
      "This is a pretend hacker screen for harmless jokes and short videos. The scrolling text, scans and access messages are animations written in advance. Nothing is hacked and no device, account or file is accessed.",
      "Use it only on friends who will find it funny, tell them straight away that it is a prank, and never use it to frighten, threaten or ask anyone for money, passwords or codes. Impersonating police or officials is not acceptable.",
    ],
    faqs: [
      ["Can this hack a phone?", "No. It is only an animation."],
      ["What if someone is using a screen like this to scare me?", "Do not pay or share any code. In India you can report cyber fraud on the 1930 helpline or at cybercrime.gov.in."],
    ],
  },
  "tap-speed": {
    about: [
      "Test how quickly you can tap for 30 or 60 seconds. At the end you get your total taps and average taps per second, with a score card to download.",
      "Compare scores only when the duration and device are the same, because touch screens and mice behave differently. Take a break if your fingers or wrist hurt.",
    ],
    faqs: [
      ["How is the average worked out?", "Total taps are divided by the number of seconds."],
      ["Are scores ranked online?", "No. There is no leaderboard."],
    ],
  },
};
