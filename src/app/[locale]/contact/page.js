import { getTranslatedMetadata } from "@/app/[locale]/metadata";
import ContactPageClient from "./ContactPageClient";

export async function generateMetadata({ params }) {
    const { locale } = await params;
    return getTranslatedMetadata(locale, "contact");
}

export default function ContactPage() {
    return <ContactPageClient />;
}