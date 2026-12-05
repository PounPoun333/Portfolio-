export const profile = {
  firstName: "Kaori",
  lastName: "Panzani",
  role: "Last year student in multimedia writing",
  statusLine: "open to internship & freelance",
  tagline:
    "Multimedia writing student with a passion for digital communication, visual design and video. This portfolio gathers my projects, from my first internship at Konst Creative Studio to the website I’m building for my kendo club.",
  bio:
    "Multimedia writing student based in Brussels. During my 8-week internship at Konst Creative Studio, I produced social media content for 4 clients at once, from deep research and strategy to final reels and carousels. I like giving brands a real voice with simple, well-executed ideas.",
  email: "kaori.panzani@email.com",
  linkedin: "https://www.linkedin.com/in/your-profile",
  instagram: "https://www.instagram.com/your.account",
  photo: null,
  skills: ["Figma", "Canva", "CapCut", "Illustrator", "GitHub", "Premiere Pro"],
};

export const internship = {
  company: "Konst Creative Studio",
  role: "Digital communication & multimedia content assistant",
  period: "20 Apr – 12 Jun 2026",
  clients: "Booma Club · Café Luxembourg · Bouge · GlowPhysio",
  missions: [
    "Content creation for 4 clients at once: reels, TikToks, carousels, stories (Canva, CapCut)",
    "Strategic analysis: deep research, competitor mapping, moodboards, buyer personas, launch strategy (Bouge)",
    "Hooks & storytelling writing, shot lists and shoot briefs, editorial calendar managed on Rella",
    "Video editing on CapCut (reels, BTS, aftermovies) and visual design on Canva",
    "Assistance on client shoots and in client meetings, daily workflow on Asana & Slack",
  ],
};

export const categories = [
  { id: "all", label: "All" },
  { id: "site", label: "Websites" },
  { id: "affiche", label: "Posters" },
  { id: "rs", label: "Social media" },
  { id: "video", label: "Video" },
  { id: "stage", label: "Internship" },
];

export const projects = [
  {
    slug: "konst-creative-studio",
    title: "Internship — Konst Creative Studio",
    category: "stage",
    year: "2026",
    status: "done",
    role: "Digital communication & multimedia content assistant",
    summary:
      "8 weeks at a creative studio in Ixelles, Brussels: content production and strategy for 4 clients (Booma Club, Café Luxembourg, Bouge, GlowPhysio).",
    description:
      "During 8 weeks at Konst Creative Studio (20 April – 12 June 2026), I produced social media content for 4 simultaneous clients: reels, TikToks, carousels and stories, designed on Canva and edited on CapCut.\n\nOn the strategy side, I ran deep research on Booma Club and Café Luxembourg (audience, tone of voice, online audit, competitor mapping), built moodboards, a buyer persona and a launch strategy for Bouge, and wrote hooks and storytelling for every format.\n\nI also managed the editorial calendar on Rella for all clients, prepared shoot briefs and shot lists, assisted on client shoots, and attended client meetings. My supervisor rated all 5 professional competencies as acquired (N2) at the end of the internship.",
    tags: ["Social media", "Strategy", "Canva", "CapCut", "Rella", "Asana"],
    cover: { type: "svg", art: "hanko", kanji: "創" },
  },
  {
    slug: "kendo-club-website",
    title: "Kendo club website",
    category: "site",
    year: "2026",
    status: "in-progress",
    role: "Design & development",
    summary:
      "The showcase website of my kendo club: about the club, training schedule, gallery and news.",
    description:
      "I’m building this site alongside my studies. It’s still in progress and will show up here once it’s online.\n\nTo add: planned pages, stack, your approach.",
    tags: ["Web design", "Development", "In progress"],
    cover: { type: "svg", art: "web", label: "club-kendo.fr" },
  },
];
