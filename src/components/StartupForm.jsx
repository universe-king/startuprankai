"use client";

import { useState } from "react";

import {
    submitStartup,
} from "@/services/contract";

import {
    CATEGORIES,
} from "@/services/constants";

import {
    useWallet,
} from "@/context/WalletContext";

export default function StartupForm({
    onSuccess,
}) {
    const {
        address,
    } = useWallet();

    const [category, setCategory] =
        useState("AI");

    const [title, setTitle] =
        useState("");

    const [
        description,
        setDescription,
    ] = useState("");

    const [loading, setLoading] =
        useState(false);

    const [step, setStep] =
        useState(0);

    const [txHash, setTxHash] =
        useState("");

    async function handleSubmit(e) {
        e.preventDefault();

        if (!address) {
            return;
        }

        try {
            setLoading(true);
            setTxHash("");

            setStep(1);

            const tx =
                await submitStartup(
                    category,
                    title,
                    description
                );

            setTxHash(
                String(tx)
            );

            setStep(2);

            await new Promise(
                (resolve) =>
                    setTimeout(
                        resolve,
                        2000
                    )
            );

            setStep(3);

            if (onSuccess) {
                await onSuccess();
            }

            await new Promise(
                (resolve) =>
                    setTimeout(
                        resolve,
                        2000
                    )
            );

            setStep(4);

            setTitle("");
            setDescription("");

            setTimeout(() => {
                setStep(0);
                setTxHash("");
            }, 5000);

        } catch (err) {
            console.error(err);

            alert(
                err?.message ||
                "Submission failed"
            );

            setStep(0);
            setTxHash("");
        } finally {
            setLoading(false);
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="
                bg-zinc-900
                border
                border-zinc-800
                rounded-2xl
                p-6
                mb-10
            "
        >
            <h2
                className="
                    text-2xl
                    font-black
                    mb-6
                "
            >
                Submit Startup
            </h2>

            {!address && (
                <div
                    className="
                        mb-4
                        p-4
                        rounded-xl
                        border
                        border-yellow-600
                        bg-yellow-500/10
                        text-yellow-400
                    "
                >
                    Connect your wallet to submit a startup.
                </div>
            )}

            {step > 0 && (
                <div
                    className="
                        mb-6
                        border
                        border-zinc-700
                        rounded-xl
                        p-5
                        bg-black/40
                    "
                >
                    <div
                        className="
                            flex
                            justify-between
                            text-xs
                            md:text-sm
                            mb-3
                        "
                    >
                        <span>
                            Wallet
                        </span>

                        <span>
                            Transaction
                        </span>

                        <span>
                            Refresh Data
                        </span>

                        <span>
                            Complete
                        </span>
                    </div>

                    <div
                        className="
                            grid
                            grid-cols-4
                            gap-2
                        "
                    >
                        {[1, 2, 3, 4].map(
                            (item) => (
                                <div
                                    key={item}
                                    className={`
                                        h-3
                                        rounded-full
                                        transition-all
                                        duration-500
                                        ${step >= item
                                            ? "bg-cyan-500"
                                            : "bg-zinc-700"
                                        }
                                    `}
                                />
                            )
                        )}
                    </div>

                    <div
                        className="
                            mt-4
                            text-sm
                            text-cyan-400
                        "
                    >
                        {step === 1 &&
                            "Waiting for wallet confirmation..."}

                        {step === 2 &&
                            "Transaction submitted to GenLayer..."}

                        {step === 3 &&
                            "Refreshing startup list..."}

                        {step === 4 &&
                            "Startup added successfully 🎉"}
                    </div>

                    {txHash && (
                        <div
                            className="
                                mt-3
                                text-xs
                                text-zinc-400
                                break-all
                            "
                        >
                            TX:
                            <br />
                            {txHash}
                        </div>
                    )}
                </div>
            )}

            <select
                value={category}
                onChange={(e) =>
                    setCategory(
                        e.target.value
                    )
                }
                className="
                    w-full
                    p-3
                    rounded-xl
                    bg-black
                    border
                    border-zinc-700
                    mb-4
                "
            >
                {CATEGORIES.map(
                    (item) => (
                        <option
                            key={item}
                            value={item}
                        >
                            {item}
                        </option>
                    )
                )}
            </select>

            <input
                value={title}
                onChange={(e) =>
                    setTitle(
                        e.target.value
                    )
                }
                placeholder="Startup name"
                className="
                    w-full
                    p-3
                    rounded-xl
                    bg-black
                    border
                    border-zinc-700
                    mb-4
                "
            />

            <textarea
                value={description}
                onChange={(e) =>
                    setDescription(
                        e.target.value
                    )
                }
                placeholder="Describe your startup..."
                rows={6}
                className="
                    w-full
                    p-3
                    rounded-xl
                    bg-black
                    border
                    border-zinc-700
                    mb-4
                "
            />

            <button
                disabled={
                    loading || !address
                }
                className={`
                    px-6
                    py-3
                    rounded-xl
                    font-bold
                    transition
                    ${loading || !address
                        ? "bg-zinc-700 opacity-50 cursor-not-allowed"
                        : "bg-violet-600 hover:bg-violet-500"
                    }
                `}
            >
                {!address
                    ? "Connect Wallet First"
                    : loading
                        ? "Processing..."
                        : "Submit Startup"}
            </button>
        </form>
    );
}