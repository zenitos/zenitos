const focusAreas = [
    {
        tag: 'Product Building',
        title: 'AI-native products & SaaS MVPs',
        description:
            'Turning an AI product concept into a fast, production-ready application — complete with LLM orchestration, RAG pipelines, evaluations, auth, and cloud infrastructure.',
    },
    {
        tag: 'Business Growth',
        title: 'Revenue, sales & lead engines',
        description:
            'AI-powered lead qualification, personalized proposals, CRM enrichment, and automated follow-ups that help your team win more business without adding headcount.',
    },
    {
        tag: 'Business Growth',
        title: 'Operations & workflow automation',
        description:
            'Eliminating the quoting, reporting, document extraction, invoice processing, and cross-tool data entry that quietly eat dozens of hours every week.',
    },
    {
        tag: 'Product & Growth',
        title: 'Custom AI assistants & copilots',
        description:
            'Domain-grounded assistants built on your SOPs, docs, and customer data — giving staff and customers accurate answers with clear guardrails and human handoff.',
    },
];

const WhoWeHelp = () => (
    <section id="who-we-help" className="scroll-mt-16 border-b border-line bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="max-w-2xl">
                <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                    Built for founders launching AI products and teams scaling with AI
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                    Whether you are building an AI-first product from scratch or applying AI to accelerate sales, customer delivery, and internal operations, we bridge the gap between idea and reliable software.
                </p>
            </div>

            <ul className="mt-10 grid gap-5 sm:grid-cols-2">
                {focusAreas.map((item) => (
                    <li
                        key={item.title}
                        className="rounded-2xl border border-line bg-paper p-6 transition-colors hover:border-ink/20"
                    >
                        <span className="text-xs font-semibold tracking-wider text-accent uppercase">
                            {item.tag}
                        </span>
                        <h3 className="mt-2 text-base font-semibold tracking-tight text-ink">
                            {item.title}
                        </h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                            {item.description}
                        </p>
                    </li>
                ))}
            </ul>

            <p className="mt-8 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
                You do not need an in-house machine learning department or an existing AI roadmap. You need a clear product vision or a costly business bottleneck — and an engineering partner that ships production code.
            </p>
        </div>
    </section>
);

export default WhoWeHelp;
