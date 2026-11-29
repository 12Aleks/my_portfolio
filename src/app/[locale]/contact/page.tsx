import type { Metadata } from "next";
import { getTranslatedMetadata } from "@/app/[locale]/metadata";
import ContactPageClient from "./ContactPageClient";

type Props = {
    params: { locale: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return getTranslatedMetadata(locale, "contact");
}

export default function ContactPage() {
    return <ContactPageClient />;
}