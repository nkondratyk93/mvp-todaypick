export interface Article {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
}

export const articles: Article[] = [
  {
    slug: "things-to-do-when-bored-at-home",
    title: "50 Things to Do When You're Bored at Home (That Aren't Scrolling)",
    description:
      "Creative, physical, social, and learning activities for every energy level. Break the doom-scroll cycle with ideas that actually feel good.",
    date: "2025-03-21",
    readTime: "5 min read",
  },
  {
    slug: "how-to-beat-decision-fatigue",
    title:
      "How to Beat Decision Fatigue: Let Randomness Pick Your Next Activity",
    description:
      "Decision fatigue kills your free time. Learn why random activity generators reduce mental load and help you actually enjoy your downtime.",
    date: "2025-03-21",
    readTime: "5 min read",
  },
  {
    slug: "todaypick-vs-bored-button-vs-random-activity",
    title:
      "TodayPick vs The Bored Button vs Random Activity Generator: Which Actually Helps?",
    description:
      "An honest comparison of three popular boredom-busting tools. We break down features, filtering, and which one actually gets you off the couch.",
    date: "2025-03-21",
    readTime: "6 min read",
  },
];
