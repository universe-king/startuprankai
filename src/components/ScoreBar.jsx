"use client";

export default function ScoreBar({
    label,
    value,
}) {
    return (
        <div>
            <div
                className="
                    flex
                    justify-between
                    mb-2
                "
            >
                <span>
                    {label}
                </span>

                <span
                    className="
                        font-bold
                    "
                >
                    {value}
                </span>
            </div>

            <div
                className="
                    h-3
                    bg-zinc-800
                    rounded-full
                    overflow-hidden
                "
            >
                <div
                    className="
                        h-full
                        bg-cyan-500
                    "
                    style={{
                        width: `${value}%`,
                    }}
                />
            </div>
        </div>
    );
}