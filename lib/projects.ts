// =====================================================================
//  YOUR WORK. This is the only file you edit to add or change projects.
//
//  To add a project, copy one block below and fill in:
//    title     name shown on the site (required)
//    live      the business's real website link (required once it is live)
//    tags      short description of what you did, e.g. "Website, Booking"
//    year      e.g. "2026"
//    featured  true = shown on the home page (keep it to 5), leave out = only on the All work page
//  Optional: image ("/work/name.jpg" saved in /public/work), video, blurb, client, result.
//  Colours, page address and the rest are filled in automatically.
// =====================================================================

type Input = {
  title: string; live?: string; tags: string; year: string; featured?: boolean;
  image?: string; video?: string; slug?: string; client?: string; blurb?: string; result?: string;
};

const projectList: Input[] = [
  // ---- the 5 featured projects (shown on the home page) ----
  {
    title: "Vietnam Top Team", live: "https://topteam.vercel.app/", tags: "Website, Class schedule", year: "2026", featured: true,
    client: "MMA academy, Hanoi",
    blurb: "A bold website for a Hanoi MMA, BJJ and Muay Thai academy, with programs, pricing, a class schedule and a free-trial sign-up.",
  },
  {
    title: "Youtube", live: "https://www.youtube.com/", tags: "Website, Class schedule", year: "2026", featured: true,
    client: "MMA academy, Hanoi",
    blurb: "A bold website for a Hanoi MMA, BJJ and Muay Thai academy, with programs, pricing, a class schedule and a free-trial sign-up.",
  },
  { title: "Project 3", live: "", tags: "Website", year: "2026", featured: true },
  { title: "Project 4", live: "", tags: "Website", year: "2026", featured: true },
  { title: "Project 5", live: "", tags: "Website", year: "2026", featured: true },
  { title: "Project 6", live: "", tags: "Website", year: "2026", featured: true }

  // ---- more work (shown only on the All work page). Copy this template: ----
  // { title: "Business name", live: "https://their-site.com", tags: "Website", year: "2026" },
];

const palette = [["#7B8CFF", "#2A3270"], ["#FFB48A", "#7A3E5C"], ["#8FE3CF", "#1F5A63"], ["#C9A6FF", "#3B2A78"], ["#FF8FA3", "#5C2A3E"]];
const slugify = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const projects = projectList.map((p, i) => ({
  featured: false, live: "", image: "", video: "",
  slug: slugify(p.title), client: p.title,
  blurb: `A website built for ${p.client ?? p.title}.`,
  result: "Details coming soon.",
  from: palette[i % palette.length][0], to: palette[i % palette.length][1],
  ...p,
}));

export type Project = (typeof projects)[number];
