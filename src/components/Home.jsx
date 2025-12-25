import Navbar from './Navbar';
import Contact from './Contact';
import { Hero, About, Services, Products, Clients, Footer, Background } from './Sections';

const Home = () => {
    return (
        <>
            <Background />
            <Navbar />
            <main>
                <Hero />
                <About />
                <Services />
                <Products />
                <Clients />
                <Contact />
            </main>
            <Footer />
        </>
    );
};

export default Home;
