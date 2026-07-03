import React, { useState } from 'react';
import { Leaf, Heart, Sparkles, Calendar, Briefcase, Coffee } from 'lucide-react';
import '../index.css';

function Services() {
    const [activeTab, setActiveTab] = useState('private');

    const privateServices = [
        {
            icon: <Leaf size={28} />,
            title: "STARTER (Era)",
            desc: "Harmoonia ja tasakaal igas detailis. Toome looduse ilu sinu sündmusele."
        },
        {
            icon: <Heart size={28} />,
            title: "Täislahendus",
            desc: "Sinu isiklik sündmus, planeeritud algusest lõpuni suure pühendumusega."
        },
        {
            icon: <Sparkles size={28} />,
            title: "Erisoovid",
            desc: "Pöörased ideed ja unistuste elluviimine erakordsete sündmuste jaoks."
        }
    ];

    const businessServices = [
        {
            icon: <Briefcase size={28} />,
            title: "Meeskonnaseiklus",
            desc: "Motivatsiooniüritused ja suvepäevad, mis liidavad tiimi."
        },
        {
            icon: <Calendar size={28} />,
            title: "Ametlikud Vastuvõtud",
            desc: "Professionaalne korraldus tähtsateks kohtumisteks ja konverentsideks."
        },
        {
            icon: <Coffee size={28} />,
            title: "Lõõgastus",
            desc: "Hubased after-work koosviibimised ja peod."
        }
    ];

    const currentServices = activeTab === 'private' ? privateServices : businessServices;

    const toggleTab = () => {
        setActiveTab(prev => prev === 'private' ? 'business' : 'private');
    };

    return (
        <section id="services" className="section services">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                    <h2 className="section-title">Mida me pakume</h2>
                    <p style={{ maxWidth: '600px', margin: '0 auto' }}>Meie teenused on loodud pakkuma täielikku meelerahu ja erakordset kvaliteeti.</p>
                </div>

                <div className="service-buttons" style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem' }}>
                    <button className={`btn ${activeTab === 'private' ? '' : 'btn-outline'}`} onClick={() => setActiveTab('private')}>Eraklient</button>
                    <button className={`btn ${activeTab === 'business' ? '' : 'btn-outline'}`} onClick={() => setActiveTab('business')}>Äriklient</button>
                </div>
                
                <div className="carousel-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                    <div className="carousel-content" style={{ flex: 1, textAlign: 'center', animation: 'fadeIn 0.5s ease', minHeight: '350px' }} key={activeTab}>
                        <div className="services-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', maxWidth: '1000px', margin: '0 auto', gap: '2rem', marginTop: 0 }}>
                            {currentServices.map((service, idx) => (
                                <div key={idx} className="service-card">
                                    <div className="service-icon">
                                        {service.icon}
                                    </div>
                                    <h3 style={{ marginBottom: '1rem' }}>{service.title}</h3>
                                    <p style={{ opacity: 0.8 }}>{service.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
                
                <div className="carousel-indicators" style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: activeTab === 'private' ? '#C8D6C1' : '#ccc', cursor: 'pointer', transition: 'background-color 0.3s ease' }} onClick={() => setActiveTab('private')}></div>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: activeTab === 'business' ? '#C8D6C1' : '#ccc', cursor: 'pointer', transition: 'background-color 0.3s ease' }} onClick={() => setActiveTab('business')}></div>
                </div>
            </div>
        </section>
    );
};

export default Services;

