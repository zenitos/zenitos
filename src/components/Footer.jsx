import { Link } from 'react-router-dom';

const Footer = () => (
    <footer className="bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
                <Link
                    to="/"
                    className="inline-flex items-center"
                >
                    <img
                        src="/zenitos-logo-horizontal.png"
                        alt="Zenitos — Think Future"
                        className="h-10 w-auto"
                    />
                </Link>
                <p className="mt-2 text-sm text-ink-soft">
                    AI product engineering &amp; business growth systems.
                </p>
            </div>

            <div className="flex flex-col gap-2 text-sm text-ink-soft sm:items-end sm:text-right">
                <div className="flex flex-wrap items-center gap-5">
                    <a
                        href="mailto:sales@zenitosinc.com"
                        className="transition-colors hover:text-ink"
                    >
                        sales@zenitosinc.com
                    </a>
                    <Link to="/labs" className="transition-colors hover:text-ink">
                        All Products
                    </Link>
                    <a
                        href="https://www.linkedin.com/in/zenitos-software-842350288/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-ink"
                    >
                        LinkedIn
                    </a>
                    <Link to="/#contact" className="font-medium text-ink transition-colors hover:text-accent">
                        Start a conversation →
                    </Link>
                </div>
                <p className="mt-1">© {new Date().getFullYear()} Zenitos Inc. All rights reserved.</p>
            </div>
        </div>
    </footer>
);

export default Footer;
