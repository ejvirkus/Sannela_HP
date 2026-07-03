import React from 'react';
import { Leaf, Heart, Sparkles } from 'lucide-react';
import '../index.css';

function AboutUs() {
    return (
        <div className="AboutUs">
            <main>
                <section className="section page-header" style={{ textAlign: 'center', backgroundColor: '#F8F9F5', paddingTop: '160px', paddingBottom: '4rem' }}>
                    <div className="container">
                        <h1 style={{ fontSize: '3rem', color: '#4B4B4B', marginBottom: '1rem' }}>Meist</h1>
                        <p style={{ maxWidth: '600px', margin: '0 auto', opacity: 0.8 }}>Sannela on sündmuste korraldamise ettevõte, mis on asutatud 2026. aastal.</p>
                    </div>
                </section>

                <section className="section about-blocks">
                    <div className="container">
                        {/* Block 1 */}
                        <div className="about-block alternating-block">
                            <div className="about-image-wrapper">
                                <div className="placeholder-img">
                                    <Leaf size={48} opacity={0.5} />
                                </div>
                            </div>
                            <div className="about-text-wrapper">
                                <h2>Meie visioon</h2>
                                <p>Soovime luua sündmusi, mis pole lihtsalt ilusad, vaid ka tähendusrikkad. Iga detail on meie jaoks oluline ja me panustame kogu hingega, et saavutada oodatud tulemus.</p>
                            </div>
                        </div>

                        {/* Block 2 */}
                        <div className="about-block alternating-block reverse">
                            <div className="about-image-wrapper">
                                <div className="placeholder-img">
                                    <Heart size={48} opacity={0.5} />
                                </div>
                            </div>
                            <div className="about-text-wrapper">
                                <h2>Meie kogemus</h2>
                                <p>Oleme aastaid tegutsenud ürituste korraldamise valdkonnas, aidates ellu viia nii väiksemaid erapidusid kui ka suurejoonelisi firmaüritusi. Meie meeskond koosneb oma ala proffidest.</p>
                            </div>
                        </div>

                        {/* Block 3 */}
                        <div className="about-block alternating-block">
                            <div className="about-image-wrapper">
                                <div className="placeholder-img">
                                    <Sparkles size={48} opacity={0.5} />
                                </div>
                            </div>
                            <div className="about-text-wrapper">
                                <h2>Meie lähenemine</h2>
                                <p>Iga klient on meie jaoks eriline. Kuulame teie soove ja pakume välja unikaalseid lahendusi, mis teevad teie sündmuse kordumatuks ja meeldejäävaks.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default AboutUs;