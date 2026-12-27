import { useState } from 'react';

const initialForm = {
    name: '',
    company: '',
    email: '',
    focus: 'AI Product / MVP Build',
    message: '',
    budget: '',
    website: '',
};

const Contact = () => {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ type: '', message: '' });
    const [formData, setFormData] = useState(initialForm);

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Simple honeypot spam guard
        if (formData.website) {
            return;
        }

        const name = formData.name.trim();
        const email = formData.email.trim();
        const message = formData.message.trim();

        if (!name || !email || !message) {
            setStatus({
                type: 'error',
                message: 'Please fill in your name, work email, and project details.',
            });
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setStatus({
                type: 'error',
                message: 'Please enter a valid work email address.',
            });
            return;
        }

        setLoading(true);
        setStatus({ type: '', message: '' });

        try {
            const response = await fetch('/send-enquiry.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({
                    name,
                    company: formData.company.trim(),
                    email,
                    focus: formData.focus,
                    budget: formData.budget,
                    message,
                    website: formData.website,
                }),
            });

            const contentType = response.headers.get('content-type') || '';
            if (!contentType.includes('application/json')) {
                throw new Error('MAILER_UNAVAILABLE');
            }

            const result = await response.json();

            if (!response.ok || !result.ok) {
                throw new Error(result.error || 'SEND_FAILED');
            }

            setStatus({
                type: 'success',
                message: 'Thanks for reaching out. We’ve received your enquiry and will reply within one business day.',
            });
            setFormData(initialForm);
            setTimeout(() => setStatus({ type: '', message: '' }), 6000);
        } catch (err) {
            const isLocalDev =
                window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

            if (err.message === 'MAILER_UNAVAILABLE' && isLocalDev) {
                setStatus({
                    type: 'error',
                    message:
                        'The PHP mailer runs on Hostinger (not Vite localhost). Once uploaded to Hostinger, submissions will be delivered to sales@zenitosinc.com and info@zenitosinc.com.',
                });
            } else {
                setStatus({
                    type: 'error',
                    message:
                        err.message && err.message !== 'SEND_FAILED' && err.message !== 'MAILER_UNAVAILABLE'
                            ? err.message
                            : 'Something went wrong while sending. Please try again or email sales@zenitosinc.com directly.',
                });
            }
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        'mt-1.5 w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-[15px] text-ink placeholder:text-ink-soft/50 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20';

    return (
        <section id="contact" className="scroll-mt-16 border-b border-line bg-paper">
            <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
                <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
                    <div>
                        <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                            Tell us what you want to build or grow
                        </h2>
                        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                            Share the AI product you’re planning or the business workflow you want to accelerate. We’ll reply within one business day with a straight answer on approach, timeline, and scope.
                        </p>

                        <dl className="mt-8 space-y-5 text-[15px]">
                            <div>
                                <dt className="font-semibold text-ink">What happens next</dt>
                                <dd className="mt-1 text-ink-soft">
                                    A direct reply from an engineer — not a drip sequence. If it looks like a fit, we’ll offer a free 30-minute intro call.
                                </dd>
                            </div>
                            <div>
                                <dt className="font-semibold text-ink">What to include</dt>
                                <dd className="mt-1 text-ink-soft">
                                    Your product idea or operational bottleneck, the tools or data involved, and what success looks like for your business.
                                </dd>
                            </div>
                            <div>
                                <dt className="font-semibold text-ink">Not ready for a full build?</dt>
                                <dd className="mt-1 text-ink-soft">
                                    Our $1,000 one-week audit gives you a prioritized AI roadmap and technical architecture you keep — with zero obligation to build with us.
                                </dd>
                            </div>
                            <div>
                                <dt className="font-semibold text-ink">Prefer email directly?</dt>
                                <dd className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-ink-soft">
                                    <a
                                        href="mailto:sales@zenitosinc.com"
                                        className="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                                    >
                                        sales@zenitosinc.com
                                    </a>
                                    <a
                                        href="mailto:info@zenitosinc.com"
                                        className="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                                    >
                                        info@zenitosinc.com
                                    </a>
                                </dd>
                            </div>
                        </dl>
                    </div>

                    <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_rgba(20,17,15,0.04)] sm:p-8">
                        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-ink">
                                        Your name
                                    </label>
                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        autoComplete="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Alex Morgan"
                                        className={inputClass}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="company" className="block text-sm font-medium text-ink">
                                        Company <span className="font-normal text-ink-soft">(optional)</span>
                                    </label>
                                    <input
                                        id="company"
                                        name="company"
                                        type="text"
                                        autoComplete="organization"
                                        value={formData.company}
                                        onChange={handleChange}
                                        placeholder="Acme Inc."
                                        className={inputClass}
                                    />
                                </div>
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-ink">
                                        Work email
                                    </label>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="alex@company.com"
                                        className={inputClass}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="focus" className="block text-sm font-medium text-ink">
                                        What can we help with?
                                    </label>
                                    <select
                                        id="focus"
                                        name="focus"
                                        value={formData.focus}
                                        onChange={handleChange}
                                        className={inputClass}
                                    >
                                        <option value="AI Product / MVP Build">AI Product / MVP Build</option>
                                        <option value="Business AI Growth & Automation">
                                            Business AI Growth &amp; Automation
                                        </option>
                                        <option value="AI Opportunity & Audit">
                                            AI Opportunity &amp; Audit
                                        </option>
                                        <option value="Custom AI Assistant / RAG">
                                            Custom AI Assistant / RAG
                                        </option>
                                        <option value="Not sure yet">Not sure yet</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-ink">
                                    Tell us about your project or workflow
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows="5"
                                    required
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="e.g. We want to build an AI-powered SaaS MVP for property managers, or automate lead qualification and proposal generation in HubSpot."
                                    className={`${inputClass} resize-y`}
                                />
                            </div>

                            <div>
                                <label htmlFor="budget" className="block text-sm font-medium text-ink">
                                    Budget range <span className="font-normal text-ink-soft">(optional)</span>
                                </label>
                                <select
                                    id="budget"
                                    name="budget"
                                    value={formData.budget}
                                    onChange={handleChange}
                                    className={inputClass}
                                >
                                    <option value="">Prefer not to say</option>
                                    <option value="Not sure yet">Not sure yet</option>
                                    <option value="Under $2,000">Under $2,000</option>
                                    <option value="$2,000 – $5,000">$2,000 – $5,000</option>
                                    <option value="$5,000 – $10,000">$5,000 – $10,000</option>
                                    <option value="$10,000 or more">$10,000 or more</option>
                                </select>
                            </div>

                            {/* Honeypot field */}
                            <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden opacity-0">
                                <label htmlFor="website">Website</label>
                                <input
                                    id="website"
                                    name="website"
                                    type="text"
                                    tabIndex="-1"
                                    autoComplete="off"
                                    value={formData.website}
                                    onChange={handleChange}
                                />
                            </div>

                            {status.message && (
                                <div
                                    role="status"
                                    className={`rounded-lg border px-4 py-3 text-sm ${
                                        status.type === 'error'
                                            ? 'border-red-200 bg-red-50 text-red-800'
                                            : 'border-emerald-200 bg-emerald-50 text-emerald-800'
                                    }`}
                                >
                                    {status.message}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-accent-deep disabled:cursor-not-allowed disabled:opacity-70"
                            >
                                {loading ? 'Sending enquiry...' : 'Send enquiry'}
                            </button>

                            <p className="text-center text-xs leading-relaxed text-ink-soft">
                                We use your details only to reply to this enquiry. No newsletter, no list, no sharing.
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
