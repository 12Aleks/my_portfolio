import { Inter, Permanent_Marker } from "next/font/google";
import "../globals.css";
import clsx from "clsx";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import I18nProvider from "../i18nProvider";
import { getTranslatedMetadata } from "@/app/[locale]/metadata";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { BackgroundLayer, Widgets } from "@/components/ClientWidgets";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

const permanentMarker = Permanent_Marker({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-permanent-marker",
    display: "swap",
});

export async function generateMetadata({ params }) {
    const { locale } = await params;
    return getTranslatedMetadata(locale, "home");
}

export default async function RootLayout({ children, params }) {
    const { locale } = await params;

    return (
        <html lang={locale === "ua" ? "uk" : locale}>
        <body
            className={clsx(
                inter.variable,
                permanentMarker.variable,
                "font-inter bg-background text-foreground min-h-screen flex flex-col relative"
            )}
        >
        <I18nProvider locale={locale}>
            <BackgroundLayer />
            <Navbar />
            <main>{children}</main>
            <Footer />
            <Widgets />
            <SpeedInsights />
        </I18nProvider>
        </body>
        </html>
    );
}