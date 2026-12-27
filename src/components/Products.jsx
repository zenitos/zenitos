import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import { productsData } from '../data/products';

const previewProducts = productsData.slice(0, 3);

const Products = () => (
    <section id="products" className="scroll-mt-16 border-b border-line bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-2xl">
                    <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                        Products &amp; platforms we’ve shipped
                    </h2>
                    <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                        We don’t just advise on AI — we build and run live AI products and commercial SaaS platforms ourselves, then bring that engineering rigor to our clients.
                    </p>
                </div>

                <Link
                    to="/labs"
                    className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
                >
                    View all work
                    <span aria-hidden="true">→</span>
                </Link>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {previewProducts.map((product) => (
                    <ProductCard key={product.name} product={product} />
                ))}
            </div>
        </div>
    </section>
);

export default Products;
