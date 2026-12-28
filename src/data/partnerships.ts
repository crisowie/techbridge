export interface PartnershipCategory {
  id: string;
  title: string;
  description: string;
  examples: string[];
}

export const partnershipCategories: PartnershipCategory[] = [
  {
    id: "corporate",
    title: "Corporate Partnerships",
    description:
      "Collaborate with TechBridge to support technical training, engineering talks, and talent pipelines across Nigeria and Africa.",
    examples: [
      "Co-branded technical workshops & engineering talks",
      "Real-world problem statements for hackathons",
      "Internship and graduate pathway visibility",
    ],
  },
  {
    id: "educational",
    title: "Educational Partnerships",
    description:
      "Partner with universities, polytechnics, and learning institutions to bridge academic theory with practical industry skills.",
    examples: [
      "Campus developer workshops & study groups",
      "Student hackathon hosting & mentorship",
      "Curriculum alignment with modern engineering practices",
    ],
  },
  {
    id: "sponsorships",
    title: "Sponsorships",
    description:
      "Provide financial or infrastructure support that keeps TechBridge workshops, hackathons, and learning programmes accessible.",
    examples: [
      "Event venue, internet, and hardware access support",
      "Hackathon prizes and prototype micro-grants",
      "Learning scholarships for underrepresented participants",
    ],
  },
  {
    id: "community",
    title: "Community Collaborations",
    description:
      "Join forces with innovation hubs, developer groups, and nonprofits to amplify reach and avoid siloed efforts.",
    examples: [
      "Joint meetups and regional tech gatherings",
      "Shared speaker networks and resource libraries",
      "Cross-community open-source projects",
    ],
  },
  {
    id: "mentorship",
    title: "Mentorship Partnerships",
    description:
      "Enable experienced engineers, designers, and product leaders within your organisation to mentor emerging African talent.",
    examples: [
      "Structured 1:1 or small-group mentorship cohorts",
      "Portfolio, resume, and technical interview reviews",
      "Guest speaker sessions on industry craft",
    ],
  },
];
