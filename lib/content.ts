/**
 * Everything the site says lives here. Edit this file to change words, links, photos and projects.
 * Empty strings and empty lists are hidden on the page, so nothing unfinished shows to visitors.
 */
export const site = {
  name: "Shravya Adarapu",
  description:
    "Shravya Adarapu works across digital growth, creative strategy, technology, content, brand communication and operations. See her website projects, content work and data engineering.",
  /** Each way to reach her shows up in Contact once it is filled in.
   *  instagram: the username, without the @. whatsapp: digits only, starting with the country code. */
  contact: { email: "shravyaadarapu4@gmail.com", linkedin: "https://www.linkedin.com/in/shravya-adarapu/", instagram: "", whatsapp: "" },
  /** Drop photos in public/photos and set the path here, for example "photos/listening.webp". */
  photos: {
    cutout: "photos/cutout.webp", cutoutAlt: "Shravya Adarapu smiling and leaning over a giant label",
    behindTheScenes: "photos/interview.webp", behindTheScenesAlt: "Shravya on a green stool with her notes, interviewing a guest on a terrace while a camera records",
    contact: "photos/listening.webp", contactAlt: "Shravya in a pink kurta, holding a small microphone",
  },
  /** Loose prints on the Off air table. Visitors can drag them around. */
  prints: [
    { src: "photos/camera.webp", w: 800, h: 941, alt: "Shravya looking through a camera viewfinder", note: "Looking for the shot" },
    { src: "photos/stage.webp", w: 729, h: 832, alt: "Shravya speaking into a handheld microphone", note: "Mic check" },
    { src: "photos/shooting.webp", w: 816, h: 704, alt: "Shravya framing a photo at a college event", note: "One more, just in case" },
    { src: "photos/podium.webp", w: 720, h: 820, alt: "Shravya speaking at a college podium", note: "Notes, then no notes" },
  ],
};

export const stations = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Projects" },
  { id: "more", label: "Content" },
  { id: "data", label: "Tech" },
  { id: "journey", label: "Journey" },
  { id: "mix", label: "For fun" },
  { id: "contact", label: "Contact" },
];

/** The fields she works across. Each takes a turn on the big label in About. */
export const disciplines = [
  { name: "Digital growth", aside: "Part of me.", line: "Helping a brand get found, through search, local listings and the website itself.", bg: "genda", fg: "jamun" },
  { name: "Creative strategy", aside: "Also me.", line: "Working out what is worth saying before anyone picks up a camera.", bg: "lilac", fg: "jamun" },
  { name: "Technology", aside: "Me again.", line: "Computer science by training, so data pipelines and AI workflows are familiar ground.", bg: "pista", fg: "jamun" },
  { name: "Content", aside: "Still me.", line: "Scripts, reels, podcast questions, carousels, and the calendar that holds them together.", bg: "blush", fg: "jamun" },
  { name: "Brand communication", aside: "This as well.", line: "Making sure a doctor, a founder and a school each sound like themselves.", bg: "jamun", fg: "malai" },
  { name: "Operations", aside: "And this.", line: "Requirements, approvals, shoots and follow ups, all kept moving.", bg: "genda", fg: "jamun" },
];
export const fits = { name: "Shravya", aside: "That one fits.", line: "In Telugu, my name describes something pleasant to listen to. I took the hint.", bg: "rani", fg: "malai" };

/** Her story, with pictures placed inside the sentence. `wide` is the window width in letters, `art` marks a 3D object. */
export type Window = { src: string; alt: string; bg?: string; at?: string; wide?: number; art?: boolean };
export const story: (string | Window)[] = [
  "I like to listen first,",
  { src: "photos/interview.webp", alt: "Shravya listening to a guest during an interview on a terrace", at: "22% 40%", wide: 2.3 },
  "understand the problem properly, then go looking for the idea that solves it. I studied computer science.",
  { src: "obj/laptop.webp", alt: "", bg: "lilac", art: true, wide: 1.7 },
  "I write scripts.",
  { src: "obj/clapper.webp", alt: "", bg: "genda", art: true, wide: 1.6 },
  "I plan websites.",
  { src: "work/upsc-long.webp", alt: "The home page of the UPSC Radio website", at: "50% 3%", wide: 2.2 },
  "I talk to clients and keep teams moving.",
  { src: "photos/planning.webp", alt: "Shravya and her college team planning an event around a laptop", at: "40% 35%", wide: 2.5 },
  "Bringing creativity and technology into the same room, and leaving with something real,",
  { src: "photos/camera.webp", alt: "Shravya looking through a camera viewfinder", at: "50% 45%", wide: 1.6 },
  "is the part I enjoy most.",
];

export const strengths = [
  "Communication and relationship building", "Research and analytical thinking", "Creative problem solving",
  "Understanding business requirements", "Strategic thinking and execution", "Team and client coordination",
  "Adaptability and curiosity", "Taking ownership of projects",
];

/** The enquiry types on the letter in Contact. `ask` is the hint in the message box, `art` goes on the stamp. */
export const purposes = [
  { name: "Job opportunity", ask: "The role, the team, and where I can read more about it.", art: "card", bg: "lilac" },
  { name: "Freelance project", ask: "What you need made, and when you need it.", art: "clapper", bg: "genda" },
  { name: "Website development", ask: "What the website is for, and who will visit it.", art: "laptop", bg: "pista" },
  { name: "Marketing collaboration", ask: "The brand, the idea, and who you want to reach.", art: "megaphone", bg: "blush" },
  { name: "Business inquiry", ask: "What you do, and how you think I can help.", art: "chat", bg: "pista" },
  { name: "Just saying hello", ask: "Say hello. No agenda needed.", art: "chai", bg: "rani" },
];

export type Shelf = { name: string; short: string; bg: string; fg: string; art: string; items: string[] };
export const shelves: Shelf[] = [
  { name: "Digital marketing and growth", short: "Growth", bg: "genda", fg: "jamun", art: "megaphone",
    items: ["SEO optimization", "Local SEO", "Google Business Profile (GMB) management", "Keyword research", "Website optimization", "Digital presence management", "Social media management", "Content strategy"] },
  { name: "Creative and content", short: "Creative", bg: "rani", fg: "malai", art: "clapper",
    items: ["Script writing", "Reel and podcast concept development", "Storytelling", "Content ideation", "Creative direction", "Brand communication", "Content planning", "Social media copywriting"] },
  { name: "Web and digital experiences", short: "Web", bg: "pista", fg: "jamun", art: "laptop",
    items: ["Website planning", "Website development coordination", "Website content architecture", "UI/UX understanding", "Landing page optimization", "SEO friendly website structure", "Digital product and LMS planning"] },
  { name: "Business and operations", short: "Business", bg: "lilac", fg: "jamun", art: "headphones",
    items: ["Client communication", "Client relationship management", "Requirement gathering", "Project management", "Team coordination", "Operations management", "Stakeholder communication", "Competitor research", "Campaign coordination"] },
  { name: "AI and technology", short: "AI", bg: "jamun", fg: "malai", art: "pipeline",
    items: ["Prompt engineering", "ChatGPT", "Claude", "n8n", "AI workflow automation", "ChatGPT Dots", "Muse", "Decision API", "Vapi", "ElevenLabs", "Google Flow"] },
];

export type Shot = { src: string; w: number; h: number; alt: string; phone?: boolean };
export type Project = {
  slug: string; name: string; short: string; kind: string; bg: string; fg: string; art: string;
  intro: string;
  url: string;          // live website link
  problem: string;      // problem and objective
  role: string[];       // role and contributions
  execution: string[];  // execution and tools
  outcomes: string[];   // add only outcomes you can verify
  shots: Shot[];
};
export const projects: Project[] = [
  {
    slug: "upsc-radio", name: "UPSC Radio", short: "UPSC", kind: "Educational platform", bg: "rani", fg: "malai", art: "radio",
    intro: "A Telugu podcast for civil services aspirants, grown into a place to study.",
    url: "https://www.upscradio.com/",
    problem: "Aspirants listen in one place, look for past papers in another and take tests somewhere else. The platform needed to bring all of that together without losing the warmth of the podcast.",
    role: ["Educational platform and digital experience", "Website structure", "Content presentation", "LMS planning"],
    execution: ["Home page that opens onto mock tests, previous year papers, the blog and the podcast", "Mock test library with search, exam and price filters", "Student account, dashboard and wishlist", "English and Telugu language switch"],
    outcomes: [],
    shots: [
      { src: "work/upsc-long.webp", w: 1374, h: 2551, alt: "UPSC Radio home page, from the hero to the footer" },
      { src: "work/upsc-tests.webp", w: 1374, h: 868, alt: "UPSC Radio mock test library with search and filters" },
      { src: "work/upsc-phone.webp", w: 485, h: 990, alt: "UPSC Radio mock tests on a phone", phone: true },
    ],
  },
  {
    slug: "altus-clinic", name: "Altus Clinic", short: "Altus", kind: "Healthcare website", bg: "blush", fg: "jamun", art: "headphones",
    intro: "One clinic, two specialities: ENT and kidney care.",
    url: "https://altusentkidneycare.com/",
    problem: "Someone with a blocked nose and someone with a kidney concern arrive at the same front door. The site had to point each of them to the right doctor, and to a booking, without confusion.",
    role: ["Clinic website"],
    execution: ["Separate paths for ENT care and kidney care", "Doctor profiles and patient information", "Appointment booking, with call and WhatsApp always in reach on phones"],
    outcomes: [],
    shots: [
      { src: "work/altus-home.webp", w: 1374, h: 868, alt: "Altus Clinic home page" },
      { src: "work/altus-ent.webp", w: 1374, h: 740, alt: "Altus Clinic ENT care page" },
      { src: "work/altus-phone.webp", w: 485, h: 990, alt: "Altus Clinic ENT care page on a phone", phone: true },
    ],
  },
  {
    slug: "svs-medical-institutions", name: "SVS Medical Institutions", short: "SVS", kind: "Institutional website", bg: "pista", fg: "jamun", art: "campus",
    intro: "Medical, dental and nursing colleges in Mahabubnagar, under one roof online.",
    url: "https://svsgroupofinstitutions.vercel.app/",
    problem: "Three colleges and a teaching hospital serve very different visitors: applicants, students, parents, faculty and patients. The site had to let each of them find their own door quickly.",
    role: ["Website project"],
    execution: ["Separate homes for medicine, dentistry and nursing, with undergraduate and postgraduate courses", "Notice board, downloads and mandatory disclosures within easy reach", "Clear routes to admissions, the hospital and campus portals", "Hero film and photography from the campus itself"],
    outcomes: [],
    shots: [
      { src: "work/svs-home.webp", w: 1374, h: 868, alt: "SVS Group of Institutions home page with students in a lecture hall" },
      { src: "work/svs-colleges.webp", w: 1374, h: 868, alt: "SVS page introducing the medical, dental and nursing colleges" },
      { src: "work/svs-phone.webp", w: 485, h: 990, alt: "SVS home page on a phone", phone: true },
    ],
  },
  {
    slug: "fit-nation-gym", name: "Fit Nation Gym", short: "Fit Nation", kind: "Fitness website, concept preview", bg: "genda", fg: "jamun", art: "dumbbell",
    intro: "Show up. Get stronger. A website for a Hyderabad gym with several branches.",
    url: "https://fit-nation.shravyaadarapu4.workers.dev/",
    problem: "Choosing a gym is a local decision. People want to know which branch is close, what is inside it and how to start, before they ever walk in.",
    role: ["Website project"],
    execution: ["Branch finder with search, area filters and a map", "Trainers, equipment and facilities shown branch by branch", "Programmes for strength training, yoga and Zumba", "Visit booking and enquiries always in reach on phones"],
    outcomes: [],
    shots: [
      { src: "work/fit-home.webp", w: 1374, h: 868, alt: "Fit Nation Hyderabad home page reading Show up, get stronger" },
      { src: "work/fit-programs.webp", w: 1374, h: 868, alt: "Fit Nation programmes: strength training, yoga and Zumba" },
      { src: "work/fit-phone.webp", w: 485, h: 990, alt: "Fit Nation home page on a phone", phone: true },
    ],
  },
];

export const flagship = [
  { title: "One home for the whole journey", text: "UPSC Radio brings exam preparation and Telugu conversations about public service into one place.", y: 0 },
  { title: "Listening counts as studying", text: "Podcast episodes and playlists sit right beside the practice material, so a break still moves you forward.", y: 0.42 },
  { title: "Three clear doors", text: "Mock tests, previous year papers and the blog each get their own entrance from the home page.", y: 0.66 },
  { title: "Planned like a classroom", text: "A test library filtered by exam and price, student accounts and a dashboard to come back to.", y: 1, tests: true },
];

export const programmes = [
  { name: "Kathanika Media", art: "mic", bg: "lilac",
    text: "Inside a Hyderabad media agency, I sit between the client, the camera and the calendar.",
    items: ["Social media management", "Doctor coordination", "Content strategy", "Scriptwriting", "Shoot planning", "Client communication", "Content approvals", "Creative team coordination"] },
  { name: "Healthcare and personal brands", art: "clapper", bg: "blush",
    text: "Content for doctors, founders and education professionals, in words their audience would actually use.",
    items: ["Reel concepts", "Podcast questions", "Scripts", "Carousels", "Content calendars", "Brand communication"] },
  { name: "Education and creators", art: "books", bg: "genda",
    text: "Communication, leadership, education and personal brand storytelling, including content planning and creative concepts for Anuj Gurwara and Sherwood Public School.",
    items: ["Content planning", "Creative concepts", "Personal brand storytelling", "Leadership and communication themes"] },
];

/** Three things from her engineering side. What each one does is taken from its own code, and so is the list of what she added. */
export type App = { slug: string; name: string; short: string; kind: string; title: string; intro: string; story: string; made?: string; live?: string; code?: string; bg: string; fg: string };
export const apps: App[] = [
  {
    slug: "prepwise", name: "PrepWise", short: "PrepWise", kind: "Interview practice app", bg: "lilac", fg: "jamun",
    title: "This one talks back.",
    intro: "PrepWise is an interview coach. An AI interviewer asks you questions out loud, listens to your answers and scores you on five things. It has been told not to be lenient.",
    story: "My major project in college. It began as a JavaScript Mastery course, then I kept going: 50 job roles, a dashboard of your scores, a weekly leaderboard, study links for every role, and feedback you can save as a PDF.",
    made: "Next.js, Firebase, Vapi and Google Gemini",
    live: "https://major-project-final2.vercel.app", code: "https://github.com/ShravyaAdarapu/MajorProjectFinal2",
  },
  {
    slug: "travel-advisor", name: "Travel Advisor", short: "Travel", kind: "Map of places around you", bg: "pista", fg: "jamun",
    title: "This one knows where to eat.",
    intro: "Travel Advisor opens a map around you and fills it with restaurants, hotels and sights, each with its rating and price. Search another city and the map moves there.",
    story: "A JavaScript Mastery course project that I set up, made sturdier and put online. Three services feed one screen: Google Maps, live places and the weather.",
    made: "React, Google Maps, Material UI and RapidAPI",
    // the Google Maps key of the live copy has stopped working, so it is not linked. Add live: "https://..." here once the map loads again.
    code: "https://github.com/ShravyaAdarapu/TravelAdvisorMain",
  },
  {
    slug: "finsight", name: "FinSight", short: "FinSight", kind: "Big Data Engineering capstone", bg: "jamun", fg: "malai",
    title: "This one gets suspicious.",
    intro: "FinSight is my Big Data Engineering capstone, built around NovaCrest Bank. It follows every transaction from raw data to a report, and looks for the ones that do not belong.",
    story: "",
  },
];
export const finsightStages = ["Data pipelines", "Transaction processing", "Fraud detection", "Customer risk scoring", "Power BI dashboards"];

/** A pocket version of PrepWise. The first two questions are the ones in the real app. Scores are in the order of `marks`. */
export const marks = ["Communication", "Technical knowledge", "Problem solving", "Cultural fit", "Confidence and clarity"];
export const interview = [
  { role: "Frontend Developer", ask: "What is React?", answers: [
    { say: "A library for building screens out of small pieces.", marks: [86, 88, 78, 80, 84], back: "Short and right. Give me an example next time and I am impressed." },
    { say: "Something my friend uses.", marks: [52, 12, 20, 48, 40], back: "Then I should be interviewing your friend." },
    { say: "What you do when someone jumps out at you.", marks: [70, 4, 22, 74, 90], back: "Wrong React. Full marks for confidence, though." },
  ] },
  { role: "Any role you like", ask: "Tell me about your experience relevant to this role.", answers: [
    { say: "I took an idea, built it, and here is what changed.", marks: [88, 74, 84, 82, 86], back: "A story with a result. That is the part people remember." },
    { say: "It is all in my resume.", marks: [30, 40, 26, 34, 52], back: "I have read it. I wanted to hear you." },
    { say: "I once fixed the office printer.", marks: [66, 48, 80, 78, 70], back: "Do not laugh. That is problem solving." },
  ] },
  { role: "UI/UX Designer", ask: "What makes a page easy to use?", answers: [
    { say: "You never have to think about it.", marks: [84, 80, 78, 82, 88], back: "I did not have to think about that answer either. Good." },
    { say: "More buttons.", marks: [40, 18, 22, 44, 76], back: "Bold. Please stay away from my website." },
    { say: "It depends.", marks: [48, 44, 40, 60, 38], back: "It always does. On what?" },
  ] },
];
/** Made up places for the pocket map. x and y are percentages of the map. The ratings use the same steps as the real app. */
export const placeKinds = ["Food", "Stay", "See"], placeRatings = [{ over: 0, name: "Any" }, { over: 3, name: "3" }, { over: 4, name: "4" }, { over: 4.5, name: "4.5" }];
export const places = [
  { kind: 0, x: 21, y: 37, name: "Dosa on the corner", rate: 4.6, note: "Crisp, quick, and gone by eleven." },
  { kind: 0, x: 63, y: 30, name: "The biryani everyone agrees on", rate: 4.8, note: "Go hungry. Go early." },
  { kind: 0, x: 37, y: 60, name: "Irani chai, two biscuits", rate: 4.3, note: "You will stay longer than planned." },
  { kind: 0, x: 82, y: 63, name: "Cafe with one plug point", rate: 3.4, note: "Good coffee. Bring a charged laptop." },
  { kind: 0, x: 63, y: 84, name: "Momos after midnight", rate: 2.9, note: "Better at midnight than at noon." },
  { kind: 1, x: 14, y: 58, name: "Hotel with the good breakfast", rate: 4.4, note: "Check in for the poori." },
  { kind: 1, x: 71, y: 41, name: "Quiet room by the lake", rate: 4.7, note: "The view does most of the work." },
  { kind: 1, x: 34, y: 29, name: "Cheap and cheerful", rate: 3.2, note: "Exactly what it says." },
  { kind: 1, x: 85, y: 78, name: "The one with a pool", rate: 4.1, note: "The pool is real. I checked." },
  { kind: 1, x: 53, y: 82, name: "Four floors, no lift", rate: 2.8, note: "Free exercise with every stay." },
  { kind: 2, x: 29, y: 61, name: "Old fort at sunset", rate: 4.9, note: "Wear shoes you can climb in." },
  { kind: 2, x: 58, y: 38, name: "A long walk by the water", rate: 4.6, note: "Roasted corn is part of the route." },
  { kind: 2, x: 84, y: 34, name: "Museum without a queue", rate: 4.2, note: "Go on a weekday." },
  { kind: 2, x: 15, y: 36, name: "Viewpoint for photos", rate: 3.9, note: "Everyone faces the wrong way." },
  { kind: 2, x: 72, y: 72, name: "The mall, again", rate: 3.1, note: "It has parking and air conditioning." },
];
/** Made up payments for the pocket FinSight. `risk` runs from 0 to 100. */
export const payments = [
  { why: "Twelve gift cards at three in the morning. Nobody has that many birthdays.", slips: [
    { at: "8:40 am", what: "Chai", sum: "₹30", risk: 2 }, { at: "1:10 pm", what: "Lunch for two", sum: "₹460", risk: 5 }, { at: "3:07 am", what: "Twelve gift cards", sum: "₹96,000", risk: 97 }, { at: "7:30 pm", what: "Bus pass", sum: "₹1,150", risk: 4 },
  ] },
  { why: "Groceries in Hyderabad, then shoes in Paris seven minutes later. That is a very fast flight.", slips: [
    { at: "10:15 am", what: "Groceries, Hyderabad", sum: "₹1,240", risk: 6 }, { at: "10:22 am", what: "Shoes, Paris", sum: "₹38,900", risk: 94 }, { at: "2:00 pm", what: "Phone recharge", sum: "₹299", risk: 3 }, { at: "6:45 pm", what: "Cinema tickets", sum: "₹700", risk: 5 },
  ] },
  { why: "One rupee to see if the card works, then everything on it a minute later.", slips: [
    { at: "9:00 am", what: "Rent", sum: "₹14,000", risk: 8 }, { at: "11:31 am", what: "Unknown shop", sum: "₹1", risk: 41 }, { at: "5:20 pm", what: "Samosas", sum: "₹80", risk: 2 }, { at: "11:32 am", what: "Same unknown shop", sum: "₹1,49,999", risk: 98 },
  ] },
];
export const tools = ["Python", "SQL", "Java", "Spark", "PySpark", "Hadoop", "HDFS", "Hive", "Kafka", "MongoDB", "Power BI"];
export const education = [
  { mark: "9.24", unit: "CGPA", what: "B.Tech in Computer Science and Engineering", where: "CVR College of Engineering" },
  { mark: "97%", unit: "", what: "Sri Chaitanya", where: "" },
  { mark: "90%", unit: "", what: "ICSE", where: "Johnson Grammar School" },
];

export const journey: { title: string; where: string; text: string; photo?: { src: string; alt: string }; art?: string }[] = [
  { title: "Vice Chairperson", where: "CVR Technical CSE Club", text: "Leading and coordinating a team of about 150 members through college initiatives.", photo: { src: "photos/club.webp", alt: "Shravya at a CVR CSE event, wearing her club lanyard" } },
  { title: "5+ technical events", where: "Organised and coordinated", text: "Technical events for students, planned and seen through with the club.", photo: { src: "photos/planning.webp", alt: "Shravya and fellow students planning an event around a laptop" } },
  { title: "Ciencia", where: "Large scale college events", text: "Bigger crowds, more moving parts, and many teams to keep in step.", photo: { src: "photos/ciencia.webp", alt: "Shravya speaking at the podium at a CVR College event" } },
  { title: "10 clients", where: "Freelance", text: "Independent projects, working directly with each client.", art: "laptop" },
  { title: "Kathanika Media", where: "Content, clients and coordination", text: "Doctors, founders and educators, and the teams who film them.", art: "clapper" },
];

/** The mixing desk. Sentences are built from the loudest two faders. */
export const mixer = [
  { name: "Growth", doing: "getting you found on Google", color: "genda" },
  { name: "Strategy", doing: "finding the idea underneath the idea", color: "rani" },
  { name: "Tech", doing: "wiring up an automation", color: "pista" },
  { name: "Content", doing: "rewriting the first line of the script", color: "lilac" },
  { name: "Brand", doing: "making you sound like you", color: "blush" },
  { name: "Ops", doing: "chasing the last approval", color: "malai" },
];
