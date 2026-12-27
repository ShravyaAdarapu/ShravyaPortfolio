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
  { id: "work", label: "Websites" },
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

export const finsight = {
  name: "FinSight", full: "NovaCrest Bank, Big Data Engineering capstone",
  text: "A capstone built around a bank and everything its transactions can tell you.",
  stages: ["Data pipelines", "Transaction processing", "Fraud detection", "Customer risk scoring", "Power BI dashboards"],
};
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
