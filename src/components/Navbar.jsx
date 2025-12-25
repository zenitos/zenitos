import { useState } from 'react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full z-50 transition-all duration-300" id="navbar">
            <div className="glass border-b border-white/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        <div className="flex items-center gap-4 flex-shrink-0 cursor-pointer group">
                            <span className="text-2xl font-bold text-white tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-violet-400 group-hover:to-cyan-400 transition-all duration-300">
                                Zenitos<span className="text-cyan-400">.</span>
                            </span>
                            <div className="hidden sm:block w-px h-6 bg-white/10"></div>
                            <span className="hidden sm:block text-xs font-medium tracking-widest uppercase text-violet-300/80">
                                We Build the Future
                            </span>
                        </div>
                        <div className="hidden md:block">
                            <div className="ml-10 flex items-baseline space-x-8">
                                <a href="/#services" className="hover:text-white transition-colors duration-200 text-sm font-medium">Services</a>
                                <a href="/#products" className="hover:text-white transition-colors duration-200 text-sm font-medium">Products</a>
                                <a href="/#about" className="hover:text-white transition-colors duration-200 text-sm font-medium">About</a>
                                <a href="/#contact" className="px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/10 transition-all duration-300 hover:scale-105">
                                    Let's Talk
                                </a>
                            </div>
                        </div>
                        {/* Mobile menu button */}
                        <div className="-mr-2 flex md:hidden">
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                type="button"
                                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/10 focus:outline-none"
                            >
                                <span className="sr-only">Open main menu</span>
                                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden glass border-b border-white/5">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <a href="/#services" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Services</a>
                        <a href="/#products" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Products</a>
                        <a href="/#about" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">About</a>
                        <a href="/#contact" className="text-white bg-violet-600/20 block px-3 py-2 rounded-md text-base font-medium">Let's Talk</a>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
