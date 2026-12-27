import { APP_URL, MOTOPHILE_MERCH_URL } from "./constants";

export const SITE_URL = "https://flatratemaster.com";
export const LAST_MODIFIED = "2026-12-27";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TradePageData {
  slug: string;
  name: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroSubhead: string;
  painPoints: { title: string; detail: string }[];
  workflowHighlights: { title: string; detail: string }[];
  faqs: FaqItem[];
  keywords: string[];
  extraSection?: {
    badge: string;
    heading: string;
    body: string;
    bullets: string[];
  };
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is Flat Rate Master and how does it work?",
    answer:
      "Flat Rate Master is a mobile-first, local-first web app (PWA) built by Motophile LLC for flat-rate technicians. You snap a photo of your paper Repair Order (RO) or log hours manually in seconds, track your current pay period privately on your phone, and audit your shop pay summary sheet line-by-line before payday so shorted or dropped hours never slip by. Pro also includes VIN-based AI Diagnostics and encrypted daily cloud backups.",
  },
  {
    question: "How much does Flat Rate Master cost?",
    answer:
      "Manual RO logging, searchable RO history, pay-period and private pay estimates, manual pay audit checkboxes, unpaid RO .txt export, manual JSON backup/restore, tool distributor links, and optional Harley-Davidson JTC labor time search are Free Forever. Flat Rate Master Pro is $7.99/month, $18.00/3 months ($6.00/mo), or $60.00/year ($5.00/mo). Every new account includes a 14-day free Pro trial with no credit card required — or a 30-day free Pro trial when signing up with a coworker or partner referral code.",
  },
  {
    question: "Do I need my shop or dealership's permission to use it?",
    answer:
      "No. Flat Rate Master runs independently on your own phone and does not connect to or require access from your shop's DMS or payroll software. Your repair orders are stored locally on your device first, completely separate from shop servers.",
  },
  {
    question: "How does the Photo Pay-Sheet Audit catch shorted hours?",
    answer:
      "At the end of your pay period, take one flat photo per page of your shop's printed or screen-displayed pay summary sheet (including any totals row). Flat Rate Master auto-rotates sideways pages, extracts each RO line with AI OCR, checks your numbers against your logged ROs, and flags every line as Match, Short-paid, Overpaid, Not in log (with 1-tap add), or Not on sheet so you can bring exact discrepancies to your service desk before payroll closes.",
  },
  {
    question: "Is my pay rate and RO history kept private and secure?",
    answer:
      "Yes. Your ROs, labor hours, and pay-rate settings live locally in your browser's IndexedDB on your phone first — working fast even with weak bay Wi-Fi. Dollar totals stay hidden on the Home screen until you tap the Flat Rate Master logo, so coworkers walking past your toolbox never see what you make. When Pro Cloud Backup is enabled, your backup archive is encrypted inside your browser with AES-256-GCM before upload. Sign-in uses Google or Apple SSO via Clerk, and billing is handled by Stripe.",
  },
  {
    question: "Which flat-rate trades does Flat Rate Master support?",
    answer:
      "Flat Rate Master works for any technician paid flat-rate hours, including Automotive & Dealership techs, Heavy-Duty Diesel & Fleet techs, Collision / Auto Body & Paint techs, Marine & RV techs, and Powersports techs. If you enable 'I work on Harley-Davidsons' in Settings, you also unlock a free 2000–2025 Harley-Davidson JTC labor time search covering 2,391 Warranty (WR) and Customer Pay (CP) operations.",
  },
  {
    question: "How do I install Flat Rate Master on iPhone or Android without an app store?",
    answer:
      "Flat Rate Master installs straight to your phone's home screen as a full-screen app with no App Store or Google Play download required. On iPhone or iPad, open app.flatratemaster.com in Safari, sign in with Apple or Google, then tap Share → Add to Home Screen → Add. On Android, open app.flatratemaster.com in Chrome, sign in with Google, then tap the 3-dot Menu → Install app (or Add to Home screen) → Install.",
  },
  {
    question: "How do referral rewards and the Tool Truck Partner Program work?",
    answer:
      "Every technician can share a personal referral code from Settings → Refer & Earn: invited coworkers get a 30-day free Pro trial (no card needed), and referring 3 paying techs in a calendar year earns 3 months of Pro free (6 paying techs earns 1 full year free). Tool truck reps (Snap-on, Matco, Mac, Cornwell), parts drivers, shop leads, and tech creators can apply for recurring cash commissions, printable QR flyers, and a ready-to-post social media kit at https://app.flatratemaster.com/partner/apply.",
  },
];

export const TRADE_PAGES: TradePageData[] = [
  {
    slug: "automotive",
    name: "Automotive & Dealership Technicians",
    shortName: "Automotive",
    metaTitle: "Flat-Rate Hours Tracker for Automotive & Dealership Techs",
    metaDescription:
      "Stop losing tenths on dealership pay sheets. Snap paper ROs in seconds, track warranty and customer-pay carryovers privately, and audit every paycheck line-by-line.",
    heroHeadline: "Built for Automotive & Dealership Flat-Rate Techs.",
    heroSubhead:
      "Track customer-pay, warranty, and internal ROs right in the bay. Catch carryover drops, cut warranty times, and missing multi-line ops before payroll locks.",
    painPoints: [
      {
        title: "Warranty time reductions",
        detail:
          "Warranty claims routinely get shaved down between advisor closeout and payroll posting without anyone telling the tech who turned the wrench.",
      },
      {
        title: "Carryover ROs falling through the cracks",
        detail:
          "Jobs waiting on backordered parts roll across pay periods. Without an independent unpaid RO log, a 0.0-hour carryover disappears two checks later.",
      },
      {
        title: "Multi-line ticket omissions",
        detail:
          "When an RO has A, B, C, and D lines, payroll sometimes posts the big job and drops the 0.3–0.6 hr diag or alignment add-on.",
      },
      {
        title: "Internal & recall splits",
        detail:
          "Split tickets between technicians or sublet lines frequently credit the wrong hour fraction unless verified line-by-line.",
      },
    ],
    workflowHighlights: [
      {
        title: "Multi-page Photo RO Scanner (Pro)",
        detail:
          "Snap up to 5 pages of a dealership repair order to capture RO #, customer, vehicle, VIN, advisor, events, and flat-rate hours in seconds.",
      },
      {
        title: "Line-by-Line Pay-Sheet Audit (Free & Pro)",
        detail:
          "Compare every logged RO against your shop's flag sheet and spot Match, Short-paid, Overpaid, Not in log, and Not on sheet discrepancies fast.",
      },
      {
        title: "Private Pay Estimates on the Floor (Free)",
        detail:
          "Home shows only RO counts and paid hours. Dollar estimates stay hidden until you tap the logo so you can show your screen privately.",
      },
      {
        title: "VIN AI Diagnostics & Recalls (Pro)",
        detail:
          "Decode any 17-character VIN with NHTSA recalls, TSB search, step-by-step test trees, recent RO import, and hands-free voice input.",
      },
    ],
    faqs: [
      {
        question: "Can I track warranty, customer-pay, and internal ROs separately?",
        answer:
          "Yes. Each Repair Order supports multiple Events (distinct jobs) and Labor Lines so you can log warranty ops, customer-pay repairs, and internal/reconditioning add-ons under the same RO number and verify every line on payday.",
      },
      {
        question: "Does Flat Rate Master work with CDK, Reynolds, Tekion, or Dealertrack pay sheets?",
        answer:
          "Yes. The Photo Pay-Sheet Audit reads printed or screen-captured pay summary sheets from any DMS, auto-rotates sideways pages, and reconciles each RO line against your personal log without requiring DMS integration.",
      },
      {
        question: "What happens if a coworker looks at my phone while I log an RO?",
        answer:
          "Your dollar pay rate and estimated paycheck stay hidden on the Home screen. Only RO counts and hours are visible unless you tap the Flat Rate Master logo to peek at your private Pay Estimate.",
      },
    ],
    keywords: [
      "automotive flat rate tracker",
      "dealership technician flag sheet audit",
      "auto mechanic repair order log",
      "warranty hours tracker app",
    ],
  },
  {
    slug: "diesel",
    name: "Heavy-Duty Diesel & Fleet Technicians",
    shortName: "Diesel",
    metaTitle: "Flat-Rate Tracker & Pay Audit for Diesel & Heavy-Duty Techs",
    metaDescription:
      "Track multi-line diesel warranty claims, carryover tickets, and heavy-duty flat-rate hours. Snap ROs in the bay and audit your pay sheet line-by-line.",
    heroHeadline: "Stop Losing Big-Ticket Diesel Hours to Pay-Sheet Mistakes.",
    heroSubhead:
      "High-hour engine, aftertreatment, and drivetrain tickets carry bigger losses when a line gets cut or rolled. Log every RO privately and audit every check.",
    painPoints: [
      {
        title: "High-hour carryover tickets",
        detail:
          "Overhauls, DPF/SCR jobs, and transmission pulls regularly span multiple pay periods. A single missed partial flag can cost hundreds of dollars.",
      },
      {
        title: "Cut diag & aftertreatment time",
        detail:
          "Complex emissions and electrical diagnostics get questioned or shaved on the warranty desk unless you have the exact hours and concern logged.",
      },
      {
        title: "Split bay jobs & helper hours",
        detail:
          "When two techs touch the same truck, split labor lines are one of the most frequent sources of short-paid checks.",
      },
      {
        title: "Missing zero-hour lines",
        detail:
          "Flagging a 0.0-hour line while waiting on approval lets it get buried on the final invoice unless your app tags it automatically.",
      },
    ],
    workflowHighlights: [
      {
        title: "Past-Due Unpaid RO Tracking (Free)",
        detail:
          "Unpaid tickets from before your current pay period are automatically tagged PAST DUE so multi-week diesel jobs never vanish from view.",
      },
      {
        title: "0.00-Hour Warning Badges (Free)",
        detail:
          "Events logged with 0.00 hours display a warning badge on Home so pending diag or warranty approvals stay front and center.",
      },
      {
        title: "Photo RO Scan & Pay-Sheet Audit (Pro)",
        detail:
          "Snap up to 5 RO pages right in the bay and audit multi-page flag sheets against your log before payroll closes.",
      },
      {
        title: "Works Offline on Concrete & Shop Floors (Free)",
        detail:
          "Local-first IndexedDB storage loads instantly even in steel buildings or yard bays with weak cell or Wi-Fi signal.",
      },
    ],
    faqs: [
      {
        question: "Does Flat Rate Master handle multi-week diesel jobs that cross pay periods?",
        answer:
          "Yes. Any RO that remains unpaid from a previous pay period stays visible in your Unpaid RO's list with a PAST DUE badge until you check it off or reconcile it during an audit.",
      },
      {
        question: "Can I use it for Class 1–8 diesel and fleet warranty work?",
        answer:
          "Yes. Flat Rate Master works for light-duty, medium-duty, and heavy-duty Class 1–8 diesel technicians, plus fleet shops that track efficiency or flat-rate hours.",
      },
      {
        question: "Can I export a list of missing or unpaid tickets for my service manager?",
        answer:
          "Yes. The Home screen includes a free 1-tap Export button that downloads a clean .txt summary of your unpaid ROs to text, email, or print for your service desk.",
      },
    ],
    keywords: [
      "diesel tech flat rate tracker",
      "heavy duty mechanic pay audit",
      "fleet technician hours log",
      "diesel warranty flag sheet",
    ],
  },
  {
    slug: "collision",
    name: "Collision, Auto Body & Paint Technicians",
    shortName: "Collision",
    metaTitle: "Flat-Rate Hours & Supplement Tracker for Collision & Paint Techs",
    metaDescription:
      "Track collision ROs, teardown hours, and insurance supplements without losing a tenth. Snap work orders in the bay and audit your flag sheet on payday.",
    heroHeadline: "Catch Every Dropped Supplement & Body/Paint Hour.",
    heroSubhead:
      "Supplements, teardowns, and re-inspections make it easy for hours to vanish between the estimator's desk and payroll. Audit every line before Friday.",
    painPoints: [
      {
        title: "Dropped supplement lines",
        detail:
          "Initial estimates rarely match final repairs. When an insurance supplement approves extra body or paint hours, they often lag a pay period or get missed.",
      },
      {
        title: "Split body, paint & frame tickets",
        detail:
          "Multi-department ROs create constant opportunities for labor hours to land on the wrong tech number or get rounded down.",
      },
      {
        title: "Teardown & zero-hour holds",
        detail:
          "Vehicles torn down for total-loss review or waiting on parts sit in limbo across pay cycles unless tracked outside the shop's estimate sheet.",
      },
      {
        title: "Miskeyed RO or estimate numbers",
        detail:
          "A single transposed digit on a payroll sheet can keep a 14-hour repair off your check until you notice weeks later.",
      },
    ],
    workflowHighlights: [
      {
        title: "Log Supplements as Separate Events (Free)",
        detail:
          "Keep initial repair, supplement 1, supplement 2, and teardown hours organized as distinct events under the same RO number.",
      },
      {
        title: "Multi-Page Estimate / RO Photo Scan (Pro)",
        detail:
          "Snap up to 5 pages of a paper estimate or work order and let AI pull the RO #, vehicle, VIN, and labor lines into your phone.",
      },
      {
        title: "Instant Pay-Sheet Reconciliation (Pro)",
        detail:
          "Photograph your flag sheet and see Match, Short-paid, Overpaid, Not in log, and Not on sheet alerts before payroll closes.",
      },
      {
        title: "Weekly, Bi-Weekly, Semi-Monthly & Monthly Cycles (Free)",
        detail:
          "Configure your exact pay cycle and start date once in Settings so Home and Audit calculate your period automatically.",
      },
    ],
    faqs: [
      {
        question: "How should collision techs track supplements in Flat Rate Master?",
        answer:
          "Add each supplement as a new Event inside the original RO (or as its own dated entry) so you can mark the initial repair paid while keeping unposted supplement hours visibly unpaid until they hit your flag sheet.",
      },
      {
        question: "Does it work for both body technicians and painters?",
        answer:
          "Yes. Body techs, frame techs, estimators turning hours, and paint/refinish techs can all log their assigned flat-rate hours, set their personal hourly rate, and verify their pay summary sheets.",
      },
      {
        question: "Can I check off paid events without paying for Pro?",
        answer:
          "Yes. Manual RO logging, event-level paid checkboxes, pay estimates, unpaid RO .txt exports, and manual JSON backups are free forever.",
      },
    ],
    keywords: [
      "collision tech flat rate tracker",
      "auto body flag sheet audit",
      "paint tech hours tracker",
      "collision supplement hour tracker",
    ],
  },
  {
    slug: "marine-rv",
    name: "Marine & RV Technicians",
    shortName: "Marine & RV",
    metaTitle: "Flat-Rate RO & Pay-Sheet Tracker for Marine & RV Technicians",
    metaDescription:
      "Track seasonal marine and RV repair orders, warranty approvals, and carryover hours right on your phone. Works offline in the yard and audits every paycheck.",
    heroHeadline: "Protect Every Hour Across Boats, PWC, Trailers & RVs.",
    heroSubhead:
      "Seasonal rushes and multi-week parts delays make it easy to lose track of open tickets. Keep a private, offline-ready RO log in your pocket.",
    painPoints: [
      {
        title: "Peak-season ticket overload",
        detail:
          "When spring and summer service lanes overflow, hand-written pocket notes fall behind fast and minor 0.5–1.5 hr jobs vanish.",
      },
      {
        title: "Warranty & extended-service approvals",
        detail:
          "RV and marine warranty authorizations often split diag, parts hold, and reassembly across different pay weeks.",
      },
      {
        title: "Weak yard & slip cell signal",
        detail:
          "Working out on the lot or down at the dock means cloud-only apps stall right when you finish a job.",
      },
      {
        title: "Shorted carryover work",
        detail:
          "Waiting on specialty hull, engine, or slide-out parts pushes tickets past pay cutoff dates where they are easily forgotten.",
      },
    ],
    workflowHighlights: [
      {
        title: "Fast Offline-First Storage (Free)",
        detail:
          "Your RO log lives directly on your phone in IndexedDB so logging works instantaneously out in the lot or near the water.",
      },
      {
        title: "Searchable History by RO #, Customer, or Unit (Free)",
        detail:
          "Quickly look up past jobs when a customer returns or a warranty rep questions prior work.",
      },
      {
        title: "Photo RO Scanner & Pay-Sheet Audit (Pro)",
        detail:
          "Snap paper work orders and end-of-period pay summary sheets to catch short-paid or missing ROs in minutes.",
      },
      {
        title: "AES-256 Encrypted Cloud Backup (Pro)",
        detail:
          "Turn on automatic daily encrypted cloud backups on your primary device so a dropped phone never wipes out your season's log.",
      },
    ],
    faqs: [
      {
        question: "Does Flat Rate Master work offline in a boatyard or RV lot?",
        answer:
          "Yes. Core tracking, RO history, pay estimates, and manual audits run locally on your phone with Service Worker caching, so weak Wi-Fi or cell service does not slow you down.",
      },
      {
        question: "Can I use it if my unit doesn't have a standard 17-character automotive VIN?",
        answer:
          "Yes. The VIN field is optional. You can log hull IDs, unit numbers, model/year descriptions, customer names, and work-order numbers in the vehicle and RO fields.",
      },
      {
        question: "How do I back up my RO log if I drop or replace my phone?",
        answer:
          "You can download a free manual JSON backup file anytime in Settings → Data Management, or enable Pro Encrypted Cloud Backup (AES-256-GCM) with Merge or Replace restore options.",
      },
    ],
    keywords: [
      "marine technician flat rate tracker",
      "RV tech repair order tracker",
      "boat mechanic pay audit app",
      "RV technician flagged hours",
    ],
  },
  {
    slug: "powersports",
    name: "Powersports & Harley-Davidson Technicians",
    shortName: "Powersports",
    metaTitle: "Flat-Rate Tracker & Harley-Davidson JTC Labor Search",
    metaDescription:
      "Built for powersports and Harley-Davidson flat-rate techs. Snap ROs, audit pay sheets on payday, and unlock free 2000–2025 Harley JTC WR/CP labor time lookup.",
    heroHeadline: "Flat-Rate Tracking Built for Powersports & Harley Techs.",
    heroSubhead:
      "Track motorcycle, ATV, SxS, and snowmobile ROs privately, audit every pay sheet before payday, and unlock free built-in Harley-Davidson JTC labor time search.",
    painPoints: [
      {
        title: "Warranty (WR) vs. Customer Pay (CP) time mix-ups",
        detail:
          "Billing a customer-pay job at lower warranty flat-rate time — or missing overlapping op codes — silently drains hours off every check.",
      },
      {
        title: "Quick-turnaround small tickets",
        detail:
          "Tire swaps, recalls, oil services, and accessory installs move fast through the bay. Losing two 0.4 hr lines a week adds up to 40+ hours a year.",
      },
      {
        title: "Seasonal accessory & build carryovers",
        detail:
          "Winter builds and backordered parts push multi-line jobs across pay periods where they easily get dropped at payroll.",
      },
      {
        title: "No time to flip through labor charts",
        detail:
          "Checking accurate Harley-Davidson job time codes between jobs shouldn't require walking back to a shared shop computer.",
      },
    ],
    workflowHighlights: [
      {
        title: "Free Harley-Davidson JTC Labor Search (2000–2025)",
        detail:
          "Enable 'I work on Harley-Davidsons' in Settings to search 2,391 Warranty (WR) and Customer Pay (CP) labor operations by year, model family, system, and keyword — right from your phone.",
      },
      {
        title: "Direct JTC Lookup Inside Saved Work Orders",
        detail:
          "When Harley JTC mode is enabled and an RO carries a Harley VIN (1HD, 5HD, 932, MEG, or MLY), check JTC labor ops directly from the work order.",
      },
      {
        title: "Photo RO Scan & Pay-Sheet Audit (Pro)",
        detail:
          "Snap up to 5 pages of a repair order and photograph your pay sheet on payday to flag short-paid, overpaid, or missing ROs.",
      },
      {
        title: "VIN AI Diagnostics & Recalls (Pro)",
        detail:
          "Decode 17-character VINs for NHTSA recalls, TSB search, test trees, and voice-friendly diagnostic notes right at the lift.",
      },
    ],
    extraSection: {
      badge: "Free Built-In Trade Add-On",
      heading: "2000–2025 Harley-Davidson JTC Labor Time Lookup",
      body: "Check the 'I work on Harley-Davidsons' toggle under Settings → Your Info to switch your Tools tab into JTC / Tools mode — completely free on both Free and Pro plans.",
      bullets: [
        "2,391 Warranty (WR) and Customer Pay (CP) labor operations covering 2000–2025 models (plus earlier two-digit year entries and 2026+ fallback)",
        "Filter by Year, Model Family, System/Category, and instant keyword Search All",
        "Attach accurate JTC labor operations directly from saved Harley-VIN work orders (1HD, 5HD, 932, MEG, MLY)",
        "Works fast offline once cached on your phone — no shared shop terminal required",
      ],
    },
    faqs: [
      {
        question: "Is the Harley-Davidson JTC labor time search free?",
        answer:
          "Yes. The optional 2000–2025 Harley-Davidson JTC labor time lookup (2,391 WR/CP operations) is included free on both Free and Pro plans. Turn it on anytime under Settings → Your Info → 'I work on Harley-Davidsons'.",
      },
      {
        question: "Does Flat Rate Master work for metric, dirt, ATV, SxS, and snowmobile techs?",
        answer:
          "Yes. The JTC lookup is optional and hidden unless you enable it. All core RO logging, private pay tracking, Photo RO Scan, Photo Pay-Sheet Audit, and VIN AI Diagnostics work for every powersports brand.",
      },
      {
        question: "How do I avoid losing small 0.3–0.8 hr service tickets on payday?",
        answer:
          "Snap a quick photo (Pro) or log the RO number and hours manually (Free) as soon as the bike rolls off the lift, then reconcile against your shop's pay summary sheet before payroll closes.",
      },
    ],
    keywords: [
      "powersports flat rate tracker",
      "Harley-Davidson JTC labor time lookup",
      "motorcycle mechanic pay audit",
      "Harley WR CP labor times app",
    ],
  },
];

export function getTradeBySlug(slug: string): TradePageData | undefined {
  return TRADE_PAGES.find((t) => t.slug === slug);
}

export function buildHomeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Flat Rate Master",
        legalName: "Motophile LLC",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo.png`,
        },
        email: "support@flatratemaster.com",
        sameAs: [APP_URL, MOTOPHILE_MERCH_URL],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Flat Rate Master",
        url: SITE_URL,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#software`,
        name: "Flat Rate Master",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        url: APP_URL,
        installUrl: `${APP_URL}/sign-up`,
        screenshot: `${SITE_URL}/videos/hero-demo-poster.jpg`,
        description:
          "Local-first mobile PWA for flat-rate technicians to snap or log Repair Orders (ROs), track pay periods privately, and audit shop pay summary sheets line-by-line before payday.",
        publisher: { "@id": `${SITE_URL}/#organization` },
        offers: [
          {
            "@type": "Offer",
            name: "Free Forever",
            price: "0",
            priceCurrency: "USD",
            description:
              "Manual RO logging, searchable RO history, private pay estimates, manual pay audit checkboxes, unpaid RO .txt export, JSON backup/restore, tool links, and optional Harley-Davidson JTC labor time search.",
          },
          {
            "@type": "Offer",
            name: "Pro Monthly",
            price: "7.99",
            priceCurrency: "USD",
            description:
              "Photo RO Scanner, Photo Pay-Sheet Audit, VIN AI Diagnostics, and encrypted daily AES-256-GCM cloud backups. Includes 14-day free trial (30 days with referral code), no credit card required.",
          },
          {
            "@type": "Offer",
            name: "Pro Quarterly",
            price: "18.00",
            priceCurrency: "USD",
            description:
              "Billed every 3 months ($6.00/mo). All Flat Rate Master Pro features with a 14-day free trial (30 days with referral code).",
          },
          {
            "@type": "Offer",
            name: "Pro Yearly",
            price: "60.00",
            priceCurrency: "USD",
            description:
              "Billed annually ($5.00/mo). All Flat Rate Master Pro features with a 14-day free trial (30 days with referral code).",
          },
        ],
        featureList: [
          "Multi-page Photo RO Scanner (up to 5 pages per ticket)",
          "Photo Pay-Sheet Audit with Match, Short-paid, Overpaid, Not in log, and Not on sheet alerts",
          "VIN-based AI Diagnostics with NHTSA decode, recalls, TSB search, photo and voice input",
          "Local-first IndexedDB storage for fast offline bay use",
          "Optional automatic daily AES-256-GCM encrypted cloud backup",
          "Private Home screen (dollar estimates hidden until tapping the logo)",
          "Weekly, Bi-weekly, Semi-monthly, and Monthly pay-period tracking",
          "Free optional 2000–2025 Harley-Davidson JTC labor time lookup (2,391 WR/CP operations)",
        ],
      },
      {
        "@type": "VideoObject",
        "@id": `${SITE_URL}/#hero-video`,
        name: "Flat Rate Master 26-Second Walkthrough",
        description:
          "Flat-rate technician introducing Flat Rate Master alongside real app screens showing AI photo RO scanning, private pay tracking, and pay-sheet auditing.",
        thumbnailUrl: `${SITE_URL}/videos/hero-demo-poster.jpg`,
        contentUrl: `${SITE_URL}/videos/hero-demo.mp4`,
        uploadDate: "2026-12-01",
        duration: "PT26S",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      buildFaqJsonLd(FAQ_ITEMS),
    ],
  };
}

export function buildFaqJsonLd(items: FaqItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(
  crumbs: { name: string; url: string }[]
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
}

export function buildPayAuditHowToJsonLd() {
  return {
    "@type": "HowTo",
    name: "How to Audit Your Flat-Rate Pay Sheet and Catch Shorted Hours",
    description:
      "A step-by-step workflow to compare your personal Repair Order log against your shop's pay summary sheet before payroll closes.",
    totalTime: "PT5M",
    tool: [
      {
        "@type": "HowToTool",
        name: "Flat Rate Master (iPhone, Android, or Web)",
      },
      {
        "@type": "HowToTool",
        name: "Shop pay summary / flag sheet (printed or on screen)",
      },
    ],
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Set your pay period range",
        text: "Open Audit in Flat Rate Master and pick your Start Date and End Date, or tap Current, Previous, or 2 ago quick presets.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Capture your pay summary sheet",
        text: "In Free mode, check off paid events manually. In Pro mode, tap Capture Pay Summary Sheet and take one flat photo per page, including any printed Totals row.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Extract and verify scanned totals",
        text: "Tap Compare Hours. Flat Rate Master auto-rotates sideways pages and extracts every RO line so you can verify scanned numbers against your printed sheet totals.",
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Compare line-by-line against your RO log",
        text: "Tap Compare with Log to flag every line as Match, Short-paid, Overpaid, Not in log, or Not on sheet.",
      },
      {
        "@type": "HowToStep",
        position: 5,
        name: "Resolve discrepancies before payroll closes",
        text: "Use 1-tap add for any valid RO missing from your log, export your unpaid RO .txt summary, and take exact RO numbers and hour differences to your service desk or payroll office.",
      },
    ],
  };
}
