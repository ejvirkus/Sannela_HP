import { useState, useRef, useEffect } from 'react';
import '../index.css';

const INITIAL_FORM_STATE = {
    name: '',
    email: '',
    phone: '',
    message: '',
    website: '',
};

function Contact() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState(INITIAL_FORM_STATE);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [confirmationSent, setConfirmationSent] = useState(true);
    const [errorMessage, setErrorMessage] = useState('');
    const closeTimerRef = useRef(null);

    useEffect(() => {
        return () => {
            if (closeTimerRef.current) {
                clearTimeout(closeTimerRef.current);
            }
        };
    }, []);

    const closeModal = () => {
        if (closeTimerRef.current) {
            clearTimeout(closeTimerRef.current);
            closeTimerRef.current = null;
        }
        setIsModalOpen(false);
        setIsSubmitted(false);
        setErrorMessage('');
        setConfirmationSent(true);
    };

    const openModal = () => {
        setErrorMessage('');
        setIsSubmitted(false);
        setConfirmationSent(true);
        setIsModalOpen(true);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errorMessage) {
            setErrorMessage('');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSubmitting) {
            return;
        }

        setIsSubmitting(true);
        setErrorMessage('');

        try {
            const response = await fetch('/api/contact.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify(formData),
            });

            let data = null;
            try {
                data = await response.json();
            } catch {
                data = null;
            }

            if (!response.ok || !data?.ok) {
                setErrorMessage(
                    data?.error ||
                    'Päringu saatmine ebaõnnestus. Palun proovige uuesti või kirjutage aadressil sannela.info@gmail.com.'
                );
                return;
            }

            setConfirmationSent(data.confirmationSent !== false);
            setIsSubmitted(true);
            setFormData(INITIAL_FORM_STATE);

            closeTimerRef.current = setTimeout(() => {
                closeModal();
            }, 4000);
        } catch {
            setErrorMessage(
                'Ühenduse viga. Palun kontrollige internetiühendust või kirjutage otse aadressil sannela.info@gmail.com.'
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="kontakt" className="section contact">
            <div className="container">
                <div className="contact-box">
                    <h2 className="section-title">Võta meiega ühendust</h2>
                    <p style={{ marginBottom: '2rem' }}>Oleme valmis kuulama sinu ideid ja aitama neid ellu viia.</p>
                    <button className="btn" style={{ width: '100%', padding: '1rem' }} onClick={openModal}>Saada päring</button>
                </div>
            </div>

            {isModalOpen && (
                <div className="modal-overlay" onClick={() => { if (!isSubmitting) closeModal(); }}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close" onClick={closeModal} disabled={isSubmitting} aria-label="Sulge">&times;</button>
                        {isSubmitted ? (
                            <div className="modal-success">
                                <h3>Aitäh!</h3>
                                <p>
                                    {confirmationSent
                                        ? 'Teie päring on saadetud ja kinnitus e-mailile on teele pandud. Võtame teiega peagi ühendust.'
                                        : 'Teie päring on saadetud! Võtame teiega peagi ühendust.'}
                                </p>
                            </div>
                        ) : (
                            <form className="contact-form" onSubmit={handleSubmit}>
                                <h3>Saada päring</h3>
                                <div className="form-group">
                                    <label htmlFor="contact-name">Nimi</label>
                                    <input
                                        id="contact-name"
                                        name="name"
                                        type="text"
                                        required
                                        maxLength={120}
                                        autoComplete="name"
                                        placeholder="Sinu nimi"
                                        value={formData.name}
                                        onChange={handleChange}
                                        disabled={isSubmitting}
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="contact-email">E-mail</label>
                                    <input
                                        id="contact-email"
                                        name="email"
                                        type="email"
                                        required
                                        maxLength={254}
                                        autoComplete="email"
                                        placeholder="Sinu e-mail"
                                        value={formData.email}
                                        onChange={handleChange}
                                        disabled={isSubmitting}
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="contact-phone">Telefoninumber</label>
                                    <input
                                        id="contact-phone"
                                        name="phone"
                                        type="tel"
                                        required
                                        maxLength={40}
                                        autoComplete="tel"
                                        placeholder="Sinu telefoninumber"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        disabled={isSubmitting}
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="contact-message">Sõnum</label>
                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        required
                                        maxLength={5000}
                                        placeholder="Kuidas saame Sind aidata?"
                                        rows="4"
                                        value={formData.message}
                                        onChange={handleChange}
                                        disabled={isSubmitting}
                                    ></textarea>
                                </div>
                                <div className="form-hp" aria-hidden="true">
                                    <label htmlFor="contact-website">Koduleht</label>
                                    <input
                                        id="contact-website"
                                        name="website"
                                        type="text"
                                        tabIndex={-1}
                                        autoComplete="off"
                                        value={formData.website}
                                        onChange={handleChange}
                                    />
                                </div>
                                {errorMessage && (
                                    <p className="form-error" role="alert">{errorMessage}</p>
                                )}
                                <button
                                    type="submit"
                                    className="btn"
                                    style={{ width: '100%' }}
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? 'Saadan...' : 'Saada'}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            )}
        </section>
    );
}

export default Contact;
