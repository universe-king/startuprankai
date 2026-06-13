"use client";

import {
    useEffect,
    useState,
} from "react";

import {
    getLeaderboard,
    getStartup,
} from "@/services/contract";

import {
    useWallet,
} from "@/context/WalletContext";

export function useMyStartups() {
    const { address } =
        useWallet();

    const [
        startups,
        setStartups,
    ] = useState([]);

    const [
        loading,
        setLoading,
    ] = useState(true);

    async function load() {
        if (!address) {
            setStartups([]);
            setLoading(false);
            return;
        }

        try {
            const leaderboard =
                await getLeaderboard();

            const mine =
                leaderboard.filter(
                    (item) =>
                        item.owner
                            ?.toLowerCase() ===
                        address
                            ?.toLowerCase()
                );

            const fullData =
                await Promise.all(
                    mine.map((item) =>
                        getStartup(item.id)
                    )
                );

            setStartups(fullData);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        load();

        if (!address) {
            return;
        }

        const interval =
            setInterval(() => {
                load();
            }, 5000);

        return () =>
            clearInterval(interval);

    }, [address]);

    return {
        startups,
        loading,
        refresh: load,
    };
}