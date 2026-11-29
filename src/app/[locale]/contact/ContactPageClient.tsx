"use client";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import FormComponent from "@/components/contact/FormComponent";
import SceneGate from "./components/SceneGate";
import bg from "../../../../public/background/japan_castle_1.webp";

const RenderModel = dynamic(() => import("@/components/RenderModel"), { ssr: false });
const BambooModel = dynamic(
    () => import("@/components/model/BambooModel").then((mod) => mod.BambooModel),
    { ssr: false }
);
const PineModel = dynamic(
    () => import("@/components/model/PineModel").then((mod) => mod.PineModel),
    { ssr: false }
);

const BAMBOO_CONFIG = {
    floatAmplitude: 0.01,
    floatSpeed: 0.4,
    swayAmplitude: 0.004,
    swaySpeed: 0.5,
} as const;

const PINE_CONFIG = {
    floatAmplitude: 0.01,
    floatSpeed: 0.56,
    swayAmplitude: 0.005,
    swaySpeed: 0.5,
    rotateY: 0,
    light: 1,
} as const;

// Необязательно: NEXT_PUBLIC_CONTACT_EMAIL в .env.local и на Vercel
const CONTACT_EMAIL: string | undefined = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

export default function ContactPageClient() {
    const t = useTranslations("contact");

    return (
        <div className="relative flex min-h-screen w-full flex-col items-center justify-center px-8 xs:px-16 lg:px-32 py-20">

            <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
                <Image
                    src={bg}
                    alt=""
                    fill
                    sizes="100vw"
                    quality={60}
                    className="object-cover opacity-10"
                />
            </div>

            <SceneGate minWidth={768}>
                <div
                    aria-hidden="true"
                    className="pointer-events-none fixed -left-[42vw] -z-50 h-4/5 w-full md:top-80 lg:top-0 lg:h-screen"
                >
                    <RenderModel light="night">
                        <BambooModel config={BAMBOO_CONFIG} />
                    </RenderModel>
                </div>
            </SceneGate>

            <section
                aria-labelledby="contact-title"
                className="relative flex flex-col items-center justify-center space-y-2 text-white 3xl:space-y-8"
            >
                <h1
                    id="contact-title"
                    className="mb-5 text-3xl font-bold text-amber-600 xl:text-4xl 2xl:mb-10 2xl:text-5xl 3xl:mb-20 3xl:text-7xl"
                >
                    {t("title")}
                </h1>

                <div className="flex w-full flex-col items-center justify-center space-y-6 sm:w-3/4">
                    <p className="text-center text-light">{t("description")}</p>
                </div>

                <FormComponent />

                {CONTACT_EMAIL && (
                    <p className="pt-4 text-center text-sm text-white/70">
                        {t("orEmail")}{" "}
                        <a
                            href={`mailto:${CONTACT_EMAIL}`}
                            className="underline transition-colors hover:text-amber-600"
                        >
                            {CONTACT_EMAIL}
                        </a>
                    </p>
                )}
            </section>

            {/* Сосна: minWidth={0} оставляет её и на телефоне; поставь 768, чтобы убрать */}
            <SceneGate minWidth={0}>
                <div
                    aria-hidden="true"
                    className="pointer-events-none fixed left-[5vw] top-36 -z-30 h-[85vh] w-full sm:left-[10vw] md:left-[42vw] md:top-0 lg:h-screen"
                >
                    <RenderModel light="night">
                        <PineModel config={PINE_CONFIG} />
                    </RenderModel>
                </div>
            </SceneGate>
        </div>
    );
}