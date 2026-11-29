// Careers content. When you have a vacancy, add it to `openings` and it appears on the Careers page.

export type Opening = {
  title: string;
  location: string;
  type: "Full-time" | "Contract";
  experience: string;
  description: string;
};

export const openings: Opening[] = [
  // Example:
  // {
  //   title: "Site Engineer (Civil)",
  //   location: "Kakkanad, Ernakulam",
  //   type: "Full-time",
  //   experience: "2+ years",
  //   description: "Supervise structural and finishing works on residential and commercial sites.",
  // },
];

export const roles = [
  "Site Engineers",
  "Supervisors",
  "Technical Foremen",
  "Shuttering Carpenters",
  "Steel Fixers",
  "Masons",
  "Tile Fixers",
  "Painters",
  "Fabricators",
];

export const careersEmail = "jerson@ecostoneengineers.com";
