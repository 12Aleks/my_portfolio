import { getTranslatedMetadata } from "@/app/[locale]/metadata";
import ProjectsPageClient from "./ProjectsPageClient";

export async function generateMetadata({ params }) {
    const { locale } = await params;
    return getTranslatedMetadata(locale, "project");
}

export default function ProjectsPage() {
    return <ProjectsPageClient />;
}