// Services shown on the Services page and previewed on the Home page.
// `photo` is a project folder; its main.jpg is used.

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  points: string[];
  icon: "building" | "key" | "columns" | "pen" | "hammer" | "clipboard";
  photo: string; // project folder whose main photo illustrates this service
};

export const services: Service[] = [
  {
    slug: "building-construction",
    title: "Building Construction",
    short: "Homes, commercial blocks and institutions, from foundation to finish.",
    description:
      "We build residential, commercial, institutional and industrial buildings with our own engineers, supervisors and skilled trades, so the people who plan your project are the people who build it.",
    points: [
      "Residential homes and apartments",
      "Commercial and mixed-use buildings",
      "Schools, hostels and institutional campuses",
      "Factory and industrial buildings",
    ],
    icon: "building",
    photo: "Completed/residential_kothamangalam_abin",
  },
  {
    slug: "turnkey-projects",
    title: "Turnkey Projects",
    short: "One contract for civil, electrical, plumbing and interiors.",
    description:
      "Hand us the keys at the start and we hand them back at the end. Civil works, electrical, plumbing, flooring, painting and fixed interiors are all delivered under a single contract and a single point of contact.",
    points: [
      "Civil, electrical and plumbing works",
      "Flooring, tiling and painting",
      "Fixed interiors and furniture",
      "Landscaping, hardscapes and pools",
    ],
    icon: "key",
    photo: "Completed/residential_allapra",
  },
  {
    slug: "structural-works",
    title: "Structural Works",
    short: "RCC frames for multi-storey buildings, done right the first time.",
    description:
      "From foundations to the roof slab of an 8-storey building, our in-house shuttering carpenters, steel fixers and masons work with our own formwork, hoist and scaffolding to keep structures accurate and on schedule.",
    points: [
      "Foundations and RCC superstructures",
      "Multi-storey residential and commercial frames",
      "Retaining walls, tanks and drainage",
      "Owned formwork for 15,000 sq ft",
    ],
    icon: "columns",
    photo: "Ongoing/apartment_keezhillam",
  },
  {
    slug: "design-visualisation",
    title: "Design & 3D Visualisation",
    short: "Building design, detailing and photo-real 3D models.",
    description:
      "Our architect and engineers design and detail buildings, prepare photo-real 3D visualisations so you can see the result before work begins, and act as liaison for approvals from the authorities.",
    points: [
      "Architectural design and detailing",
      "Photo-real 3D renders and walkthroughs",
      "Structural and services coordination",
      "Approval and sanction liaison",
    ],
    icon: "pen",
    photo: "Ongoing/resort_varkala",
  },
  {
    slug: "renovation-facelift",
    title: "Renovation & Facelift",
    short: "New life for schools, offices, factories and homes.",
    description:
      "We renovate occupied and working buildings with minimum disruption: facelifts, extensions, flood-proofing, roof replacements and complete interior renewals.",
    points: [
      "Facelifts and building extensions",
      "Flood-proofing and yard raising",
      "Roof and rainwater system replacement",
      "Office and laboratory refits",
    ],
    icon: "hammer",
    photo: "Completed/school_kakkanad",
  },
  {
    slug: "project-management",
    title: "Project Management",
    short: "Planning, supervision, quality control and claims support.",
    description:
      "With over 35 years of construction leadership, we manage projects on our clients' behalf: planning, supervising contractors, controlling quality at every stage and, when needed, handling insurance claim settlements.",
    points: [
      "Planning, scheduling and cost control",
      "Site supervision and quality control",
      "Coordination of specialist contractors",
      "Insurance claim support after disasters",
    ],
    icon: "clipboard",
    photo: "Completed/office_panambilly_nagar",
  },
];

export const processSteps = [
  { title: "Consult", text: "We visit the site, understand your needs and budget, and advise on what is possible." },
  { title: "Design", text: "Plans, structural details and 3D visualisations, so you see it before we build it." },
  { title: "Approvals", text: "We prepare drawings and liaise with the authorities for sanctions and permits." },
  { title: "Build", text: "Our own team and machinery deliver the work, with quality checks at every stage." },
  { title: "Handover", text: "Final finishing, snag checks and a clean handover of a ready-to-use building." },
];
