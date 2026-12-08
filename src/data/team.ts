export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  /** Optional portrait in /public. Without it, initials are shown. */
  photo?: string;
  highlight?: string;
}

/**
 * Aqib Akram is the owner and Rashid Akram the site engineer. The crew entry is general wording from the original
 * design. Add portraits with the `photo` field. Leave the array empty to hide the section.
 */
export const team: TeamMember[] = [
  {
    id: "aqib",
    name: "Aqib Akram",
    role: "CEO & Owner",
    bio: "Owns and leads Zain & Co, looking after client projects and the quality of every finish.",
    highlight: "18+ years of experience",
  },
  {
    id: "rashid",
    name: "Rashid Akram",
    role: "Co-Founder & Site Engineer",
    bio: "Handles site visits and measurements, and supervises the work on site.",
    highlight: "18+ years of experience",
  },
  {
    id: "crew",
    name: "The Karigar Crew",
    role: "Master Karigars",
    bio: "Seasoned in-house craftsmen who hand-trowel every wall. No day-labourers on your finished surfaces.",
    highlight: "100% in-house trained",
  },
];
