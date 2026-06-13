import Link from "next/link";

export default function StartupCard({
    startup,
}) {
    return (
        <Link
            href={`/startup/${startup.id}`}
        >
            <div
                className="
                    group
                    relative

                    bg-zinc-900
                    border
                    border-zinc-800

                    rounded-2xl
                    p-6

                    overflow-hidden

                    hover:border-violet-500
                    hover:-translate-y-1
                    hover:shadow-[0_0_40px_rgba(139,92,246,0.25)]

                    transition-all
                    duration-500

                    cursor-pointer
                "
            >
                {/* Animated Glow */}
                <div
                    className="
                        absolute
                        inset-0

                        opacity-0
                        group-hover:opacity-100

                        transition-opacity
                        duration-500

                        pointer-events-none
                    "
                >
                    <div
                        className="
                            absolute
                            -top-24
                            -left-24

                            w-48
                            h-48

                            rounded-full

                            bg-violet-500/20
                            blur-3xl

                            animate-pulse
                        "
                    />

                    <div
                        className="
                            absolute
                            -bottom-24
                            -right-24

                            w-48
                            h-48

                            rounded-full

                            bg-cyan-500/20
                            blur-3xl

                            animate-pulse
                        "
                    />
                </div>

                {/* Shine Effect */}
                <div
                    className="
                        absolute
                        inset-0

                        opacity-0
                        group-hover:opacity-100

                        transition-opacity
                        duration-500

                        pointer-events-none
                    "
                >
                    <div
                        className="
                            absolute
                            -left-32
                            top-0

                            h-full
                            w-24

                            rotate-12

                            bg-gradient-to-r
                            from-transparent
                            via-white/10
                            to-transparent

                            group-hover:translate-x-[500px]

                            transition-transform
                            duration-1000
                        "
                    />
                </div>

                <div
                    className="
                        relative
                        z-10

                        flex
                        justify-between
                        mb-4
                    "
                >
                    <span
                        className="
                            text-xs
                            px-3
                            py-1
                            rounded-full
                            bg-zinc-800
                        "
                    >
                        {startup.category}
                    </span>

                    <span
                        className="
                            font-black
                            text-violet-400
                        "
                    >
                        {startup.overall_score}
                    </span>
                </div>

                <h3
                    className="
                        relative
                        z-10

                        text-xl
                        font-bold
                        mb-3

                        inline-block

                        after:absolute
                        after:left-0
                        after:-bottom-1

                        after:h-[2px]
                        after:w-0

                        after:bg-gradient-to-r
                        after:from-violet-500
                        after:to-cyan-500

                        after:transition-all
                        after:duration-500

                        group-hover:after:w-full
                    "
                >
                    {startup.title}
                </h3>

                <p
                    className="
                        relative
                        z-10

                        text-zinc-400
                        text-sm
                        line-clamp-4
                    "
                >
                    {startup.summary}
                </p>
            </div>
        </Link>
    );
}