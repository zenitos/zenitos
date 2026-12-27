const ProductCard = ({ product }) => (
    <article className="group flex flex-col justify-between rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_rgba(20,17,15,0.04)] transition-colors hover:border-ink/25">
        <div>
            <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-full border border-line bg-paper px-2.5 py-0.5 text-xs font-medium text-ink-soft">
                    {product.category}
                </span>
                <a
                    href={product.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${product.name}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line text-ink-soft transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white"
                >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.75"
                            d="M7 17L17 7M17 7H9M17 7v8"
                        />
                    </svg>
                </a>
            </div>

            <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">
                <a
                    href={product.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-accent"
                >
                    {product.name}
                </a>
            </h3>
            <p className="mt-1 text-sm font-medium text-accent">{product.subtitle}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{product.description}</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-4">
            {product.capabilities.map((cap) => (
                <span
                    key={cap}
                    className="rounded-md bg-paper px-2.5 py-1 text-xs font-medium text-ink-soft"
                >
                    {cap}
                </span>
            ))}
        </div>
    </article>
);

export default ProductCard;
