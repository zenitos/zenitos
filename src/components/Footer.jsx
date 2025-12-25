const Footer = () => (
    <footer className="bg-slate-950 py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-2xl font-bold text-white tracking-tight">
                Zenitos<span className="text-cyan-400">.</span>
            </div>
            <div className="text-slate-500 text-sm">
                &copy; 2025 Zenitos Inc. All rights reserved.
            </div>
            <div className="flex space-x-6">
                <a href="https://www.linkedin.com/in/zenitos-software-842350288/" className="text-slate-500 hover:text-white transition-colors">LinkedIn</a>
                <a href="#" className="text-slate-500 hover:text-white transition-colors">Instagram</a>
                <a href="#" className="text-slate-500 hover:text-white transition-colors">Facebook</a>
            </div>
        </div>
    </footer>
);

export default Footer;
