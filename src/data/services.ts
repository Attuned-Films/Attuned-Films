/**
 * SERVICES
 * Shown on /services and in a short list on the homepage.
 * Keep each description to one or two sentences.
 */
export type Service = {
  title: string;
  description: string;
  includes: string[];
};

export const services: Service[] = [
  {
    title: "Cinematography",
    description:
      "Director of Photography for documentaries, brand campaigns and short films, on location anywhere in Australia or overseas.",
    includes: ["Camera & lighting", "Water and outdoor shoots", "Event coverage"],
  },
  {
    title: "Pre-Production",
    description:
      "Working closely with you from the first idea: concept, treatment, shot planning and logistics before a camera rolls.",
    includes: ["Concept & treatment", "Shot lists & scheduling", "Location scouting"],
  },
  {
    title: "Post-Production / Editing",
    description:
      "Editing, grade and sound design, from 15-second social cuts to feature-length documentaries.",
    includes: ["Edit & story", "Colour grade", "Sound design", "Social cut-downs (16:9, 9:16)"],
  },
  {
    title: "Videography",
    description:
      "Content for brands and events: campaign assets, tutorials, info series and event recaps delivered ready for web and social.",
    includes: ["Brand content", "Tutorials & info series", "Event recaps", "Photography"],
  },
];
