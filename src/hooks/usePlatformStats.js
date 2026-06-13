"use client";

import {
    useEffect,
    useState,
} from "react";

import {
    getPlatformStats,
} from "@/services/contract";

export function usePlatformStats() {
    const [
        stats,
        setStats,
    ] = useState(null);

    const [
        loading,
        setLoading,
    ] = useState(true);

    async function load() {
        try {
            const data =
                await getPlatformStats();

            setStats(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        load();

        const interval =
            setInterval(() => {
                load();
            }, 5000);

        return () =>
            clearInterval(interval);

    }, []);

    return {
        stats,
        loading,
        refresh: load,
    };
}