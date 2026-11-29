"use client";
import { useEffect, useState, type ReactNode } from "react";

type SceneGateProps = {
    children: ReactNode;
    /** Минимальная ширина экрана в px, с которой монтируем 3D */
    minWidth?: number;
};

const requestIdle = (cb: () => void): number =>
    typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(cb, { timeout: 1500 })
        : window.setTimeout(cb, 300);

const cancelIdle = (id: number): void => {
    if (typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(id);
    } else {
        window.clearTimeout(id);
    }
};

export default function SceneGate({ children, minWidth = 768 }: SceneGateProps) {
    const [enabled, setEnabled] = useState<boolean>(false);

    useEffect(() => {
        const mq = window.matchMedia(
            `(min-width: ${minWidth}px) and (prefers-reduced-motion: no-preference)`
        );
        let handle: number | undefined;

        const update = (): void => {
            if (handle !== undefined) cancelIdle(handle);

            if (!mq.matches) {
                setEnabled(false);
                return;
            }
            handle = requestIdle(() => setEnabled(true));
        };

        update();
        mq.addEventListener("change", update);

        return () => {
            mq.removeEventListener("change", update);
            if (handle !== undefined) cancelIdle(handle);
        };
    }, [minWidth]);

    return enabled ? <>{children}</> : null;
}