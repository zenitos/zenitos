const Hero = () => (
    <section className="relative z-10 pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
            <div className="inline-flex items-center px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm font-medium mb-8 animate-float">
                <span className="flex h-2 w-2 rounded-full bg-violet-400 mr-2 animate-pulse"></span>
                The Future of Software
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-8 leading-tight">
                Bridging the gap between <br />
                <span className="text-gradient">Service & Innovation</span>
            </h1>

            <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-400 mb-10">
                Zenitos is a hybrid technology company. We are a Service Provider that builds custom solutions, and a Product Studio incubating the next generation of SaaS.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a href="#contact" className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-200 bg-violet-600 font-pj focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-600 rounded-full hover:bg-violet-700">
                    <div className="absolute -inset-3 rounded-full bg-gradient-to-r from-violet-600 to-cyan-600 opacity-20 group-hover:opacity-40 blur transition-opacity duration-200"></div>
                    Start a Project
                    <svg className="w-5 h-5 ml-2 -mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
                </a>
                <a href="#products" className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-slate-300 transition-all duration-200 bg-transparent border border-white/10 rounded-full hover:bg-white/5 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900">
                    Explore Products
                </a>
            </div>
        </div>
    </section>
);

export default Hero;
