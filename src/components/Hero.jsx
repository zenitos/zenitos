const Hero = () => (
    <section id="top" className="border-b border-line bg-paper">
        <div className="mx-auto max-w-6xl px-5 pt-16 pb-16 sm:px-8 sm:pt-24 sm:pb-24">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs font-medium tracking-wide text-ink-soft uppercase">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent"></span>
                AI agency &amp; product engineering studio
            </p>

            <h1 className="max-w-3xl text-4xl leading-[1.06] font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">
                We build AI products and growth systems that move businesses forward.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
                Zenitos is an AI agency and software service partner. We help founders design and ship AI-native products from zero to production — and help growing businesses deploy practical AI workflows, revenue engines, and assistants inside the tools they already use.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-accent-deep"
                >
                    Tell us what you’re building
                </a>
                <a
                    href="#solutions"
                    className="inline-flex items-center justify-center rounded-full border border-line bg-white px-6 py-3 text-[15px] font-medium text-ink transition-colors hover:border-ink/30"
                >
                    See solutions &amp; packages
                </a>
            </div>

            <p className="mt-8 text-sm text-ink-soft">
                Fixed-scope engagements starting at <strong className="font-semibold text-ink">$1,000</strong> for a one-week AI Opportunity &amp; Audit. Full code ownership, zero lock-in.
            </p>
        </div>
    </section>
);

export default Hero;
