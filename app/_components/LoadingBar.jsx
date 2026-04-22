"use client";
import React, { useEffect, useState, useRef } from "react";
import LoadingBar from "react-top-loading-bar";
import { usePathname, useSearchParams } from "next/navigation";
import { useLoading } from "../_context/LoadingContext";

const TopLoadingBar = () => {
    const [progress, setProgress] = useState(0);
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const { loading } = useLoading();
    const isActive = useRef(false);

    useEffect(() => {
        if (loading) {
            isActive.current = true;
            setProgress(20);

            const t1 = setTimeout(() => {
                if (isActive.current) setProgress(50);
            }, 300);

            const t2 = setTimeout(() => {
                if (isActive.current) setProgress(72);
            }, 900);

            return () => {
                clearTimeout(t2);
            };
        } else if (isActive.current) {
            setProgress(100);
            isActive.current = false;
        }
    }, [loading]);

    useEffect(() => {
        if (isActive.current) {
            // Route changed while we were showing the bar. ONLY complete if not manually held down by context
            if (!loading) {
                setProgress(100);
                isActive.current = false;
            }
        } else {
            setProgress(30);
            const t = setTimeout(() => setProgress(100), 300);
            return () => clearTimeout(t);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pathname, searchParams]);

    return (
        <LoadingBar
            className="liquid-gradient"
            height={4}
            progress={progress}
            onLoaderFinished={() => {
                setProgress(0);
                isActive.current = false;
            }}
            transitionTime={400}
            waitingTime={200}
            containerStyle={{ zIndex: 10001, position: "fixed", top: 0, left: 0, width: "100%" }}
        />
    );
};

export default TopLoadingBar;
