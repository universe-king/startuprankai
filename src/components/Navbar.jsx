"use client";

import Link from "next/link";

import {
    useWallet,
} from "@/context/WalletContext";

import {
    connectWallet,
} from "@/services/contract";

export default function Navbar() {
    const {
        address,
        setAddress,
    } = useWallet();

    async function handleConnect() {
        try {
            const wallet =
                await connectWallet();

            setAddress(
                wallet.address.toLowerCase()
            );
        } catch (err) {
            console.error(err);
        }
    }

    function handleDisconnect() {
        setAddress(null);
    }

    return (
        <header
            className="
                border-b
                border-zinc-800
                sticky
                top-0
                z-50
                bg-black
            "
        >
            <div
                className="
                    max-w-7xl
                    mx-auto
                    px-6
                    h-16
                    flex
                    items-center
                    justify-between
                "
            >
                <div
                    className="
                        flex
                        gap-6
                        items-center
                    "
                >
                    <Link href="/">
                        Home
                    </Link>

                    <Link href="/leaderboard">
                        Leaderboard
                    </Link>
                </div>

                {!address ? (
                    <button
                        onClick={
                            handleConnect
                        }
                        className="
                            px-4
                            py-2
                            rounded-xl
                            bg-cyan-500
                            text-black
                            font-bold
                        "
                    >
                        Connect Wallet
                    </button>
                ) : (
                    <div
                        className="
                            flex
                            items-center
                            gap-3
                        "
                    >
                        <span
                            className="
                                text-sm
                                text-zinc-400
                            "
                        >
                            {address.slice(
                                0,
                                6
                            )}
                            ...
                            {address.slice(
                                -4
                            )}
                        </span>

                        <button
                            onClick={
                                handleDisconnect
                            }
                            className="
                                px-4
                                py-2
                                rounded-xl
                                border
                                border-zinc-700
                            "
                        >
                            Disconnect
                        </button>
                    </div>
                )}
            </div>
        </header>
    );
}