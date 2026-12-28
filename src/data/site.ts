export const siteConfig = {
  name: "TechBridge",
  tagline: "Bridging People, Technology and Opportunities.",
  shortDescription:
    "An independent, mission-driven nonprofit African technology organisation making technology education, innovation, and industry opportunities more accessible — starting in Benin City, Nigeria.",
  location: {
    city: "Benin City",
    state: "Edo State",
    country: "Nigeria",
    regionAmbition: "Expanding Across Africa",
  },
  mission:
    "To make technology more accessible, create opportunities for people to develop relevant technological skills, encourage innovation and build meaningful connections between individuals, communities and the technology industry.",
  vision:
    "An Africa where people have the knowledge, resources, networks and opportunities to participate meaningfully in the global technology ecosystem.",
  values: [
    {
      title: "Accessibility",
      description:
        "Making technology education and opportunities accessible to more people, regardless of their starting point.",
    },
    {
      title: "Innovation",
      description:
        "Encouraging experimentation, creativity and practical problem-solving to address real-world challenges.",
    },
    {
      title: "Collaboration",
      description:
        "Bringing people together to build, learn and solve problems across disciplines and experience levels.",
    },
    {
      title: "Community",
      description:
        "Creating an environment where people can connect, contribute and grow alongside peers and practitioners.",
    },
    {
      title: "Growth",
      description:
        "Supporting continuous learning and professional development from first principles to industry readiness.",
    },
    {
      title: "Opportunity",
      description:
        "Connecting talent with resources, mentorship and meaningful opportunities in the global tech ecosystem.",
    },
  ],
  contact: {
    generalEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    partnershipsEmail: process.env.NEXT_PUBLIC_PARTNERSHIPS_EMAIL || "",
  },
  communityInvite: {
    url: process.env.NEXT_PUBLIC_COMMUNITY_INVITE_URL || "",
  },
  socials: [
    {
      name: "GitHub",
      href: process.env.NEXT_PUBLIC_SOCIAL_GITHUB || "",
    },
    {
      name: "LinkedIn",
      href: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "",
    },
    {
      name: "X (Twitter)",
      href: process.env.NEXT_PUBLIC_SOCIAL_X || "",
    },
    {
      name: "YouTube",
      href: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE || "",
    },
  ],
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "What We Do", href: "/what-we-do" },
    { label: "Events", href: "/events" },
    { label: "Community", href: "/community" },
    { label: "Resources", href: "/resources" },
    { label: "Contact", href: "/contact" },
  ],
  audiences: [
    {
      title: "Beginners & Career Starters",
      description:
        "Taking your first steps into technology with zero prior experience? We are building welcoming, structured pathways to help you start with confidence.",
    },
    {
      title: "Students & Enthusiasts",
      description:
        "Looking to move beyond theory? Practice real-world engineering, design, and product thinking through workshops, projects, and hackathons.",
    },
    {
      title: "Developers & Professionals",
      description:
        "Experienced engineers, designers, and product builders can collaborate on community initiatives, mentor emerging talent, and share practical expertise.",
    },
    {
      title: "Companies & Institutions",
      description:
        "Organisations, universities, and sponsors can partner with us to expand technical education, support innovation challenges, and discover African talent.",
    },
  ],
} as const;
