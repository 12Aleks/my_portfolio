"use client";
import Image from "next/image";
import ProjectList from "@/components/projects";
import { workProjects, petProjects } from "@/app/data";
import bg from "../../../../public/background/japan_castle_3.webp";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";

const RenderModel = dynamic(() => import("@/components/RenderModel"), { ssr: false });
const PaperLantern = dynamic(
    () => import("@/components/model/PaperLantern").then((mod) => mod.PaperLantern),
    { ssr: false }
);

const ProjectsPageClient = () => {
    const t = useTranslations("navigation");

    return (
        <div className="flex min-h-screen h-full w-full flex-col items-center justify-center px-8 xs:px-16 lg:px-32 py-20 relative">

            <Image
                src={bg}
                alt=""
                sizes="100vw"
                priority
                className="fixed object-cover top-0 left-0 w-full h-screen bg-fixed z-0 blur-sm opacity-10"
            />

            <div className="relative w-full flex flex-col items-center justify-center my-10 2xl:my-10 3xl:my-20">
                <h1 className="font-bold text-3xl xl:text-4xl 2xl:text-5xl 3xl:text-7xl text-amber-600">
                    {t("projects")}
                </h1>
            </div>

            {/* Project List */}
            <ProjectList projects={workProjects} petprojects={petProjects} />

            {/* Left 3D Model */}
            <div className="flex items-center justify-center fixed top-0 -left-20 md:left-20 2xl:left-0 3xl:left-44 h-screen -z-50 duration-1000">
                <RenderModel light="night">
                    <PaperLantern
                        config={{
                            floatAmplitude: 0.01,
                            floatSpeed: 1,
                            lightFlickerSpeed: 4,
                            position: [0, 0.4, 0],
                            rotationSpeed: 0.03,
                            mashYRotation: 0.8,
                            mashXRotation: 1.8,
                            bugsPosition: 2,
                        }}
                    />
                </RenderModel>
            </div>

            {/* Right 3D Model */}
            <div className="flex items-center justify-center fixed top-10 left-1/2 md:left-3/4 h-screen -z-50 duration-1000">
                <RenderModel light="night">
                    <PaperLantern
                        config={{
                            floatAmplitude: 0.005,
                            floatSpeed: 1.5,
                            lightFlickerSpeed: 8,
                            position: [0, 1.8, 0],
                            rotationSpeed: 0.01,
                        }}
                    />
                </RenderModel>
            </div>
        </div>
    );
};

export default ProjectsPageClient;