const steps = [
    {
        number: '01',
        title: 'Intro call — 30 minutes, free',
        description:
            'You walk us through the AI product you want to build or the business bottleneck holding your team back. If AI is the wrong tool for the job, we tell you honestly on the call.',
    },
    {
        number: '02',
        title: 'Audit & written scope — 1 week',
        description:
            'We map the requirements, data sources, and user flows, then deliver a written spec: what we will build, how accuracy will be measured, the fixed price, and the launch date.',
    },
    {
        number: '03',
        title: 'Weekly build sprints — 2 to 8 weeks',
        description:
            'We build against your real data and ship working software every week. You test real progress continuously rather than waiting for a surprise reveal at the end.',
    },
    {
        number: '04',
        title: 'Launch, handover & growth support',
        description:
            'Everything is deployed in your own cloud and repositories with full documentation and team training. Two weeks of post-launch stabilization are included, with optional iteration after.',
    },
];

const Process = () => (
    <section id="how-it-works" className="scroll-mt-16 border-b border-line bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="max-w-2xl">
                <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                    How an engagement runs
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                    Four straightforward steps, so you always know what is being built and when it ships.
                </p>
            </div>

            <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {steps.map((step) => (
                    <li key={step.number} className="border-t-2 border-accent/30 pt-5">
                        <span className="text-sm font-semibold tracking-widest text-accent">
                            {step.number}
                        </span>
                        <h3 className="mt-2 text-base font-semibold tracking-tight text-ink">
                            {step.title}
                        </h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                            {step.description}
                        </p>
                    </li>
                ))}
            </ol>
        </div>
    </section>
);

export default Process;
