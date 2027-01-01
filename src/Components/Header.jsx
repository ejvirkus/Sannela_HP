import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import '../index.css';
import Logo from '../assets/Logo.png';

function Header() {
    const navigate = useNavigate();
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const handleNav = (target) => {
        setIsMenuOpen(false); // Close menu on navigation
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
                <div className="logo" style={{ cursor: 'pointer', height: '60px', display: 'flex', alignItems: 'center' }} onClick={() => handleNav('home')}>
                    <img src={Logo} alt="Logo" style={{ height: '100%', width: 'auto', objectFit: 'contain', transform: 'scale(1.8)' }} />
                </div>

                {/* Mobile Menu Toggle */}
                <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle menu">
                    {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

                <nav className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
                    <button className="nav-item btn-outline" style={{ border: 'none' }} onClick={() => handleNav('home')}>Avaleht</button>
                    <button className="nav-item btn-outline" style={{ border: 'none' }} onClick={() => handleNav('about-page')}>Meist</button>
                    <button className="nav-item btn-outline" style={{ border: 'none' }} onClick={() => handleNav('teenused')}>Teenused</button>
                    <button className="nav-item btn-outline" style={{ border: 'none' }} onClick={() => handleNav('kontakt')}>Kontakt</button>
                </nav>
            </div>
        </header>
    );
}

export default Header;
