import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import { productsData } from '../data/products';

// Show only the first 3 products on the homepage as a preview
const previewProducts = productsData.slice(0, 3);

const ViewAllLabs = () => (
    <div className="mt-4 md:mt-0">
        <Link to="/labs" className="text-violet-400 hover:text-white transition-colors flex items-center font-medium">
            View All Labs
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
        </Link>
    </div>
);

const Products = () => (
    <section id="products" className="relative z-10 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16 flex flex-col md:flex-row justify-between items-end">
                <div>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Our Products</h2>
                    <p className="text-slate-400 text-lg">Innovations brewed in our own labs.</p>
                </div>
                <ViewAllLabs />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {previewProducts.map((product, index) => (
                    <ProductCard key={index} product={product} />
                ))}
            </div>
        </div>
    </section>
);

export default Products;
