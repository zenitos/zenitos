import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Contact from './Contact';
import { Hero, WhoWeHelp, Services, Process, Products, About, Footer } from './Sections';

const Home = () => {
    const { hash } = useLocation();

    useEffect(() => {
        if (!hash) return;
        const targetId = hash.replace('#', '');
        const el = document.getElementById(targetId);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    }, [hash]);

    return (
        <div className="min-h-dvh bg-white text-ink">
            <Navbar />
            <main>
                <Hero />
                <WhoWeHelp />
                <Services />
                <Process />
                <Products />
                <About />
                <Contact />
            </main>
            <Footer />
        </div>
    );
};

export default Home;
