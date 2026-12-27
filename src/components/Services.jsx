const packages = [
    {
        name: 'AI Opportunity & Audit',
        price: '$1,000',
        meta: 'Fixed price · 1 week',
        summary:
            'We audit your workflows or product concept, identify where AI delivers measurable ROI, and map a concrete technical blueprint before you commit to a full build.',
        bullets: [
            'Deep-dive discovery across your product goals or core business workflows',
            'Ranked AI use cases with estimated effort, build cost, and business impact',
            'Technical architecture covering models, data pipelines, and guardrails',
            'Written roadmap you keep, plus a 60-minute leadership walkthrough',
        ],
        bestFor:
            'Best first step when you want clarity on what AI to build and what will actually pay back.',
    },
    {
        name: 'Business AI Growth & Automation',
        price: 'From $7,000',
        meta: 'Fixed scope · 2–4 weeks',
        summary:
            'Practical AI systems that remove manual bottlenecks and accelerate growth — wired directly into your CRM, email, support desk, ERP, or internal tools.',
        bullets: [
            'Lead qualification, proposal generation, support triage, or reporting automation',
            'Custom AI assistants grounded in your company docs, catalog, and SOPs',
            'Tested against real historical records with clear accuracy criteria',
            'Deployed into your own cloud accounts with team training and handover',
        ],
        bestFor:
            'Best for growing businesses ready to reclaim team hours, speed up response times, and scale revenue.',
    },
    {
        name: 'AI Product & MVP Build',
        price: 'From $5,000',
        meta: 'Fixed scope · 4–8 weeks',
        summary:
            'End-to-end engineering for founders and teams shipping an AI-native SaaS product, web platform, or intelligent feature set ready for real customers.',
        bullets: [
            'Product UX, full-stack web engineering, and scalable cloud setup',
            'LLM, RAG, vision, or agentic workflows backed by real-world evaluation sets',
            'Auth, billing, analytics, and monitoring built for production traffic',
            'Clean codebase, documentation, and full repository ownership handed over',
        ],
        bestFor:
            'Best for founders launching a new AI product or companies adding AI capabilities to an existing app.',
    },
];

const Services = () => (
    <section id="solutions" className="scroll-mt-16 border-b border-line bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="max-w-2xl">
                <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                    Three ways to work with us
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                    Every engagement is fixed scope with clear milestones and transparent pricing. Start with an audit or move straight into a build.
                </p>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
                {packages.map((pkg) => (
                    <article
                        key={pkg.name}
                        className="flex flex-col rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_rgba(20,17,15,0.04)]"
                    >
                        <h3 className="text-lg font-semibold tracking-tight text-ink">{pkg.name}</h3>
                        <p className="mt-4 text-3xl font-semibold tracking-tight text-ink">{pkg.price}</p>
                        <p className="mt-1.5 text-sm text-ink-soft">{pkg.meta}</p>
                        <p className="mt-5 text-[15px] leading-relaxed text-ink-soft">{pkg.summary}</p>

                        <ul className="mt-5 flex-1 space-y-2.5 text-[15px] leading-relaxed">
                            {pkg.bullets.map((bullet) => (
                                <li key={bullet} className="flex gap-2.5">
                                    <span
                                        aria-hidden="true"
                                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                                    ></span>
                                    <span className="text-ink-soft">{bullet}</span>
                                </li>
                            ))}
                        </ul>

                        <p className="mt-6 border-t border-line pt-4 text-sm text-ink-soft italic">
                            {pkg.bestFor}
                        </p>
                    </article>
                ))}
            </div>

            <p className="mt-8 rounded-xl border border-accent/25 bg-accent/[0.06] px-5 py-4 text-[15px] leading-relaxed text-ink">
                <strong className="font-semibold">On pricing &amp; scope:</strong> the figures above are indicative starting points. Final scope, deliverables, and fixed price are confirmed in writing before any build work begins — and audit fees can be credited toward your build.
            </p>
        </div>
    </section>
);

export default Services;
