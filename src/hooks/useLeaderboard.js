"use client";

import {
    useEffect,
    useState,
} from "react";

import {
    getLeaderboard,
    getCategoryLeaderboard,
} from "@/services/contract";

export function useLeaderboard(
    category = null
) {
    const [data, setData] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState(null);

    async function refresh() {
        try {
            setLoading(true);
            setError(null);

            const result = category
                ? await getCategoryLeaderboard(
                    category
                )
                : await getLeaderboard();

            setData(result || []);
        } catch (err) {
            console.error(err);

            setError(
                err?.message ||
                "Failed to load leaderboard"
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        refresh();
    }, [category]);

    return {
        data,
        loading,
        error,
        refresh,
    };
}