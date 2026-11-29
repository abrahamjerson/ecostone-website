// Company-wide details used across the site. Change them here, not in the pages.

export const site = {
  name: "Ecostone Engineers & Modelers",
  shortName: "Ecostone",
  url: "https://ecostoneengineers.com",
  tagline: "Building contractors in Kakkanad, Ernakulam",
  description:
    "Ecostone Engineers & Modelers is a construction firm in Kakkanad, Ernakulam, delivering residential, commercial, institutional and industrial projects in Kerala, Tamil Nadu and beyond: structural work, turnkey construction, renovation, design and project management.",
  founded: 2016,
  managingPartner: "Jerson Devassy",
  phones: [
    { display: "+91 94464 67632", tel: "+919446467632" },
    { display: "+91 81291 56991", tel: "+918129156991" },
  ],
  whatsapp: "919446467632",
  email: "jerson@ecostoneengineers.com",
  address: {
    lines: ["Door No 31/643, Pulikkallum Road", "Chembumukku, Kakkanad", "Ernakulam, Kerala 682030"],
    street: "Door No 31/643, Pulikkallum Road, Chembumukku",
    locality: "Kakkanad",
    region: "Kerala",
    postalCode: "682030",
    country: "IN",
  },
  mapQuery: "Chembumukku, Kakkanad, Ernakulam, Kerala 682030",
  hours: "Monday to Saturday, 9:00 AM to 6:00 PM",
  gstin: "32AAKFE5099D1ZG",
  firmRegNo: "2971/2023",
  // Paste the Access Key from web3forms.com here (it is safe to be public).
  web3formsKey: "cfa56606-1fbf-4fdd-93d3-4ed0be07b1c3",
};

export const whatsappLink = (text = "Hello Ecostone, I'd like to discuss a project.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { label: "Home", href: "/" },
  {
    label: "Projects",
    href: "/projects/ongoing/",
    children: [
      { label: "Ongoing Projects", href: "/projects/ongoing/" },
      { label: "Completed Projects", href: "/projects/completed/" },
    ],
  },
  { label: "Services", href: "/services/" },
  { label: "Careers", href: "/careers/" },
  { label: "Contact", href: "/contact/" },
];

export const stats = [
  { value: 35, suffix: "+", label: "Years of construction experience" },
  { value: 25, suffix: "+", label: "Projects completed in the last 5 years" },
  { value: 84, suffix: "", label: "Member in-house team" },
  { value: 5.5, prefix: "₹", suffix: " Cr", label: "Largest single project", decimals: 1 },
];

export const clients = [
  "A V Thomas & Co Ltd",
  "Vikram Sarabhai Science School",
  "AMHA Thrissur",
  "DCP Happy Homes",
  "David Roots Pvt Ltd",
  "Maxwell",
  "Arra Artistry",
];

export const team = [
  { role: "Project Manager", count: 1 },
  { role: "Senior Engineer", count: 1 },
  { role: "Architect", count: 1 },
  { role: "Accountant", count: 1 },
  { role: "Junior Site Engineers", count: 2 },
  { role: "Supervisors", count: 2 },
  { role: "Technical Foremen", count: 2 },
  { role: "Labour Heads", count: 6 },
  { role: "Shuttering Carpenters", count: 10 },
  { role: "Steel Fixers", count: 8 },
  { role: "Masons", count: 13 },
  { role: "Tile Fixers", count: 5 },
  { role: "Fabricators", count: 5 },
  { role: "Painters", count: 7 },
  { role: "Helpers", count: 20 },
];

export const machinery = [
  { item: "Concrete mixers", qty: "5" },
  { item: "Vibrators (petrol)", qty: "8" },
  { item: "Vibrators (electric)", qty: "20" },
  { item: "Formwork system", qty: "15,000 sq ft" },
  { item: "Construction hoist", qty: "1" },
  { item: "Scaffolding system", qty: "5,000 sq ft" },
  { item: "Steel fabrication equipment", qty: "For 10 fabricators" },
  { item: "Demolition equipment", qty: "11" },
  { item: "Bench drilling machines", qty: "2" },
  { item: "Cut-off machines", qty: "12" },
];
