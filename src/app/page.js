"use client";

import Image from 'next/image';
import HeroSection from "@/components/HeroSection";
import StartupForm from "@/components/StartupForm";
import StartupCard from "@/components/StartupCard";
import LoadingCard from "@/components/LoadingCard";
import StatsCard from "@/components/StatsCard";

import { useMyStartups } from "@/hooks/useMyStartups";
import { usePlatformStats } from "@/hooks/usePlatformStats";

export default function Home() {
  const {
    startups,
    loading,
    refresh,
  } = useMyStartups();

  const {
    stats,
  } = usePlatformStats();

  return (
    <main
      className="
                min-h-screen
                bg-black
                text-white
            "
    >
      <div
        className="
                    max-w-7xl
                    mx-auto
                    px-6
                "
      >
        <HeroSection />

        
        <div className="relative z-20">
          <section
            className="
                            grid
                            md:grid-cols-3
                            gap-4
                            mb-12
                        "
          >
            <StatsCard
              title="Startups"
              value={stats?.startups || 0}
            />

            <StatsCard
              title="Users"
              value={stats?.users || 0}
            />

            <StatsCard
              title="Average Score"
              value={stats?.average_score || 0}
            />
          </section>

          
          <StartupForm
            onSuccess={refresh}
          />

          <h2
            className="
                            text-3xl
                            font-black
                            mb-8
                            mt-16
                        "
          >
            My Startups
          </h2>

          <div
            className="
                            grid
                            md:grid-cols-2
                            xl:grid-cols-3
                            gap-6
                        "
          >
            {loading &&
              [...Array(6)].map((_, i) => (
                <LoadingCard key={i} />
              ))}

            {!loading && startups.length === 0 && (
              <div
                className="
                                    border
                                    border-dashed
                                    border-zinc-700
                                    rounded-3xl
                                    p-10
                                    text-center
                                    col-span-full
                                "
              >
                <h3 className="text-xl font-bold mb-2">
                  No startups yet
                </h3>
                <p className="text-zinc-400">
                  Submit your first startup idea.
                </p>
              </div>
            )}

            {!loading &&
              startups.map((startup) => (
                <StartupCard
                  key={startup.id}
                  startup={startup}
                />
              ))}
          </div>
        </div>
      </div>
    </main>
  );
}