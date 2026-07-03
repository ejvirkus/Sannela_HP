import React from 'react';
import { Leaf, Heart, Sparkles, Calendar, ArrowRight } from 'lucide-react';
import '../index.css';
import AboutUs from '../Pages/AboutUs.jsx';

import { useNavigate } from 'react-router-dom';

function About() {
    const navigate = useNavigate();

    return (
        <section id="about" className="section about">
            <div className="container about-grid">
                <div className="about-image">
                    {/* Placeholder for an aesthetic image */}
                    <div style={{
                        width: '100%', height: '100%', backgroundColor: '#E2E8D7', display: 'flex',
                        alignItems: 'center', justifyContent: 'center', color: '#4B4B4B'
                    }}>
                        <Leaf size={64} opacity={0.5} />
                    </div>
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
};

export default About;
