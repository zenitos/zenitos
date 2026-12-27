const principles = [
    {
        title: 'You own everything we build',
        description:
            'The source code, prompts, cloud infrastructure, models, and documentation live in your accounts. We never lock your product or workflows into a proprietary agency platform.',
    },
    {
        title: 'Fixed scope, written down before we build',
        description:
            'Every project begins with a written specification, clear acceptance criteria, a fixed price, and a delivery schedule. No vague retainers or surprise billing.',
    },
    {
        title: 'Production software, not fragile demos',
        description:
            'An AI feature is only finished when it handles messy real-world inputs reliably, stays within predictable token costs, and can be monitored and operated by your team.',
    },
    {
        title: 'Honest about where AI actually helps',
        description:
            'Sometimes deterministic code or a workflow tweak beats an LLM. We recommend the simplest architecture that delivers business growth — even when that means less work for us.',
    },
];

const About = () => (
    <section id="how-we-work" className="scroll-mt-16 border-b border-line bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="max-w-2xl">
                <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                    How we work
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                    Because Zenitos builds and operates its own AI products alongside client systems, we care about reliability, unit economics, and real user adoption — not hype slides.
                </p>
            </div>

            <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {principles.map((item) => (
                    <div key={item.title}>
                        <h3 className="flex items-start gap-2.5 text-base font-semibold tracking-tight text-ink">
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 20 20"
                                className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.75"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M4 10.5 8 14.5 16 6" />
                            </svg>
                            {item.title}
                        </h3>
                        <p className="mt-2 pl-[30px] text-[15px] leading-relaxed text-ink-soft">
                            {item.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export default About;
