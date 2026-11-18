import image from '../assets/L&M_websize-65.jpg';
import '../index.css';

function Hero() {
  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="avaleht" className="hero" style={{ backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center 15%', height: '100%', width: '100%' }}>
      <div className="hero-content">
        <h1>Sannela</h1>
        <p>Loome meeldejäävaid sündmusi, mis ühendavad inimesi</p>
        <div className="hero-buttons">
          <button className="btn" onClick={() => scrollTo('teenused')}>Meie teenused</button>
          <button className="btn btn-outline" onClick={() => scrollTo('kontakt')}>Võta ühendust</button>
        </div>
      </div>
      <p style={{ color: 'var(--primary-color)', position: 'absolute', bottom: '-3.5%', right: '1.5%', fontSize: '1rem' }}>Foto: Laura Rohtlaan</p>
    </section >
  );
}

export default Hero;
