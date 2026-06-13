"use client";
import Image from 'next/image';
import {
    useEffect,
    useState,
} from "react";

import {
    useParams,
} from "next/navigation";

import {
    getStartup,
} from "@/services/contract";

import ScoreBar from "@/components/ScoreBar";

export default function StartupPage() {
    const params =
        useParams();

    const [
        startup,
        setStartup,
    ] = useState(null);

    const [
        loading,
        setLoading,
    ] = useState(true);

    useEffect(() => {
        loadStartup();
    }, []);

    async function loadStartup() {
        try {
            const data =
                await getStartup(
                    Number(
                        params.id
                    )
                );

            setStartup(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    if (loading) {
        return (
            <main className="max-w-5xl mx-auto px-6 py-12">
                Loading...
            </main>
        );
    }

    if (!startup) {
        return (
            <main className="max-w-5xl mx-auto px-6 py-12">
                Startup not found
            </main>
        );
    }

    return (
        <main
            className="
                max-w-5xl
                mx-auto
                px-6
                py-12
            "
        >
            <div
                className="
                    border
                    border-zinc-800
                    rounded-3xl
                    p-8
                    bg-zinc-950
                "
            >
                <div
                    className="
                        flex
                        justify-between
                        items-center
                        mb-6
                    "
                >
                    <div>
                        <p
                            className="
                                text-sm
                                text-zinc-400
                            "
                        >
                            {startup.category}
                        </p>

                        <h1
                            className="
                                text-4xl
                                font-black
                            "
                        >
                            {startup.title}
                        </h1>
                    </div>

                    <div
                        className="
                            text-right
                        "
                    >
                        <p
                            className="
                                text-zinc-400
                            "
                        >
                            Overall Score
                        </p>

                        <p
                            className="
                                text-5xl
                                font-black
                            "
                        >
                            {
                                startup.overall_score
                            }
                        </p>
                    </div>
                </div>

                <div
                    className="
                        mb-8
                    "
                >
                    <h2
                        className="
                            text-xl
                            font-bold
                            mb-2
                        "
                    >
                        Description
                    </h2>

                    <p
                        className="
                            text-zinc-300
                        "
                    >
                        {
                            startup.description
                        }
                    </p>
                </div>

                <div
                    className="
                        mb-10
                    "
                >
                    <h2
                        className="
                            text-xl
                            font-bold
                            mb-6
                        "
                    >
                        AI Summary
                    </h2>

                    
                    <div
                        className="
                            flex
                            flex-col
                            md:flex-row
                            items-center
                            gap-10
                        "
                    >
                        <div
                            className="
                                flex-none
                            "
                        >
                            <Image
                                src="/images/pink-statue.png"
                                alt="AI Analysis"
                                width={250}
                                height={450}
                                className="rounded-2xl shadow-xl"
                            />
                        </div>

                        <p
                            className="
                                text-zinc-100
                                text-lg
                                font-semibold
                                flex-1
                                leading-relaxed
                                md:pl-6
                                border-l-2
                                border-zinc-800/50
                            "
                        >
                            {
                                startup.summary
                            }
                        </p>
                    </div>
                </div>

                <div
                    className="
                        space-y-6
                    "
                >
                    <ScoreBar
                        label="Market Score"
                        value={
                            startup.market_score
                        }
                    />

                    <ScoreBar
                        label="Revenue Score"
                        value={
                            startup.revenue_score
                        }
                    />

                    <ScoreBar
                        label="Innovation Score"
                        value={
                            startup.innovation_score
                        }
                    />
                </div>
            </div>
        </main>
    );
}