export const profile = {
  firstName: "Kaori",
  lastName: "Panzani",
  role: "Last year student in multimedia writing",
  statusLine: "open to internship & freelance",
  tagline:
    "Digital communication and multimedia creation assistant during my first internship at Konst Creative Studio. Here I gather what I’ve made, and what I’m still making.",
  bio:
    "Final-year student in multimedia writing. I did my first internship at Konst Creative Studio, where I created social media content, visuals and videos. I like giving brands a real voice with simple, well-executed ideas.",
  email: "kaori.panzani@email.com",
  linkedin: "https://www.linkedin.com/in/your-profile",
  instagram: "https://www.instagram.com/your.account",
  photo: null,
  skills: ["Figma", "Canva", "CapCut", "Illustrator", "GitHub", "Premiere Pro"],
};

export const internship = {
  company: "Konst Creative Studio",
  role: "Digital communication & multimedia creation assistant",
  period: "2025",
  missions: [
    "Social media management: posts and editorial planning",
    "Visual and poster design",
    "Video editing, short formats",
    "Community management and comment replies",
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
    year: "2025",
    status: "done",
    role: "Digital communication & multimedia creation assistant",
    summary:
      "My first professional work: social media, visuals and videos for the studio’s clients.",
    description:
      "During this internship I took part in the studio’s day-to-day digital communication. Replace this text with your concrete achievements.\n\nTo add: what you did, what you learned, a metric if you have one.",
    tags: ["Social media", "Visuals", "Video editing", "Community management"],
    cover: { type: "svg", art: "hanko", kanji: "創" },
  },
  {
    slug: "kendo-club-website",
    title: "Kendo club website",
    category: "site",
    year: "2025",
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
