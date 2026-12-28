export type ResourceCategory =
  | "Articles"
  | "Learning Materials"
  | "Guides"
  | "Opportunities"
  | "Announcements";

export interface ResourceItem {
  id: string;
  title: string;
  category: ResourceCategory;
  formatLabel: string;
  summary: string;
  audienceTag: string;
}

export const resourceCategories: ResourceCategory[] = [
  "Articles",
  "Learning Materials",
  "Guides",
  "Opportunities",
  "Announcements",
];

export const resources: ResourceItem[] = [
  {
    id: "getting-started-in-tech-guide",
    title: "Starting Your Technology Journey Without Prior Experience",
    category: "Guides",
    formatLabel: "Editorial Guide",
    summary:
      "A clear, jargon-free roadmap for beginners exploring software engineering, product design, and data—focused on taking a practical first step.",
    audienceTag: "Beginners & Starters",
  },
  {
    id: "open-web-engineering-curriculum",
    title: "Curated Open Web & Software Engineering Learning Path",
    category: "Learning Materials",
    formatLabel: "Learning Track",
    summary:
      "Structured open-access materials covering computing fundamentals, Git, modern web standards, and collaborative engineering workflows.",
    audienceTag: "Students & Self-Taught",
  },
  {
    id: "hackathon-preparation-playbook",
    title: "How to Prepare for Your First Hackathon",
    category: "Articles",
    formatLabel: "Playbook",
    summary:
      "Practical guidance on scoping a realistic prototype, forming a balanced team, shipping under time constraints, and presenting clearly.",
    audienceTag: "Builders & Teams",
  },
  {
    id: "scholarships-internships-board",
    title: "Curated Scholarships, Fellowships & Internships",
    category: "Opportunities",
    formatLabel: "Opportunity Feed",
    summary:
      "Verified global and African technology scholarships, open-source fellowships, and early-career engineering internships.",
    audienceTag: "All Members",
  },
  {
    id: "benin-city-launch-announcement",
    title: "Introducing TechBridge: Building From Benin City Across Africa",
    category: "Announcements",
    formatLabel: "Organisational Briefing",
    summary:
      "Our founding mandate, five core pillars, and how learners, engineers, and partner institutions can help shape our programmes.",
    audienceTag: "Ecosystem & Partners",
  },
  {
    id: "mentorship-readiness-checklist",
    title: "Making the Most of Technical Mentorship",
    category: "Guides",
    formatLabel: "Mentorship Guide",
    summary:
      "How mentees and mentors can structure productive conversations, set realistic milestones, and sustain long-term professional growth.",
    audienceTag: "Mentees & Mentors",
  },
];
