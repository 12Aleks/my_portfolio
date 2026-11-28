"use client";
import dynamic from "next/dynamic";

const Background = dynamic(() => import("@/components/Background"), { ssr: false });
const FireFlies = dynamic(() => import("@/components/FireFlies"), { ssr: false });
const Sound = dynamic(() => import("@/components/Sound"), { ssr: false });
const CookieConsent = dynamic(() => import("@/components/CookieConsent"), { ssr: false });
const GoogleAnalyticsScript = dynamic(() => import("@/components/GoogleAnalyticsScript"), { ssr: false });
const GoogleTagManagerScript = dynamic(() => import("@/components/GoogleTagManagerScript"), { ssr: false });

export function BackgroundLayer() {
    return (
        <>
            <Background />
            <FireFlies />
        </>
    );
}

export function Widgets() {
    return (
        <>
            <Sound />
            <CookieConsent />
            <GoogleTagManagerScript />
            <GoogleAnalyticsScript />
        </>
    );
}