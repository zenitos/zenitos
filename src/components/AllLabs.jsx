import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ProductCard from './ProductCard';
import { productsData } from '../data/products';

const AllLabs = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="flex min-h-dvh flex-col bg-white text-ink">
            <Navbar />
            <main className="flex-1 bg-paper">
                <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-ink"
                    >
                        <span aria-hidden="true">←</span>
                        Back to home
                    </Link>

                    <div className="mt-6 max-w-2xl">
                        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs font-medium tracking-wide text-ink-soft uppercase">
                            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent"></span>
                            Zenitos Labs &amp; Portfolio
                        </p>
                        <h1 className="text-4xl leading-[1.08] font-semibold tracking-tight text-ink sm:text-5xl">
                            AI products &amp; client platforms
                        </h1>
                        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                            A complete look at the AI products incubated in our studio and the commercial software platforms we’ve engineered for partners.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {productsData.map((product) => (
                            <ProductCard key={product.name} product={product} />
                        ))}
                    </div>

                    <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-white p-8 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="text-xl font-semibold tracking-tight text-ink">
                                Building an AI product or scaling your business with AI?
                            </h2>
                            <p className="mt-1.5 text-[15px] text-ink-soft">
                                Tell us what you’re working on and we’ll reply within one business day.
                            </p>
                        </div>
                        <Link
                            to="/#contact"
                            className="inline-flex shrink-0 items-center justify-center rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-accent-deep"
                        >
                            Start a conversation
                        </Link>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default AllLabs;
