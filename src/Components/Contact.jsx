import { useState } from 'react';
import '../index.css';

function Contact() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitted(true);
        // Simulate backend call
        setTimeout(() => {
            setIsModalOpen(false);
            setIsSubmitted(false);
        }, 3000);
    };

    return (
        <section id="kontakt" className="section contact">
            <div className="container">
                <div className="contact-box">
                    <h2 className="section-title">Võta meiega ühendust</h2>
                    <p style={{ marginBottom: '2rem' }}>Oleme valmis kuulama sinu ideid ja aitama neid ellu viia.</p>
                    <button className="btn" style={{ width: '100%', padding: '1rem' }} onClick={() => setIsModalOpen(true)}>Saada päring</button>
                </div>
            </div>

            {isModalOpen && (
                <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close" onClick={() => setIsModalOpen(false)}>&times;</button>
                        {isSubmitted ? (
                            <div className="modal-success">
                                <h3>Aitäh!</h3>
                                <p>Teie päring on saadetud ja kinnitus e-mailile on teele pandud. Võtame teiega peagi ühendust.</p>
                            </div>
                        ) : (
                            <form className="contact-form" onSubmit={handleSubmit}>
                                <h3>Saada päring</h3>
                                <div className="form-group">
                                    <label>Nimi</label>
                                    <input type="text" required placeholder="Sinu nimi" />
                                </div>
                                <div className="form-group">
                                    <label>E-mail</label>
                                    <input type="email" required placeholder="Sinu e-mail" />
                                </div>
                                <div className="form-group">
                                    <label>Telefoninumber</label>
                                    <input type="tel" required placeholder="Sinu telefoninumber" />
                                </div>
                                <div className="form-group">
                                    <label>Sõnum</label>
                                    <textarea required placeholder="Kuidas saame Sind aidata?" rows="4"></textarea>
                                </div>
                                <button type="submit" className="btn" style={{ width: '100%' }}>Saada</button>
                            </form>
                        )}
                    </div>
                </div>
            )}
        </section>
    );
}

export default Contact;
