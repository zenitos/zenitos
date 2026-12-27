import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const navLinks = [
    { label: 'Who we help', hash: '#who-we-help' },
    { label: 'Solutions', hash: '#solutions' },
    { label: 'How it runs', hash: '#how-it-works' },
    { label: 'Our work', hash: '#products' },
    { label: 'How we work', hash: '#how-we-work' },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const handleSectionClick = (e, hash) => {
        e.preventDefault();
        setIsOpen(false);

        if (location.pathname !== '/') {
            navigate(`/${hash}`);
            return;
        }

        const targetId = hash.replace('#', '');
        const el = document.getElementById(targetId);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
            window.history.replaceState(null, '', hash);
        }
    };

    const handleBrandClick = (e) => {
        setIsOpen(false);
        if (location.pathname === '/') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            window.history.replaceState(null, '', '/');
        }
    };

    return (
        <header className="sticky top-0 z-40 border-b border-line/80 bg-white/85 backdrop-blur">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
                <Link
                    to="/"
                    onClick={handleBrandClick}
                    className="flex items-center"
                >
                    <img
                        src="/zenitos-logo-horizontal.png"
                        alt="Zenitos — Think Future"
                        className="h-9 w-auto sm:h-10"
                    />
                </Link>

                <nav aria-label="Main" className="hidden items-center gap-7 text-sm text-ink-soft md:flex">
                    {navLinks.map((item) => (
                        <a
                            key={item.hash}
                            href={`/${item.hash}`}
                            onClick={(e) => handleSectionClick(e, item.hash)}
                            className="transition-colors hover:text-ink"
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-3">
                    <a
                        href="/#contact"
                        onClick={(e) => handleSectionClick(e, '#contact')}
                        className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-deep"
                    >
                        Start a conversation
                    </a>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        type="button"
                        aria-expanded={isOpen}
                        aria-label="Toggle navigation menu"
                        className="inline-flex items-center justify-center rounded-lg border border-line p-2 text-ink-soft transition-colors hover:border-ink/25 hover:text-ink md:hidden"
                    >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1.75"
                                d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
                            />
                        </svg>
                    </button>
                </div>
            </div>

            {isOpen && (
                <div className="border-t border-line bg-white md:hidden">
                    <div className="mx-auto max-w-6xl space-y-1 px-5 py-4">
                        {navLinks.map((item) => (
                            <a
                                key={item.hash}
                                href={`/${item.hash}`}
                                onClick={(e) => handleSectionClick(e, item.hash)}
                                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink-soft transition-colors hover:bg-paper hover:text-ink"
                            >
                                {item.label}
                            </a>
                        ))}
                        <Link
                            to="/labs"
                            onClick={() => setIsOpen(false)}
                            className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink-soft transition-colors hover:bg-paper hover:text-ink"
                        >
                            All Labs &amp; Products
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
