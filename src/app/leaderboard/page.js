"use client";

import {
    useEffect,
    useState,
} from "react";

import {
    getLeaderboard,
    getCategoryLeaderboard,
} from "@/services/contract";
import Link from "next/link";



export default function LeaderboardPage() {
    const [
        startups,
        setStartups,
    ] = useState([]);

    const [
        loading,
        setLoading,
    ] = useState(true);

    const [
        selectedCategory,
        setSelectedCategory,
    ] = useState("All");

    useEffect(() => {
        load("All");
    }, []);



    async function load(
        category = "All"
    ) {
        try {
            setLoading(true);

            let data;

            if (category === "All") {
                data =
                    await getLeaderboard();
            } else {
                data =
                    await getCategoryLeaderboard(
                        category
                    );
            }

            setStartups(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    return (
        <main
            className="
        max-w-7xl
        mx-auto
        px-6
        py-12
      "
        >
            <h1
                className="
          text-5xl
          font-black
          mb-8
        "
            >
                Leaderboard
            </h1>
            <div
                className="
                        flex
                        gap-3
                        flex-wrap
                        mb-8
                    "
            >
                {[
                    "All",
                    "AI",
                    "FinTech",
                    "HealthTech",
                    "SaaS",
                    "E-Commerce",
                    "Developer Tools",
                    "Gaming",
                ].map((category) => (
                    <button
                        key={category}
                        onClick={() => {
                            setSelectedCategory(
                                category
                            );

                            load(category);
                        }}
                        className={`
                                px-4
                                py-2
                                rounded-xl
                                border
                                ${selectedCategory ===
                                category
                                ? "border-cyan-500"
                                : "border-zinc-700"
                            }
                            `}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div
                className="
          rounded-2xl
          border
          border-zinc-800
          overflow-hidden
        "
            >
                <table
                    className="
            w-full
          "
                >
                    <thead
                        className="
              bg-zinc-900
            "
                    >
                        <tr>
                            <th className="p-4 text-left">
                                Rank
                            </th>

                            <th className="p-4 text-left">
                                Startup
                            </th>

                            <th className="p-4 text-left">
                                Category
                            </th>

                            <th className="p-4 text-left">
                                Score
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading && (
                            <tr>
                                <td
                                    colSpan="4"
                                    className="
                    p-8
                    text-center
                  "
                                >
                                    Loading...
                                </td>
                            </tr>
                        )}

                        {!loading &&
                            startups.map(
                                (
                                    startup,
                                    index
                                ) => (
                                    <tr
                                        key={`${startup.id || "startup"}-${index}`}
                                        className="
                                            border-t
                                            border-zinc-800
                                        "
                                    >
                                        <td className="p-4">
                                            #{index + 1}
                                        </td>

                                        <td className="p-4 font-bold">
                                            <Link
                                                href={`/startup/${startup.id ?? 0}`}
                                                className="
                                                    hover:text-cyan-400
                                                "
                                            >
                                                {startup.title}
                                            </Link>
                                        </td>

                                        <td className="p-4">
                                            {startup.category}
                                        </td>

                                        <td className="p-4">
                                            {startup.overall_score}
                                        </td>
                                    </tr>
                                )
                            )}
                    </tbody>
                </table>
            </div>
        </main>
    );
}