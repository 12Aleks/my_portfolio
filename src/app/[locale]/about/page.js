import { getTranslatedMetadata } from "@/app/[locale]/metadata";
import AboutPageClient from "./AboutPageClient";

export async function generateMetadata({ params }) {
    const { locale } = await params;
    return getTranslatedMetadata(locale, "about");
}

export default function AboutPage() {
    return <AboutPageClient />;
}
