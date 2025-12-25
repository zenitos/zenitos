import { useRef } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import Background from './Background';
import ProductCard from './ProductCard';
import { productsData } from '../data/products';

const AllLabs = () => {
    const productsRef = useRef(productsData);

    return (
        <>
            <Background />
            <Navbar />
            <main className="relative z-10 pt-32 pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-4">
                            All <span className="text-gradient">Innovation Labs</span>
                        </h1>
                        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                            A complete catalog of our SaaS products, internal tools, and incubated startups.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {productsRef.current.map((product, index) => (
                            <ProductCard key={index} product={product} />
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
};

export default AllLabs;
