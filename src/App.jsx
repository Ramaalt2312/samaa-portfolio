import { useState, useEffect } from 'react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import About from './pages/About';
import MyWork from './pages/MyWork';
import Contact from './pages/Contact';

import './App.css';

function App() {
    const [page, setPage] = useState(
        window.location.hash || '#home'
    );

    useEffect(() => {
        function handleNavigation() {
            const hash = window.location.hash || '#home';

            if (hash !== '#project-gallery') {
                setPage(hash);
                window.scrollTo(0, 0);
            }
        }

        window.addEventListener('hashchange', handleNavigation);

        return () => {
            window.removeEventListener('hashchange', handleNavigation);
        };
    }, []);

    let content;

    if (page === '#about') {
        content = <About />;
    } else if (page === '#work' || page === '#project-gallery') {
        content = <MyWork />;
    } else if (page === '#contact') {
        content = <Contact />;
    } else {
        content = <Home />;
    }

    return (
        <>
            <Navbar />
            {content}
            <Footer />
        </>
    );
}

export default App;