export type EventCategory =
  | "Hackathon"
  | "Virtual Hangout"
  | "Technical Workshop"
  | "Training Programme"
  | "Community Meetup"
  | "Guest Speaker Session";

export type EventStatus = "Upcoming" | "Past";

export interface TechBridgeEvent {
  slug: string;
  title: string;
  category: EventCategory;
  status: EventStatus;
  dateLabel: string;
  location: string;
  isVirtual: boolean;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  registrationUrl: string;
  agendaHighlights: string[];
  targetAudience: string;
}

export const eventCategories: EventCategory[] = [
  "Hackathon",
  "Virtual Hangout",
  "Technical Workshop",
  "Training Programme",
  "Community Meetup",
  "Guest Speaker Session",
];

export const events: TechBridgeEvent[] = [
  {
    slug: "benin-city-builders-hackathon",
    title: "Benin City Builders Hackathon",
    category: "Hackathon",
    status: "Upcoming",
    dateLabel: "Schedule To Be Announced",
    location: "Benin City, Nigeria",
    isVirtual: false,
    shortDescription:
      "A 48-hour collaborative building sprint bringing together developers, designers, and problem-solvers to engineer practical solutions.",
    fullDescription:
      "TechBridge's flagship hackathon brings multidisciplinary teams together around civic, educational, and infrastructure challenges, supported by technical mentors and culminating in an open project showcase.",
    image: "/images/pillar-hackathon.jpg",
    imageAlt: "Developers collaborating around laptops at a hackathon",
    registrationUrl: "",
    agendaHighlights: [
      "Problem framing & multidisciplinary team formation",
      "Hands-on prototyping with dedicated mentor check-ins",
      "Technical architecture & product feedback",
      "Open demo showcase & community review",
    ],
    targetAudience: "Developers, UI/UX designers, students, and product builders.",
  },
  {
    slug: "foundations-web-engineering-workshop",
    title: "Foundations of Web Engineering",
    category: "Technical Workshop",
    status: "Upcoming",
    dateLabel: "Schedule To Be Announced",
    location: "Benin City, Nigeria & Hybrid",
    isVirtual: false,
    shortDescription:
      "A beginner-friendly, hands-on workshop introducing core web architecture, version control, and modern frontend workflows.",
    fullDescription:
      "Designed for newcomers and early-stage students, this practical workshop demystifies how the modern web works through guided exercises, pair programming, and structured take-home resources.",
    image: "/images/pillar-education.jpg",
    imageAlt: "Instructor guiding students at a practical technology workshop",
    registrationUrl: "",
    agendaHighlights: [
      "How the web works: browsers, servers, and APIs",
      "Hands-on Git & collaborative engineering workflows",
      "Building and deploying a responsive interface",
      "Structured next steps & self-study roadmap",
    ],
    targetAudience: "Beginners, students, and aspiring software developers.",
  },
  {
    slug: "african-tech-open-hangout",
    title: "TechBridge Open Virtual Hangout",
    category: "Virtual Hangout",
    status: "Upcoming",
    dateLabel: "Schedule To Be Announced",
    location: "Virtual (Pan-African)",
    isVirtual: true,
    shortDescription:
      "An open virtual gathering for builders across Africa to share what they are learning, ask questions, and connect with peers.",
    fullDescription:
      "Our virtual hangout ensures geography is never a barrier to participation. Members join from across the continent to discuss technical topics, share project progress, and meet collaborators.",
    image: "/images/pillar-community.jpg",
    imageAlt: "Tech community members connecting and discussing ideas",
    registrationUrl: "",
    agendaHighlights: [
      "Community introductions & member spotlights",
      "Open Q&A on learning paths and career growth",
      "Lightning demos of member projects",
      "Focused networking discussions",
    ],
    targetAudience: "All community members, from beginners to experienced practitioners.",
  },
  {
    slug: "industry-conversations-engineering-in-practice",
    title: "Industry Conversations: Engineering in Practice",
    category: "Guest Speaker Session",
    status: "Upcoming",
    dateLabel: "Schedule To Be Announced",
    location: "Virtual & Benin City",
    isVirtual: true,
    shortDescription:
      "Candid fireside conversations with experienced engineers, designers, and founders on building resilient systems and careers.",
    fullDescription:
      "Guest speaker sessions bridge the gap between foundational learning and real-world engineering practice. Practitioners share lessons from production systems, teamwork, and navigating the global technology industry.",
    image: "/images/pillar-mentorship.jpg",
    imageAlt: "Experienced engineer mentoring a developer",
    registrationUrl: "",
    agendaHighlights: [
      "Practitioner talk & real-world architecture case study",
      "Unfiltered Q&A with attendees",
      "Actionable career & technical growth takeaways",
    ],
    targetAudience: "Students, early-career developers, and mid-level professionals.",
  },
  {
    slug: "benin-city-community-meetup",
    title: "Benin City Community Meetup",
    category: "Community Meetup",
    status: "Upcoming",
    dateLabel: "Schedule To Be Announced",
    location: "Benin City, Nigeria",
    isVirtual: false,
    shortDescription:
      "An in-person gathering in Benin City for technologists, students, and enthusiasts to connect, learn, and build local momentum.",
    fullDescription:
      "Rooted in our founding city, this meetup brings local builders into the same room for lightning talks, peer networking, and collaborative planning around regional technology initiatives.",
    image: "/images/pillar-community.jpg",
    imageAlt: "African technology community members networking at a meetup",
    registrationUrl: "",
    agendaHighlights: [
      "Welcome & TechBridge community updates",
      "Two focused community lightning talks",
      "Open networking & collaboration tables",
    ],
    targetAudience: "Benin City developers, designers, students, and tech enthusiasts.",
  },
  {
    slug: "applied-software-foundations-cohort",
    title: "Applied Software Foundations Cohort",
    category: "Training Programme",
    status: "Upcoming",
    dateLabel: "Schedule To Be Announced",
    location: "Hybrid (Benin City + Online)",
    isVirtual: false,
    shortDescription:
      "A multi-week structured training programme combining guided instruction, peer study groups, and a capstone team project.",
    fullDescription:
      "Our training cohort takes committed learners from foundational concepts to building a complete collaborative project, supported by structured milestones and mentor code reviews.",
    image: "/images/pillar-industry.jpg",
    imageAlt: "Educators and tech professionals planning training programmes",
    registrationUrl: "",
    agendaHighlights: [
      "Weekly structured workshops & guided exercises",
      "Peer accountability & code review sessions",
      "Capstone project build & public presentation",
    ],
    targetAudience: "Committed learners ready for structured multi-week skill development.",
  },
];
