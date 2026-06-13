export default function StatsCard({
    title,
    value,
}) {
    return (
        <div
            className="
        bg-zinc-900
        border
        border-zinc-800
        rounded-2xl
        p-6
      "
        >
            <p
                className="
          text-zinc-500
          text-sm
        "
            >
                {title}
            </p>

            <h3
                className="
          text-3xl
          font-black
          mt-2
        "
            >
                {value}
            </h3>
        </div>
    );
}