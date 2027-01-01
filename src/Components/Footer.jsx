import { useNavigate, useLocation } from 'react-router-dom';
import '../index.css';

function Footer() {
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
                            <li><a href="#avaleht" onClick={(e) => { e.preventDefault(); handleNav('home'); }}>Avaleht</a></li>
                            <li><a href="#meist" onClick={(e) => { e.preventDefault(); handleNav('about-page'); }}>Meist</a></li>
                            <li><a href="#teenused" onClick={(e) => { e.preventDefault(); handleNav('teenused'); }}>Teenused</a></li>
                            <li><a href="#kontakt" onClick={(e) => { e.preventDefault(); handleNav('kontakt'); }}>Kontakt</a></li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4>Kontakt</h4>
                        <ul>
                            <li>Sannela OÜ</li>
                            <li>Reg. kood: 17562920</li>
                            <li><a href="mailto:sannela.info@gmail.com" target="_blank" rel="noopener noreferrer">sannela.info@gmail.com</a></li>
                            <li><a href="https://maps.google.com/?q=Viljandi" target="_blank" rel="noopener noreferrer">Viljandi, Eesti</a></li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4>Sotsiaalmeedia</h4>
                        <ul>
                            <li><a href="https://www.instagram.com/sannelaevents" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                            <li><a href="https://www.facebook.com/profile.php?id=61592574271565" target="_blank" rel="noopener noreferrer">Facebook</a></li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    &copy; {new Date().getFullYear()} Sannela OÜ. Kõik õigused kaitstud.
                </div>
            </div>
        </footer>
    );
}

export default Footer
