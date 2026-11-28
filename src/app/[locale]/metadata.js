const SITE_URL = "https://www.frontendpolska.pl";
const SITE_NAME = "Oleksii Koba";
const TITLE_SUFFIX = {
    pl: "Oleksii Koba | Front-End Developer",
    en: "Oleksii Koba | Front-End Developer",
    de: "Oleksii Koba | Front-End-Entwickler",
    ru: "Oleksii Koba | Front-End разработчик",
    ua: "Oleksii Koba | Front-End розробник",
};

const LOCALES = ["pl", "en", "de", "ru", "ua"];

const HREFLANG = { pl: "pl", en: "en", de: "de", ru: "ru", ua: "uk" };
const OG_LOCALE = { pl: "pl_PL", en: "en_US", de: "de_DE", ru: "ru_RU", ua: "uk_UA" };

const PAGE_PATH = { home: "", project: "/projects", about: "/about", contact: "/contact" };

const loaders = {
    pl: () => import("../../../messages/pl.json"),
    en: () => import("../../../messages/en.json"),
    de: () => import("../../../messages/de.json"),
    ru: () => import("../../../messages/ru.json"),
    ua: () => import("../../../messages/ua.json"),
};

export async function getTranslatedMetadata(locale, page = "home") {
    const safeLocale = LOCALES.includes(locale) ? locale : "pl";

    let messages;
    try {
        messages = (await loaders[safeLocale]()).default;
    } catch (error) {
        console.error("Error loading metadata:", error);
        messages = (await loaders.pl()).default; // фолбэк на польский, а не на "Default Title"
    }

    const meta = messages.metadata;
    const isHome = page === "home";
    const pageMeta = isHome ? meta : meta[page];

    const title = isHome
        ? meta.title
        : `${pageMeta.title} – ${TITLE_SUFFIX[safeLocale]}`;
    const description = pageMeta.description;

    const ogTitle = isHome ? meta.og.title : title;
    const ogDescription = isHome ? meta.og.description : description;

    const path = `/${safeLocale}${PAGE_PATH[page] ?? ""}`;

    const languages = Object.fromEntries(
        LOCALES.map((l) => [HREFLANG[l], `/${l}${PAGE_PATH[page] ?? ""}`])
    );
    languages["x-default"] = `/en${PAGE_PATH[page] ?? ""}`;

    const ogImage = {
        url: "/imageMeta.webp",
        width: 1200,
        height: 630,
        alt: "Oleksii Koba – Front-End Developer",
    };

    return {
        metadataBase: new URL(SITE_URL),
        title: { absolute: title },
        description,
        alternates: {
            canonical: path,
            languages,
        },
        openGraph: {
            type: "website",
            siteName: SITE_NAME,
            url: path,
            locale: OG_LOCALE[safeLocale],
            alternateLocale: LOCALES.filter((l) => l !== safeLocale).map((l) => OG_LOCALE[l]),
            title: ogTitle,
            description: ogDescription,
            images: [ogImage],
        },
        twitter: {
            card: "summary_large_image",
            title: ogTitle,
            description: ogDescription,
            images: [ogImage.url],
        },
        icons: {
            icon: "/favicone/favicon.ico",
        },
        verification: {
            google: "v_-x7X5kpJOUjhB5nobmzbxTYpI5xR99uzAXWLs14aU",
        },
    };
}