export default function Footer() {
    return (
        <footer
            className="
        border-t
        border-zinc-800
        mt-24
      "
        >
            <div
                className="
          max-w-7xl
          mx-auto
          px-6
          py-10
          flex
          justify-between
          text-zinc-500
        "
            >
                <span>
                    Startup Validator
                </span>

                <div className="flex gap-6">
                    <a href="https://x.com/genlayer">
                        X
                    </a>

                    <a href="https://discord.gg/vZpXZQkv">
                        Discord
                    </a>

                    <a href="https://github.com/genlayerlabs">
                        GitHub
                    </a>
                </div>
            </div>
        </footer>
    );
}