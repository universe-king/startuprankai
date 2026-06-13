"use client";

import { createClient } from "genlayer-js";
import { studionet } from "genlayer-js/chains";

export const CONTRACT_ADDRESS =
    "0x139232b28614211FFC1a3A651f6845401a4d4d56";
/*"0xE4e5E64896D29436230C202613131E46Ac045d78";*/

let client = null;

async function restoreClient() {
    if (client) {
        return client;
    }

    const provider =
        window.ethereum ||
        window.genlayer;

    if (!provider) {
        throw new Error(
            "Wallet not found"
        );
    }

    const accounts =
        await provider.request({
            method: "eth_accounts",
        });

    if (!accounts.length) {
        throw new Error(
            "Wallet not connected"
        );
    }

    client = createClient({
        chain: studionet,
        account: accounts[0],
        provider,
    });

    return client;
}

export async function connectWallet() {
    const provider =
        window.ethereum ||
        window.genlayer;

    if (!provider) {
        throw new Error(
            "Wallet not found"
        );
    }

    const accounts =
        await provider.request({
            method: "eth_requestAccounts",
        });

    client = createClient({
        chain: studionet,
        account: accounts[0],
        provider,
    });

    return {
        address: accounts[0],
        client,
    };
}

export async function getClient() {
    return await restoreClient();
}

export async function submitStartup(
    category,
    title,
    description
) {
    const client =
        await getClient();

    return await client.writeContract({
        address: CONTRACT_ADDRESS,
        functionName:
            "submit_startup",
        args: [
            category,
            title,
            description,
        ],
    });
}

export async function getMyStartups(
    address
) {
    const leaderboard =
        await getLeaderboard();

    const mine =
        leaderboard.filter(
            (item) =>
                item.owner?.toLowerCase() ===
                address?.toLowerCase()
        );

    const startups =
        await Promise.all(
            mine.map((item) =>
                getStartup(item.id)
            )
        );

    return startups;
}

export async function getStartup(
    startupId
) {
    const client =
        await getClient();

    return await client.readContract({
        address: CONTRACT_ADDRESS,
        functionName:
            "get_startup",
        args: [startupId],
        stateStatus: "accepted",
    });
}

export async function getLeaderboard() {
    const client =
        await getClient();

    return await client.readContract({
        address: CONTRACT_ADDRESS,
        functionName:
            "get_leaderboard",
        stateStatus: "accepted",
    });
}

export async function getCategoryLeaderboard(
    category
) {
    const client =
        await getClient();

    return await client.readContract({
        address: CONTRACT_ADDRESS,
        functionName:
            "get_category_leaderboard",
        args: [category],
        stateStatus: "accepted",
    });
}

export async function getPlatformStats() {
    const client =
        await getClient();

    return await client.readContract({
        address: CONTRACT_ADDRESS,
        functionName:
            "get_platform_stats",
        stateStatus: "accepted",
    });
}
