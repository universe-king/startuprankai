"use client";

import { useWallet } from "@/context/WalletContext";
import { connectWallet } from "@/services/contract";

export default function WalletButton() {
    const {
        address,
        setAddress,
    } = useWallet();

    async function handleConnect() {
        try {
            const wallet =
                await connectWallet();

            setAddress(
                wallet.address
            );
        } catch (err) {
            alert(
                err?.message ||
                "Connection failed"
            );
        }
    }

    function disconnect() {
        setAddress(null);
    }

    if (address) {
        return (
            <div className="flex items-center gap-3">
                <div
                    className="
            px-4 py-2
            rounded-xl
            bg-zinc-900
            border border-zinc-800
            text-sm
          "
                >
                    {address.slice(0, 6)}
                    ...
                    {address.slice(-4)}
                </div>

                <button
                    onClick={disconnect}
                    className="
            px-3 py-2
            rounded-xl
            bg-red-600
            text-sm
          "
                >
                    Disconnect
                </button>
            </div>
        );
    }

    return (
        <button
            onClick={handleConnect}
            className="
        px-5 py-2
        rounded-xl
        bg-violet-600
        hover:bg-violet-500
        transition
      "
        >
            Connect Wallet
        </button>
    );
}