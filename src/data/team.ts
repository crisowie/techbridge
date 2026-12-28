export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  location?: string;
  image?: string;
  linkedinUrl?: string;
}

/**
 * Editable data source for TechBridge leadership & team members.
 * Intentionally empty until verified team biographies and photographs are supplied.
 * Never invent names, photos, qualifications, or biographies.
 */
export const teamMembers: TeamMember[] = [];

export const openLeadershipRoles = [
  {
    role: "Programme & Curriculum Lead",
    focus: "Designing beginner-friendly workshops and structured technical training.",
  },
  {
    role: "Community & Events Coordinator",
    focus: "Organising Benin City meetups, virtual hangouts, and hackathons.",
  },
  {
    role: "Partnerships & Outreach Lead",
    focus: "Building relationships with universities, tech companies, and sponsors.",
  },
];
