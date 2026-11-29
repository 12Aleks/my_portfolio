const SITE_URL = "https://www.frontendpolska.pl";

const LOCALES = ["pl", "en", "de", "ru", "ua"];
const HREFLANG = { pl: "pl", en: "en", de: "de", ru: "ru", ua: "uk" };

// Язык для x-default. Если английская версия ещё не готова, оставь "pl"
const DEFAULT_LOCALE = "pl";

// lastModified: реальная дата последнего изменения страницы
const PAGES = [
    { path: "", lastModified: "2026-11-28" },
    { path: "/projects", lastModified: "2026-11-28" },
    { path: "/about", lastModified: "2026-11-28" },
    { path: "/contact", lastModified: "2026-11-28" },
    { path: "/privacy-policy", lastModified: "2026-01-01" },
    { path: "/cookies-policy", lastModified: "2026-01-01" },
];

export default function sitemap() {
    return PAGES.flatMap(({ path, lastModified }) =>
        LOCALES.map((locale) => ({
            url: `${SITE_URL}/${locale}${path}`,
            lastModified,
            alternates: {
                languages: {
                    ...Object.fromEntries(
                        LOCALES.map((l) => [HREFLANG[l], `${SITE_URL}/${l}${path}`])
                    ),
                    "x-default": `${SITE_URL}/${DEFAULT_LOCALE}${path}`,
                },
            },
        }))
    );
}