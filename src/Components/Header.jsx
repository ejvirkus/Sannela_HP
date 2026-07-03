import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../index.css';

function Header() {
    const navigate = useNavigate();
    const location = useLocation();

    const handleNav = (target) => {
        if (target === 'about-page') {
            navigate('/meist');
        } else if (target === 'home') {
            if (location.pathname !== '/') {
                navigate('/');
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            if (location.pathname !== '/') {
                navigate('/');
                setTimeout(() => {
                    const element = document.getElementById(target);
                    if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                    }
                }, 100);
            } else {
                const element = document.getElementById(target);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }
        }
    };

    return (
        <header className="header">
            <div className="header-container">
                <div className="logo" style={{cursor: 'pointer'}} onClick={() => handleNav('home')}>Sannela</div>
                <nav className="nav-links">
                    <button className="nav-item btn-outline" style={{ border: 'none' }} onClick={() => handleNav('home')}>Avaleht</button>
                    <button className="nav-item btn-outline" style={{ border: 'none' }} onClick={() => handleNav('about-page')}>Meist</button>
                    <button className="nav-item btn-outline" style={{ border: 'none' }} onClick={() => handleNav('services')}>Teenused</button>
                    <button className="nav-item btn-outline" style={{ border: 'none' }} onClick={() => handleNav('contact')}>Kontakt</button>
                </nav>
            </div>
        </header>
    );
};

export default Header;