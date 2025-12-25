/* eslint-disable react/prop-types */

const ProductCard = ({ product }) => (
    <div className={`group relative rounded-3xl overflow-hidden glass-card transition-all duration-500 ${product.colorConfig.border}`}>
        <div className="aspect-w-16 aspect-h-9 w-full h-64 overflow-hidden">
            <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
            />
        </div>
        <div className="p-8">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-2xl font-bold text-white">
                        <a href={product.url} target="_blank" rel="noreferrer">{product.name}</a>
                    </h3>
                    <p className={`${product.colorConfig.subtitle} text-sm font-medium`}>{product.subtitle}</p>
                </div>
                <div className={`w-10 h-10 rounded-full bg-white/5 flex items-center justify-center transition-colors ${product.colorConfig.iconBg}`}>
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                </div>
            </div>
            <p className="text-slate-400">{product.description}</p>
        </div>
    </div>
);

export default ProductCard;
