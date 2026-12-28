export interface Pillar {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  accent: "blue" | "teal";
  activities: string[];
  whoItServes: string;
  ctaLabel: string;
  ctaHref: string;
}

export const pillars: Pillar[] = [
  {
    id: "technology-education",
    number: "01",
    title: "Technology Education",
    shortTitle: "Education",
    summary:
      "Structured learning experiences, practical workshops, and beginner-friendly initiatives designed to build relevant technical skills.",
    description:
      "We help people acquire practical, industry-relevant technology skills through structured learning experiences, hands-on training, and open educational resources. Whether someone is writing their first line of code or deepening engineering fundamentals, our focus is clarity and real-world application.",
    image: "/images/pillar-education.jpg",
    imageAlt:
      "Instructor guiding young African students around laptops during a practical technology education workshop",
    accent: "blue",
    activities: [
      "Technical training sessions",
      "Practical hands-on workshops",
      "Structured learning programmes",
      "Technical discussions & study groups",
      "Beginner-friendly learning initiatives",
      "Career development sessions",
    ],
    whoItServes:
      "Beginners with zero technical background, university students, and self-taught learners seeking structured foundations.",
    ctaLabel: "Explore Learning Resources",
    ctaHref: "/resources",
  },
  {
    id: "hackathons-and-innovation",
    number: "02",
    title: "Hackathons & Innovation",
    shortTitle: "Innovation",
    summary:
      "Environments where builders collaborate, experiment, and engineer practical solutions to real-world problems.",
    description:
      "Innovation thrives when people have space to experiment together. TechBridge designs physical and virtual hackathons, innovation challenges, and collaborative building sessions where participants turn ideas into working prototypes and showcase their work.",
    image: "/images/pillar-hackathon.jpg",
    imageAlt:
      "Team of young African developers and designers collaborating around laptops and whiteboards at a hackathon",
    accent: "teal",
    activities: [
      "Physical hackathons",
      "Virtual hackathons",
      "Innovation challenges",
      "Collaborative building sessions",
      "Project showcases & demo days",
      "Community-led technology initiatives",
    ],
    whoItServes:
      "Developers, designers, product thinkers, and students ready to test ideas and ship collaborative projects.",
    ctaLabel: "View Event Formats",
    ctaHref: "/events",
  },
  {
    id: "community-and-networking",
    number: "03",
    title: "Community & Networking",
    shortTitle: "Community",
    summary:
      "Connecting people across Benin City and Africa through meetups, virtual hangouts, peer learning, and shared projects.",
    description:
      "Technology is not only about writing code—it is also about relationships, knowledge sharing, and mutual support. We are cultivating an inclusive community where beginners and experienced practitioners connect, exchange ideas, and build together.",
    image: "/images/pillar-community.jpg",
    imageAlt:
      "African software engineers and designers engaged in conversation at a community meetup",
    accent: "blue",
    activities: [
      "Virtual hangouts",
      "In-person community meetups",
      "Developer & design discussions",
      "Networking events",
      "Guest speaker sessions",
      "Peer learning & community projects",
    ],
    whoItServes:
      "Anyone interested in technology—from curious newcomers to seasoned engineers looking for a purposeful peer network.",
    ctaLabel: "Join the Community",
    ctaHref: "/community",
  },
  {
    id: "mentorship-and-opportunities",
    number: "04",
    title: "Mentorship & Opportunities",
    shortTitle: "Mentorship",
    summary:
      "Connecting emerging talent with experienced practitioners, career guidance, scholarships, and industry pathways.",
    description:
      "Access to the right guidance at the right moment can change a career trajectory. TechBridge aims to bridge the gap between learning and meaningful participation by facilitating mentorship initiatives, career conversations, and curated opportunity sharing.",
    image: "/images/pillar-mentorship.jpg",
    imageAlt:
      "Experienced African software engineer mentoring a young developer over code on a laptop",
    accent: "teal",
    activities: [
      "Mentorship initiatives",
      "Career guidance & portfolio reviews",
      "Industry conversations",
      "Scholarship & fellowship announcements",
      "Internship & employment opportunity sharing",
      "Pathways with technology organisations",
    ],
    whoItServes:
      "Emerging builders seeking direction and experienced professionals willing to invest time in guiding others.",
    ctaLabel: "Get Involved as a Mentor",
    ctaHref: "/contact?enquiry=volunteer",
  },
  {
    id: "industry-collaboration",
    number: "05",
    title: "Industry Collaboration",
    shortTitle: "Collaboration",
    summary:
      "Partnering with technology companies, universities, innovation hubs, and institutions to scale impact across Africa.",
    description:
      "Building a resilient African technology ecosystem requires coordinated effort. TechBridge seeks purposeful, long-term collaborations with technology companies, educational institutions, nonprofits, and strategic sponsors to co-create programmes that expand access and opportunity.",
    image: "/images/pillar-industry.jpg",
    imageAlt:
      "Technology leaders and educators collaborating in a modern African innovation hub meeting room",
    accent: "blue",
    activities: [
      "Corporate & technology company partnerships",
      "University & educational institution programmes",
      "Engineering & industry professional engagement",
      "Innovation hub & nonprofit collaborations",
      "Event & programme sponsorships",
      "Strategic ecosystem initiatives",
    ],
    whoItServes:
      "Technology companies, universities, innovation hubs, nonprofits, and sponsors aligned with our mission.",
    ctaLabel: "Partner With TechBridge",
    ctaHref: "/contact?enquiry=partnership",
  },
];
