import { ArrowRight } from 'lucide-react';
import '../index.css';
import Sannela1 from '../assets/AAP05719.jpg';

import { useNavigate } from 'react-router-dom';

function About() {
    const navigate = useNavigate();

    return (
        <section id="meist" className="section about">
            <div className="container about-grid">
                <div className="about-image">
                    <img src={Sannela1} alt="Sannela1" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="about-content">
                    <h2 className="section-title">Kes me oleme</h2>
                    <p>Ühendame loovuse, kogemused ja hoolikalt läbimõeldud korralduse, et iga sündmus oleks sujuv, personaalne
                        ja tähendusrikas.</p>
                    <p>Meie ettevõtte lugu sai alguse 3. juunil 2026, kuid armastus sündmuste loomise vastu on olnud meiega juba
                        palju aastaid.</p>
                    <br />
                    <button className="btn btn-outline" onClick={() => navigate('/meist')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        Loe lähemalt
                        <ArrowRight size={16} />
                    </button>
                </div>
            </div>
        </section>
    );
}

export default About;
