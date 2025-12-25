const About = () => (
    <section id="about" className="relative z-10 py-16 bg-slate-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">About Us</h2>
            <div className="glass-card rounded-2xl p-8 md:p-12 border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 via-cyan-500 to-violet-500 opacity-50"></div>
                <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-light">
                    At <span className="text-white font-medium">Zenitos</span> , we aren’t just vendors; we are creators. We operate at the intersection of a premium software consultancy and an innovative product studio. By building and scaling our own successful SaaS platforms like <a href="https://recipefy.io/" target="_blank" className="text-violet-400 hover:text-white transition-colors">Recipefy.io</a> and <a href="https://realtyfyai.com/" target="_blank" className="text-cyan-400 hover:text-white transition-colors">Realtyfyai.com</a>. We gain the real-world insights necessary to navigate your digital journey. We don't just deliver code; we deliver market-ready engineered solutions.
                </p>
            </div>
        </div>
    </section>
);

export default About;
