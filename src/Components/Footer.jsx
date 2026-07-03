import React from 'react';
import { Leaf, Heart, Sparkles, Calendar, ArrowRight } from 'lucide-react';
import '../index.css';

function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-col" style={{ flex: 1 }}>
                        <div className="footer-logo">Sannela</div>
                        <p style={{ opacity: 0.8, maxWidth: '300px' }}>Loome meeldejäävaid sündmusi, mis ühendavad inimesi.</p>
                    </div>
                    <div className="footer-col">
                        <h4>Navigatsioon</h4>
                        <ul>
                            <li><a href="#home">Avaleht</a></li>
                            <li><a href="#about">Meist</a></li>
                            <li><a href="#services">Teenused</a></li>
                            <li><a href="#contact">Kontakt</a></li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4>Kontakt</h4>
                        <ul>
                            <li>sannela@gmail.com</li>
                            <li>+372 XXXX XXXX</li>
                            <li>Viljandi, Eesti</li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    &copy; {new Date().getFullYear()} Sannela OÜ. Kõik õigused kaitstud.
                </div>
            </div>
        </footer>
    );
};

export default Footer
