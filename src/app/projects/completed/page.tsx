import type { Metadata } from "next";
import ProjectsListing from "@/components/ProjectsListing";

export const metadata: Metadata = {
  title: "Completed Projects",
  description:
    "Schools, offices, factories, commercial buildings and homes completed by Ecostone Engineers & Modelers in Kerala, Tamil Nadu and beyond.",
  alternates: { canonical: "/projects/completed/" },
};

export default function CompletedProjectsPage() {
  return <ProjectsListing status="completed" />;
}
