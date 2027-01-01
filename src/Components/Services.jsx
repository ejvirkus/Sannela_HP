import { useState } from 'react';
import { Heart, Sparkles, Briefcase, ArrowRight } from 'lucide-react';
import '../index.css';

function Services() {
    const [selectedService, setSelectedService] = useState(null);

    const services = [
        {
            icon: <Heart size={28} />,
            title: "Pulmad",
            desc: "Meie soov on muuta teie eriline päev just teie nägu, et saaksite muretult nautida iga hetke.",
            details: [
                "Pulmapäev on üks elu kaunimaid ja tähendusrikkamaid sündmusi. Aitame teil luua päeva, mis peegeldab teie isikupära ja armastuslugu algusest lõpuni.",
                "Pakume nii terviklikku pulmakorraldust (alates asukoha valikust kuni pisidetailideni välja) kui ka pulmapäeva koordineerimist kohapeal, et teie ja teie lähedased saaksite keskenduda vaid tähistamisele."
            ]
        },
        {
            icon: <Sparkles size={28} />,
            title: "Erapeod",
            desc: "Alates hubasest koosviibimisest kuni meeldejäävate suursündmusteni!",
            details: [
                "Olgu tegu sünnipäeva, juubeli, beebipeo, tüdrukuteõhtu või mõne muu olulise tähtpäevaga – aitame muuta iga koosviibimise eriliseks ja meeldejäävaks.",
                "Hoolitseme kontseptsiooni, peokoha, toitlustuse, meelelahutuse ning dekoratsioonide eest, et teie saaksite oma külalistega muretult aega veeta."
            ]
        },
        {
            icon: <Briefcase size={28} />,
            title: "Firmapeod",
            desc: "Kliendiüritused, suvepäevad, aastapäevad, jõulupeod ja palju muud.",
            details: [
                "Hästi korraldatud ettevõtte sündmus liidab meeskonda, motiveerib töötajaid ja jätab partneritele professionaalse mulje.",
                "Korraldame suve- ja talvepäevi, jõulupidusid, seminare, konverentse, tänuüritusi ning tähtpäevi. Leiame sobiva asukoha, programmi ja tehnilise lahenduse vastavalt teie ettevõtte eesmärkidele."
            ]
        }
    ];

    const scrollToContact = () => {
        setSelectedService(null);
        const element = document.getElementById('kontakt');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="teenused" className="section services">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h2 className="section-title">Mida me pakume</h2>
                    <p style={{ maxWidth: '600px', margin: '0 auto' }}>Meie teenused on loodud pakkuma täielikku meelerahu ja parimat kvaliteeti.</p>
                </div>

                <div className="services-grid" style={{ maxWidth: '1000px', margin: '0 auto' }}>
                    {services.map((service, idx) => (
                        <div key={idx} className="service-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                            <div>
                                <div className="service-icon">
                                    {service.icon}
                                </div>
                                <h3 style={{ marginBottom: '1rem' }}>{service.title}</h3>
                                <p style={{ opacity: 0.8, marginBottom: '2rem' }}>{service.desc}</p>
                            </div>
                            <button
                                className="btn btn-outline"
                                onClick={() => setSelectedService(service)}
                                style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', alignSelf: 'center' }}
                            >
                                Loe lähemalt
                                <ArrowRight size={16} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {selectedService && (
                <div className="modal-overlay" onClick={() => setSelectedService(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '550px', textAlign: 'center' }}>
                        <button className="modal-close" onClick={() => setSelectedService(null)}>&times;</button>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                            <div className="service-icon" style={{ margin: 0, width: '60px', height: '60px' }}>
                                {selectedService.icon}
                            </div>
                            <h3 style={{ fontSize: '2rem', margin: 0 }}>{selectedService.title}</h3>
                        </div>
                        {selectedService.details.map((paragraph, index) => (
                            <p key={index} style={{ marginBottom: '1rem', lineHeight: '1.7' }}>
                                {paragraph}
                            </p>
                        ))}
                        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                            <button className="btn" onClick={scrollToContact}>
                                Võta ühendust
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

export default Services;
