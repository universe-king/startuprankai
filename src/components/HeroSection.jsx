import Image from "next/image";

export default function HeroSection() {
    return (
        <section
            className="
                relative
                py-20
                text-center
            "
        >
            <h1
                className="
                    text-6xl
                    font-black
                    mb-6
                "
            >
                AI Startup Validator
            </h1>

            <p
                className="
                    text-zinc-400
                    max-w-2xl
                    mx-auto
                    text-lg
                "
            >
                Submit your startup idea
                and receive an AI
                investment evaluation
                powered by GenLayer
                Intelligent Contracts.
            </p>

            <Image
                src="/images/cyber-statue.png"
                alt="AI"
                width={370}
                height={400}
                className="
                    absolute
                    -left-18
                    -top-3

                    animate-float

                    pointer-events-none
                    select-none
                "
            />
        </section>
    );
}