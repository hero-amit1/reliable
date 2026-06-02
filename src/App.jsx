import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import About from './pages/About';
import Contact from './pages/Contact';
import Home from './pages/Home';
import HowItWorks from './pages/HowItWorks';
import NotFound from './pages/NotFound';
import Services from './pages/Services';

function App() {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <Navbar />
            <ScrollToTop />

            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/how-it-works" element={<HowItWorks />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>

            <Footer />
            <FloatingWhatsApp />
        </div>
    );
}

export default App;
