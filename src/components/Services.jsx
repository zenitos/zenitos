const Services = () => (
    <section id="services" className="relative z-10 py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Services</h2>
                <div className="w-20 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Large Card */}
                <div className="md:col-span-2 glass-card rounded-3xl p-8 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                        <svg className="w-48 h-48 text-cyan-500" fill="currentColor" viewBox="0 0 20 20"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"></path></svg>
                    </div>
                    <div className="relative z-10">
                        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">Custom AI Development</h3>
                        <p className="text-slate-400 mb-6 max-w-lg">
                            We build bespoke artificial intelligence solutions tailored to your business needs. From NLP models to computer vision, we bridge the gap between theoretical AI and practical application.
                        </p>
                        <div className="flex gap-2 flex-wrap">
                            <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 text-xs rounded-full border border-cyan-500/20">LLMs</span>
                            <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 text-xs rounded-full border border-cyan-500/20">Computer Vision</span>
                            <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 text-xs rounded-full border border-cyan-500/20">Automation</span>
                        </div>
                    </div>
                </div>

                {/* Tall Card */}
                <div className="md:row-span-2 glass-card rounded-3xl p-8 relative overflow-hidden group">
                    <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-violet-600/30 rounded-full blur-3xl group-hover:bg-violet-600/50 transition-colors"></div>
                    <div className="relative z-10 h-full flex flex-col justify-between">
                        <div>
                            <div className="w-12 h-12 bg-violet-500/10 rounded-2xl flex items-center justify-center mb-6 border border-violet-500/20 group-hover:scale-110 transition-transform">
                                <svg className="w-6 h-6 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-violet-400 transition-colors">SaaS Incubation</h3>
                            <p className="text-slate-400">
                                Have an idea? We partner with founders to bring SaaS products to life. From MVP to scaling, we provide the technical muscle.
                            </p>
                        </div>
                        <div className="mt-8">
                            <ul className="space-y-3">
                                <li className="flex items-center text-slate-300 text-sm">
                                    <svg className="w-4 h-4 text-violet-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                    Technical Strategy
                                </li>
                                <li className="flex items-center text-slate-300 text-sm">
                                    <svg className="w-4 h-4 text-violet-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                    MVP Development
                                </li>
                                <li className="flex items-center text-slate-300 text-sm">
                                    <svg className="w-4 h-4 text-violet-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                    Go-to-Market Tech Support
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Regular Card */}
                <div className="glass-card rounded-3xl p-8 group">
                    <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 border border-blue-500/20 group-hover:rotate-12 transition-transform">
                        <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"></path></svg>
                    </div>
                    <h3 class="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">Cloud Architecture</h3>
                    <p className="text-slate-400 text-sm">
                        Scalable, secure, and cost-effective cloud solutions on AWS, Azure, and GCP.
                    </p>
                </div>
            </div>
        </div>
    </section>
);

export default Services;
