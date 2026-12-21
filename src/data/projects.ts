export type ProjectCategory = "Web" | "AI" | "Bots" | "Tools";

export interface Project {
  slug: string;
  title: string;
  year: string;
  category: ProjectCategory;
  description: string;
  github?: string;
  preview?: string;
  featured?: boolean;
  /** Label for the preview link when it is not a live demo, e.g. "Download". */
  previewLabel?: string;
  /** Screenshot in public/projects, shown on cards. */
  image?: string;
  /** What was broken before, in one plain sentence. */
  problem?: string;
  /** What I built to fix it, in one plain sentence. */
  fix?: string;
  /** One figure that shows it worked, with a few words of context. */
  result?: string;
  resultLabel?: string;
}

export const categories: ProjectCategory[] = ["Web", "AI", "Bots", "Tools"];

export const eras: { year: string; label?: string; subtitle: string }[] = [
  {
    "year": "2026",
    "label": "Current year",
    "subtitle": "Internal tools for Ritual Matcha and student organizations, a market-entry model, and a few apps I use myself."
  },
  {
    "year": "2025",
    "subtitle": "First year of university: hackathons, an online store for a student org, and freelance client work."
  },
  {
    "year": "2024",
    "label": "Senior high school",
    "subtitle": "Moved from bots to websites, and built software for the FIRST LEGO League team that won the Philippine national championship."
  },
  {
    "year": "2023",
    "label": "Grade 11",
    "subtitle": "Paid Discord bot commissions for international clients."
  },
  {
    "year": "2022",
    "label": "Grade 10 · most productive year",
    "subtitle": "My busiest year: Discord bots with databases behind them, for clients abroad."
  },
  {
    "year": "2021",
    "label": "Where it all began",
    "subtitle": "Taught myself Java and built my first paid Discord bots."
  }
];

export const projects: Project[] = [
  {
    "slug": "he-venue-explorer",
    "image": "/projects/he-venue-explorer.jpg",
    "title": "HE Venue Explorer",
    "year": "2026",
    "category": "Tools",
    "description": "Finds every free room on Ateneo de Manila University's college campus at once by reading all 152 venue calendars kept by the facilities office, instead of checking them one by one. Prefills the room request form so you can submit in seconds, before the day's capped slots run out minutes after the form opens.",
    "github": "https://github.com/Koala3353/cldn-venue-explorer",
    "preview": "https://script.google.com/a/student.ateneo.edu/macros/s/AKfycbw_zN1l9PCFGz35TdrD-ClBp77L8Csi8Sd7rPUljYO7Z3L7uvLhKkhGQb2rvokNbfYB/exec#/",
    "featured": true,
    "problem": "Booking a room on campus meant checking 152 venue calendars one by one, and by the time you found a free one, the day's capped request slots had usually run out.",
    "fix": "So I built one page that reads all 152 calendars at once, shows every free room, and prefills the request form for you.",
    "result": "152",
    "resultLabel": "calendars in one search"
  },
  {
    "slug": "rmc-platform",
    "title": "RMC Platform",
    "year": "2026",
    "category": "Web",
    "description": "Ritual Matcha Co.'s internal platform, which moved the company's operations off Google Sheets and Apps Script and onto Postgres and a web app in about two months. Built with Astro on Cloudflare Workers and Supabase Postgres, with Google sign-in and row-level security. Private company code, so there is no public link.",
    "problem": "Ritual Matcha ran on 10+ Google Sheets held together by Apps Script, and the sheets rarely agreed with each other.",
    "fix": "So I proposed one Postgres database and web app, with sign-in and row-level security built in, and it went live in September 2026, about two months later. I moved each system across only after checking its records against the old sheets.",
    "result": "10+ → 1",
    "resultLabel": "sheets into one database"
  },
  {
    "slug": "setstamp",
    "image": "/projects/setstamp.jpg",
    "title": "Setstamp",
    "year": "2026",
    "category": "Web",
    "description": "A free lifting log that works with no signal. Sets save to the phone first and sync when you are back online. Weight and reps are prefilled from last time, and logging a set starts the rest timer. It has 1,383 exercises with search that handles typos, programs from templates, and progress with personal records and a body map of weekly sets per muscle. An installable web app built with React, Vite and Convex.",
    "github": "https://github.com/Koala3353/setstamp",
    "preview": "https://koala3353.github.io/setstamp/",
    "featured": true,
    "problem": "Most lifting logs stop working the moment you lose signal, which in a basement gym is most of the time.",
    "fix": "This one saves every set to the phone first and quietly syncs once you're back online.",
    "result": "1,383",
    "resultLabel": "exercises, searchable offline"
  },
  {
    "slug": "tuft",
    "image": "/projects/tuft.gif",
    "title": "Tuft",
    "year": "2026",
    "category": "Tools",
    "description": "A small menu bar app for macOS, written in Swift, that puts weather, scene wallpapers and a pet on your desktop. Snow piles up on your windows and the Dock and slides off when you drag them, rain leaves puddles, and autumn leaves gather in heaps. A fox, cat, bunny, panda or one of four other pets lives beside the Dock, can be picked up and thrown, and dances when music is on. Two pets play catch and build a snowman together, and can have babies. A focus timer puts the pets to sleep while you work, and if you open social media a pet can fly up and close the tab. It hides during calls and needs no permissions unless you turn on the social media feature.",
    "github": "https://github.com/Koala3353/tuft",
    "preview": "https://github.com/Koala3353/tuft/releases/latest",
    "previewLabel": "Download for Mac",
    "featured": true
  },
  {
    "slug": "celadon-website",
    "image": "/projects/celadon-website.jpg",
    "title": "Celadon Website",
    "year": "2026",
    "category": "Web",
    "description": "Celadon's first professional website, with an applicant portal, a project manager toolkit and a workshops library for members. Ateneo Celadon is the Chinese-Filipino student organization of Ateneo de Manila University.",
    "github": "https://github.com/Koala3353/celadon-website",
    "preview": "https://ateneoceladon.com/",
    "featured": true,
    "problem": "Ateneo Celadon had no proper website, so applicants and members had nowhere central to go.",
    "fix": "I built one with an applicant portal, a project manager toolkit and a workshops library, all behind member sign-in."
  },
  {
    "slug": "leads-applicant-portal",
    "image": "/projects/leads-applicant-portal.jpg",
    "title": "LEADS Applicant Portal",
    "year": "2026",
    "category": "Web",
    "description": "The first custom applicant portal for LEADS, the Ateneo Management Engineering Association's 3-day offsite leadership camp. Replaced Google Forms with one Google Sheet and an Apps Script web app that takes applicants from application to payment proof, requirements, and room booking. I proposed it and led the 5-person team that built it. LEADS drew 142 applicants this year, a new record: the old high was 110, and last year had about 85.",
    "github": "https://github.com/Koala3353/leads-applicant-portal",
    "preview": "https://koala3353.github.io/leads-applicant-portal/",
    "problem": "Applying to the LEADS camp ran through Google Forms, while payment proof, requirements and room booking were each handled somewhere else.",
    "fix": "I proposed a single portal on one Google Sheet and Apps Script that carries each applicant from application to room booking, then led the 5-person team that built it.",
    "result": "142",
    "resultLabel": "applicants, a new record (last year: about 85)"
  },
  {
    "slug": "celadon-pm-toolkit",
    "title": "Celadon PM Toolkit",
    "year": "2026",
    "category": "Web",
    "description": "Ateneo Celadon's Project Manager Toolkit for 2026 to 2027, moved from a Google Site to a searchable static site. Every page is a Markdown file, and it sits behind the same member sign-in as the main Celadon website.",
    "github": "https://github.com/Koala3353/celadon-pm-toolkit",
    "preview": "https://pm.ateneoceladon.com/",
    "image": "/projects/celadon-pm-toolkit.webp",
    "problem": "The project manager toolkit lived in a Google Site, which made it hard to search and even harder to keep up to date.",
    "fix": "I moved it to a searchable static site where every page is a Markdown file, behind the same member sign-in as the main website."
  },
  {
    "slug": "celaville-wrapped",
    "title": "Celaville Wrapped",
    "year": "2026",
    "category": "Web",
    "description": "The first CelaWrapped: a Spotify Wrapped-style recap of each member's Recruitment Week activity, with fun facts about Ateneo Celadon's members and their backgrounds.",
    "github": "https://github.com/Koala3353/celaville-wrapped",
    "preview": "https://wrapped.ateneoceladon.com/",
    "image": "/projects/celaville-wrapped.webp"
  },
  {
    "slug": "celaville-ctw",
    "title": "Celaville CTW",
    "year": "2026",
    "category": "Web",
    "description": "A thank-you Wrapped for the organizing team behind Ateneo Celadon's Recruitment Week and Welcome Week, a companion to Celaville Wrapped.",
    "github": "https://github.com/Koala3353/celaville-ctw",
    "preview": "https://ctw.ateneoceladon.com/"
  },
  {
    "slug": "mahjong-leaderboard",
    "title": "Mahjong Leaderboard Portal",
    "year": "2026",
    "category": "Web",
    "description": "Ateneo Celadon's first mahjong leaderboard, built to pull people to the tables during Recruitment Week. Players log games by scanning a QR code, compete on a live leaderboard and earn cosmetics, and in 4 days 350+ players logged more than 1,000 games.",
    "image": "/projects/mahjong-leaderboard.webp",
    "problem": "Celadon wanted more people playing mahjong during Recruitment Week, but casual games alone weren't enough to keep visitors coming back to the tables.",
    "fix": "So I turned it into a competition: players scan their table's QR code to log each game, climb a live leaderboard, and unlock cosmetics for their profile as they play.",
    "result": "1,000+",
    "resultLabel": "games logged by 350+ players in 4 days"
  },
  {
    "slug": "apps-script-automations",
    "title": "Google Apps Script Automations",
    "year": "2026",
    "category": "Tools",
    "description": "6+ Google Apps Script projects for organizations and teams, including email blasts, live dashboards, and registration and tracking systems.",
    "problem": "Teams I worked with were sending email blasts, updating dashboards and tracking registrations by hand, week after week.",
    "fix": "I wrote 6+ Google Apps Script projects that now handle those jobs on their own.",
    "result": "6+",
    "resultLabel": "automations for organizations and teams"
  },
  {
    "slug": "kandama-market-entry-model",
    "image": "/projects/kandama-market-entry-model.jpg",
    "title": "Kandama Market Entry Model",
    "year": "2026",
    "category": "Tools",
    "description": "Interactive financial model for a proposed Melbourne market entry by Kandama Collective, with every figure computed live from tagged assumptions.",
    "github": "https://github.com/Koala3353/kandama-model",
    "preview": "https://koala3353.github.io/kandama-model/",
    "featured": true,
    "problem": "A proposed Melbourne market entry needed numbers that people could question and change on the spot.",
    "fix": "I built an interactive model in which every figure is computed live from tagged assumptions."
  },
  {
    "slug": "for-you-delivery-model",
    "title": "For You Delivery Model",
    "year": "2026",
    "category": "Tools",
    "description": "The model behind every number in our deck for the TikTok Shop SEA Regional Case Challenge 2026, on failed cash-on-delivery orders in the Philippines. Plain Python that sizes the problem by stage and segment, then runs 10,000 simulations for bear, realistic, and bull cases.",
    "github": "https://github.com/Koala3353/for-you-delivery-model",
    "problem": "Failed cash-on-delivery orders cost Philippine sellers real money, and our case deck needed numbers that would hold up to the judges.",
    "fix": "I wrote a Python model that sizes the problem by stage and segment, then runs 10,000 simulations across bear, realistic and bull cases.",
    "result": "10,000",
    "resultLabel": "simulations behind every number in the deck"
  },
  {
    "slug": "enlistment-planner",
    "title": "AISIS Enlistment Planner",
    "year": "2026",
    "category": "Tools",
    "description": "Single-file web app for planning class registration at Ateneo de Manila University. Paste your pre-registration page from AISIS, the university's enrollment system, block out personal time, and it ranks the schedule combinations that fit, scored by section priority, professor, and open slots.",
    "github": "https://github.com/Koala3353/enlistment-planner",
    "preview": "https://koala3353.github.io/enlistment-planner/",
    "image": "/projects/enlistment-planner.webp",
    "problem": "Planning class registration meant trying schedule combinations by hand in AISIS, the university's enrollment system, and hoping they fit.",
    "fix": "Now you paste in the pre-registration page, and it ranks every combination that fits around your personal time."
  },
  {
    "slug": "ceda-console",
    "title": "CEDA Request Desk",
    "year": "2026",
    "category": "AI",
    "description": "Working prototype of an intake and triage desk for data and AI requests, built with my team for BPI DataWave 2026, a data competition run by the Bank of the Philippine Islands, where we finished in the top 5 of 200+ teams. Requesters describe what they need, the desk checks the request is complete and suggests a type and team, and a named reviewer makes the decision. The AI only suggests and drafts. All data in the demo is made up.",
    "problem": "Data and AI requests often reach the right team only after rounds of back-and-forth about what's missing.",
    "fix": "Our team built an intake desk that checks each request is complete and suggests a team, while a named reviewer still makes the final call.",
    "result": "Top 5",
    "resultLabel": "of 200+ teams at BPI DataWave 2026"
  },
  {
    "slug": "kolmi",
    "title": "Kolmi",
    "year": "2026",
    "category": "Web",
    "description": "NFC business cards for real estate professionals: one tap shares contact details, social links, and property listings, with no app needed. The same Next.js and Supabase app also runs a property-listing site for real estate companies, with an agent dashboard, inquiries, and Google Sheets sync.",
    "preview": "https://kolmi.vercel.app",
    "image": "/projects/kolmi.webp"
  },
  {
    "slug": "scht",
    "title": "Scht",
    "year": "2026",
    "category": "Tools",
    "description": "Invite-only, local-first school and work planner. Current-term planning, imports of your degree's course plan, and offline task persistence with owner-only operational metrics.",
    "github": "https://github.com/Koala3353/scht",
    "preview": "https://scht-admu.vercel.app",
    "image": "/projects/scht.webp"
  },
  {
    "slug": "tabiflow-japan",
    "title": "TabiFlow Japan",
    "year": "2026",
    "category": "AI",
    "description": "Installable Japan trip planner. Turns trip preferences into a sourced itinerary with route estimates, hotel-area travel times, budget guidance, and swap options, and keeps saved plans available offline.",
    "github": "https://github.com/Koala3353/tabiflow-japan"
  },
  {
    "slug": "lutong-bahay-share",
    "title": "Lutong Bahay Share",
    "year": "2026",
    "category": "Web",
    "description": "Lutong bahay is Filipino for home-cooked food. A school project, built as the demo for a Science, Technology and Society class presentation. Restaurants and bakeries post unsold food as discounted pickup bags near closing time. Phones in the room sync live through public Nostr relays, so it runs with no server of its own.",
    "github": "https://github.com/Koala3353/lutong-bahay-share"
  },
  {
    "slug": "bulok",
    "title": "Bulok",
    "year": "2026",
    "category": "Tools",
    "description": "Bulok is Filipino for rotten. An algorithmic ASCII art piece about the commodification of our food systems, written in Python. It was chosen as the top artwork of the class and displayed in an art exhibition.",
    "github": "https://github.com/Koala3353/bulok"
  },
  {
    "slug": "splurge",
    "image": "/projects/splurge.jpg",
    "title": "Splurge",
    "year": "2026",
    "category": "Web",
    "description": "Bill-splitting web app for group dinners where one person pays and everyone settles up later. Scan the receipt, assign each line to whoever had it, and send reminders through the phone's share sheet. Shares are worked out in whole cents, so the parts always add up to the total. Everything stays on your device, with no account. I tested the receipt scanner on real receipt photos and raised the line items it recovers from 12.5% to about 57%.",
    "github": "https://github.com/Koala3353/splurge",
    "preview": "https://koala3353.github.io/splurge/",
    "problem": "After a group dinner, one person usually pays, and working out who owes what is slow and rarely adds up.",
    "fix": "With this, you scan the receipt, assign each line to whoever had it, and the shares are worked out to the cent.",
    "result": "57%",
    "resultLabel": "of receipt lines read, up from 12.5%"
  },
  {
    "slug": "kbrigado-links",
    "title": "kbrigado.links",
    "year": "2026",
    "category": "Web",
    "description": "My own link page, built with Vite, React, and Tailwind CSS. The résumé link updates itself from the same GitHub repo this site pulls from.",
    "github": "https://github.com/Koala3353/kbrigado-links",
    "preview": "https://koala3353.github.io/kbrigado-links/"
  },
  {
    "slug": "vaultie",
    "title": "Vaultie",
    "year": "2026",
    "category": "Web",
    "description": "Weekly budgeting PWA, a differently themed sibling to Budge with the same no-clutter approach to tracking spend.",
    "github": "https://github.com/Koala3353/vaultie",
    "preview": "https://koala3353.github.io/vaultie/",
    "image": "/projects/vaultie.webp"
  },
  {
    "slug": "budge",
    "image": "/projects/budge.jpg",
    "title": "Budge",
    "year": "2026",
    "category": "Web",
    "description": "Weekly budgeting web app I use myself. Tracks income and expenses week by week, with no sign-up beyond an account key and no subscription. It works offline and merges changes when you are back online, and comes in six colour themes.",
    "github": "https://github.com/Koala3353/budge",
    "preview": "https://koala3353.github.io/budge/",
    "featured": true,
    "problem": "Every budgeting app I tried wanted a sign-up and a subscription for something that should be simple.",
    "fix": "So I made a weekly budget tracker that needs nothing more than an account key and works offline."
  },
  {
    "slug": "poker-chips-tracker",
    "title": "Poker Chips Tracker",
    "year": "2026",
    "category": "Web",
    "description": "Real-time chip tracker for Texas Hold'em home games. Built for a phone held sideways, so the whole table fits on one screen with no scrolling.",
    "github": "https://github.com/Koala3353/poker-chips-tracker",
    "preview": "https://poker-chips-tracker.vercel.app",
    "image": "/projects/poker-chips-tracker.webp"
  },
  {
    "slug": "proof-of-purchase-api",
    "title": "Proof of Purchase API",
    "year": "2026",
    "category": "AI",
    "description": "Upload a receipt image and get back the transaction number, amount, time, and confidence score as structured JSON.",
    "github": "https://github.com/Koala3353/pop-api",
    "preview": "https://pop-api-mocha.vercel.app/docs",
    "problem": "Receipt screenshots are just images, so nothing downstream could read the amount or the transaction number.",
    "fix": "This API reads a receipt image and returns the transaction number, amount, time and a confidence score as structured data."
  },
  {
    "slug": "pop-portal",
    "title": "POP Portal",
    "year": "2026",
    "category": "Web",
    "description": "Automated payment verification system for Ateneo student organizations, cross-checking receipt screenshots from GCash, Maya and BDO (two Philippine e-wallets and a bank) against official transaction history.",
    "github": "https://github.com/Koala3353/pop-portal",
    "preview": "https://koala3353.github.io/pop-portal/",
    "image": "/projects/pop-portal.webp",
    "problem": "Student org treasurers were checking GCash, Maya and BDO receipt screenshots against their transaction history one by one.",
    "fix": "The portal now cross-checks those screenshots against the official transaction history automatically."
  },
  {
    "slug": "celadon-rose-sale-system",
    "image": "/projects/celadon-rose-sale-system.jpg",
    "title": "Celadon Rose Sale System",
    "year": "2025",
    "category": "Web",
    "description": "Online store for the annual Rose Sale of Ateneo Celadon, a student organization, that replaced the old Google Forms ordering, with orders syncing live to Google Sheets. About 850 unique users used it.",
    "github": "https://github.com/Koala3353/celadon-rose-sale",
    "preview": "https://koala3353.github.io/celadon-rose-sale/",
    "featured": true,
    "problem": "Celadon's annual Rose Sale took its orders through Google Forms, which made tracking them a chore.",
    "fix": "I replaced it with an online store whose orders sync live to the Google Sheet the team already used.",
    "result": "~850",
    "resultLabel": "people ordered through it"
  },
  {
    "slug": "ripe-fx",
    "title": "Ripe FX",
    "year": "2025",
    "category": "Web",
    "description": "Embeddable React widget that shows stablecoin-to-fiat rates and fees next to what a bank would charge. Built solo in 24 hours and won 2 bounties at Ship or Be Shipped 2025.",
    "github": "https://github.com/Koala3353/Ripe-FX-Transparency-Widget"
  },
  {
    "slug": "mediguard-ai",
    "title": "MediGuard AI",
    "year": "2025",
    "category": "AI",
    "description": "Clinical assistant using OpenAI GPT-4 for personalized treatment plans, enforcing safety protocols with AI reasoning and a deterministic rule engine.",
    "github": "https://github.com/Koala3353/AI-Powered-Treatment-Plan-Assistant"
  },
  {
    "slug": "codehonesty",
    "title": "CodeHonesty",
    "year": "2025",
    "category": "Tools",
    "description": "Code submission integrity and similarity checking application with a dashboard for analytics and tracking.",
    "github": "https://github.com/Koala3353/CodeHonesty"
  },
  {
    "slug": "excel-summarizer",
    "title": "Excel Summarizer",
    "year": "2025",
    "category": "Tools",
    "description": "Batch Excel processing tool that generates summary files with weekly/date columns and totals from multiple input files.",
    "github": "https://github.com/Koala3353/excel-summarizer",
    "problem": "Weekly summaries meant copying totals out of many Excel files by hand.",
    "fix": "This batch tool reads all the files at once and writes a single summary with weekly columns and totals."
  },
  {
    "slug": "bluehaven-app",
    "title": "BlueHaven App",
    "year": "2025",
    "category": "AI",
    "description": "Weather monitoring and marine life density tracking with Arduino sensors, Python/Tkinter GUI, and OpenAI integration. FIRST LEGO League 2025 submission.",
    "github": "https://github.com/Koala3353/bluehaven-app",
    "image": "/projects/bluehaven-app.webp"
  },
  {
    "slug": "chess-game",
    "title": "Chess Game",
    "year": "2025",
    "category": "Tools",
    "description": "Chess game implemented with Python and tkinter GUI, using the python-chess library for game logic.",
    "github": "https://github.com/Koala3353/chess-tkinter",
    "image": "/projects/chess-game.webp"
  },
  {
    "slug": "ateneo-eats",
    "title": "Ateneo Eats",
    "year": "2025",
    "category": "Web",
    "description": "Modern web app helping students find, filter, and order food from every canteen and stall on the Ateneo campus.",
    "github": "https://github.com/Koala3353/ateneo-eats",
    "preview": "https://koala3353.github.io/ateneo-eats/",
    "image": "/projects/ateneo-eats.webp"
  },
  {
    "slug": "ejk-heatmap-ph",
    "title": "EJK Heatmap PH",
    "year": "2025",
    "category": "Web",
    "description": "Interactive heatmap of extrajudicial killings (EJK) in the Philippine drug war that began in 2016.",
    "github": "https://github.com/Koala3353/ejk-heatmap-ph",
    "preview": "https://koala3353.github.io/ejk-heatmap-ph/"
  },
  {
    "slug": "tlb-kitchen-api",
    "title": "TLB Kitchen API",
    "year": "2025",
    "category": "Web",
    "description": "Python Flask API replacing MongoDB Data API with custom endpoints for pastries management.",
    "github": "https://github.com/Koala3353/tlbk-api"
  },
  {
    "slug": "multipurpose-discord-bot",
    "title": "Multipurpose Discord Bot",
    "year": "2025",
    "category": "Bots",
    "description": "Feature-rich discord bot with multiple functionalities from utilities to games and more.",
    "github": "https://github.com/Koala3353/multipurpose-discord-bot"
  },
  {
    "slug": "rpg-discord-bot",
    "title": "RPG Discord Bot",
    "year": "2025",
    "category": "Bots",
    "description": "RPG Discord bot made for Hackclub's game jam with the theme of loopholes.",
    "github": "https://github.com/Koala3353/rpg-discord-bot"
  },
  {
    "slug": "fll-website",
    "title": "FLL Website",
    "year": "2024",
    "category": "Web",
    "description": "Platform for Spark Hobby Kit, providing tools and inspiration to spark creative projects. FIRST LEGO League 2024 submission.",
    "github": "https://github.com/Koala3353/FLL-website",
    "preview": "https://koala3353.github.io/FLL-website/",
    "image": "/projects/fll-website.webp"
  },
  {
    "slug": "spark-music-app",
    "title": "SPARK Music App",
    "year": "2024",
    "category": "AI",
    "description": "AI-powered chord detection engine helping users learn and practice chords accurately. FIRST LEGO League 2024 submission.",
    "github": "https://github.com/Koala3353/SPARK-app",
    "image": "/projects/spark-music-app.webp"
  },
  {
    "slug": "bakery-website",
    "image": "/projects/bakery-website.jpg",
    "title": "The Little Baker Kitchen",
    "year": "2024",
    "category": "Web",
    "description": "Paid client storefront for The Little Baker Kitchen, a custom cake and pastry shop in Quezon City. Customers browse cakes and past designs pulled from a database, read the promo blog, and send catering inquiries through the contact form.",
    "github": "https://github.com/Koala3353/bakery-website",
    "preview": "https://thelittlebakerkitchen.com/",
    "featured": true
  },
  {
    "slug": "portfolio-website",
    "title": "Portfolio Website",
    "year": "2024",
    "category": "Web",
    "description": "This site. First built in 2024 and rebuilt in 2026 with Next.js, with a résumé that updates itself from a separate GitHub repo and a 3D hero where messy spreadsheets snap into one clean table.",
    "github": "https://github.com/Koala3353/portfolio",
    "preview": "https://koala3353.github.io/portfolio/"
  },
  {
    "slug": "klick-n-code",
    "title": "Klick N Code",
    "year": "2024",
    "category": "Web",
    "description": "Business website/shop showcasing services, projects, and statistics for freelance development business.",
    "github": "https://github.com/Koala3353/klickncode",
    "preview": "https://koala3353.github.io/klickncode/",
    "image": "/projects/klick-n-code.webp"
  },
  {
    "slug": "dashboard-template",
    "title": "Dashboard Template",
    "year": "2024",
    "category": "Web",
    "description": "Reusable dashboard template designed for Discord bots needing an online dashboard interface.",
    "github": "https://github.com/Koala3353/dashboard-template",
    "preview": "https://koala3353.github.io/dashboard-template/",
    "image": "/projects/dashboard-template.webp"
  },
  {
    "slug": "3v3-rank-discord-bot",
    "title": "3v3 Rank Discord Bot",
    "year": "2023",
    "category": "Bots",
    "description": "Paid bot facilitating 3v3 ranked matches with a queue system where up to six users can join or leave.",
    "github": "https://github.com/Koala3353/Xero_Competitive",
    "image": "/projects/3v3-rank-discord-bot.webp"
  },
  {
    "slug": "trf-discord-bot",
    "title": "TRF Discord Bot",
    "year": "2023",
    "category": "Bots",
    "description": "Paid bot sending daily questionnaires and uploading responses to Airtable for an online community.",
    "github": "https://github.com/Koala3353/TRF_Bot"
  },
  {
    "slug": "resource-tracker-discord-bot",
    "title": "Resource Tracker Discord Bot",
    "year": "2022",
    "category": "Bots",
    "description": "Paid bot for managing RPG resources, currency, and rare items with admin controls for in-game events.",
    "github": "https://github.com/Koala3353/role-playing-resource-tracker"
  },
  {
    "slug": "betdux-discord-bot",
    "title": "BetDUX Discord Bot",
    "year": "2022",
    "category": "Bots",
    "description": "Paid bot for BetDEX that retrieves sports betting odds and manages user predictions with a leaderboard.",
    "github": "https://github.com/Koala3353/BetDUX"
  },
  {
    "slug": "kaijuto-era-discord-bot",
    "title": "Kaijuto Era Discord Bot",
    "year": "2022",
    "category": "Bots",
    "description": "Paid bot rewarding users with currency for gaming time, featuring a customizable shop with SQLite and Steam integration.",
    "github": "https://github.com/Koala3353/Kaijuto-Era"
  },
  {
    "slug": "invite-tracker-discord-bot",
    "title": "Invite Tracker Discord Bot",
    "year": "2022",
    "category": "Bots",
    "description": "Paid referral system bot for Discord servers using SQLite to store and track invite counts.",
    "github": "https://github.com/Koala3353/Invite-Tracker"
  },
  {
    "slug": "google-sheet-credentials-maker",
    "title": "Google Sheet Credentials Maker",
    "year": "2022",
    "category": "Tools",
    "description": "Java utility that creates the necessary credentials to use the Google Sheets API.",
    "github": "https://github.com/Koala3353/Google-Sheet-Credentials-Maker"
  },
  {
    "slug": "f1x-discord-bot",
    "title": "F1X Discord Bot",
    "year": "2022",
    "category": "Bots",
    "description": "Paid bot simulating a bank where users can apply for loans and admins can manage user balances.",
    "github": "https://github.com/Koala3353/F1X-Bot"
  },
  {
    "slug": "ignite-discord-bot",
    "title": "Ignite Discord Bot",
    "year": "2021",
    "category": "Bots",
    "description": "Multipurpose bot for a church (GCCP) managed Discord server with every feature imaginable."
  },
  {
    "slug": "elo-discord-bot",
    "title": "ELO Discord Bot",
    "year": "2021",
    "category": "Bots",
    "description": "Paid bot that tracks and manages users' Elo ratings with commands to view and manipulate rankings.",
    "github": "https://github.com/Koala3353/elo-bot"
  },
  {
    "slug": "fighting-discord-bot",
    "title": "Fighting Discord Bot",
    "year": "2021",
    "category": "Bots",
    "description": "Paid RPG bot allowing users to collect items and join raids to fight custom-created monsters.",
    "github": "https://github.com/Koala3353/fight-bot"
  },
  {
    "slug": "userphone-discord-bot",
    "title": "Userphone Discord Bot",
    "year": "2021",
    "category": "Bots",
    "description": "Social bot promoting cross-server communication between strangers from different Discord servers.",
    "github": "https://github.com/Koala3353/Userphone"
  }
];

export const featuredProjects = projects.filter((p) => p.featured);
