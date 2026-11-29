import type { Metadata } from "next";
import ProjectsListing from "@/components/ProjectsListing";

export const metadata: Metadata = {
  title: "Ongoing Projects",
  description:
    "Construction projects Ecostone Engineers & Modelers is building right now in Kerala and Tamil Nadu: apartments, hostels, homes, a resort, a gym and industrial renovations.",
  alternates: { canonical: "/projects/ongoing/" },
};

export default function OngoingProjectsPage() {
  return <ProjectsListing status="ongoing" />;
}
