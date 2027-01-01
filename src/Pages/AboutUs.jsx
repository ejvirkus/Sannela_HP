import '../index.css';
import Lisann from '../assets/AAP05694.jpg';
import Annela from '../assets/AAP057041.jpg';
import Sannela from '../assets/AAP05719.jpg';

function AboutUs() {
    return (
        <section id="AboutUs">
            <div className="AboutUs">
                <main>
                    {/* Block 1 */}
                    <section className="section" style={{ backgroundColor: 'var(--bg-color)', paddingTop: '160px' }}>
                        <div className="container">
                            <div className="about-block alternating-block" style={{ marginBottom: 0 }}>
                                <div className="about-image-wrapper">
                                    <img src={Sannela} alt="Sannela" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div className="about-text-wrapper">
                                    <h2>Meie lugu</h2>
                                    <p>Mõned ideed sünnivad kiiresti, teised kasvavad vaikselt aastaid.</p>
                                    <p>Meie lugu sai alguse juba ammu enne seda, kui ettevõte ametlikult sündis. Viie aasta jooksul on meid ühendanud sõprus ja mitmed ühised tegemised.</p>
                                    <p>Oleme lahendanud ootamatuid olukordi, pidanud pikki koosolekuid ning veelgi pikemaid vestlusi maailma asjadest, tulevikuplaanidest ning ideedest, mida ühel päeval ellu viia. Kiirelt ilmnes, et mõtleme paljudes asjades sarnaselt ning täiendame teineteist loomulikul viisil.</p>
                                    <p>Meie koostöö tugevuseks on usaldus, avatud suhtlus ja võime mõista teineteist sageli juba poole sõna pealt. Kui üks meist näeb suurt pilti ja loob ideid, siis teine aitab need süsteemselt ja läbimõeldult ellu viia.</p>
                                    <p>Usume, et kõige meeldejäävamad sündmused sünnivad siis, kui loovus, hea korraldus ja siiras hoolimine käivad käsikäes. Just selliseid kogemusi soovime luua ka oma klientidele.</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Block 2 */}
                    <section className="section" style={{ backgroundColor: 'var(--light-tone)' }}>
                        <div className="container">
                            <div className="about-block alternating-block reverse" style={{ marginBottom: 0 }}>
                                <div className="about-image-wrapper">
                                    <img src={Lisann} alt="Lisann" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div className="about-text-wrapper">
                                    <h2>Lisann Raid</h2>
                                    <p>Mulle meeldib luua hetki, mis toovad inimesed kokku - olgu selleks kontsert, seminar, pulm, sünnipäev või mõni muu oluline sündmus. Kõige rohkem rõõmustab mind moment, mil esialgsest mõttest saab päris sündmus. Sündmus, mis toob inimesed kokku ja loob väärtuslikke mälestusi.</p>
                                    <p>Olen omandanud sotsiaalteaduste bakalaurusekraadi kultuurikorralduse erialal ning aastaid tegutsenud kultuurikorralduse valdkonnas, planeerides ja ellu viies väga erinevaid sündmusi – alates kontsertidest ja kogukonnaüritustest kuni seminaride, pidulike vastuvõttude ja eriliste tähtpäevadeni. Ihkan leida lahendusi, hoida tervikpilti ning märgata ka neid väikseid detaile, mis sageli kogu sündmuse õnnestumise määravad.</p>
                                    <p>Minu portfooliosse kuuluvad:</p>
                                    <ul>
                                        <li>Viljandi Folk</li>
                                        <li>Treski Fest</li>
                                        <li>Tallinn Music Week</li>
                                        <li>Eesti Muusikaettevõtlus auhinnagala (EMEA)</li>
                                        <li>pulmad, matused, ettevõtete sündmused jpm</li>
                                    </ul>
                                    <p>Pean oluliseks avatud suhtlust, usaldusväärsust ja seda, et iga klient tunneks end kogu protsessi jooksul hoituna. Minu jaoks on iga sündmus oma nägu ning väärib personaalset lähenemist.</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Block 3 */}
                    <section className="section" style={{ backgroundColor: 'var(--bg-color)' }}>
                        <div className="container">
                            <div className="about-block alternating-block" style={{ marginBottom: 0 }}>
                                <div className="about-image-wrapper">
                                    <img src={Annela} alt="Annela" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div className="about-text-wrapper">
                                    <h2>Annela Virkus</h2>
                                    <p>Minu jaoks on oluline teha tööd, mis pakub nii mulle kui teistele rõõmu, loob positiivseid tundeid ning võimaldab olla osa millestki olulisest.</p>
                                    <p>Oma teekonda sündmuskorralduses alustasin juba põhikoolis, kus õpilasesinduse koosseisus kuulusin erinevate koolisündmuste korraldustiimidesse ning loovtööna sõbrapäeva kontserdi teoks tegin. Sealt edasi on tee mind ürituste radadele tagasi viinud. Olen korraldanud nii Halloweeni, beebi- ja sünnipäevapidusid, jõulukontserte, laagreid kui ka kollektiivide koosolekuid ja töötubasid. Aastate jooksul on tekkinud suur teadmistepagas projektide ja sündmuste nähtamatutest, kuid väga olulistest detailidest, nagu eelarved, taotlused, pakkumised.</p>
                                    <p>Olen lõpetanud ettevõtluse ja projektijuhtimise eriala ning hindan süsteemsust, selgust ja hästi toimivaid protsessid. Tabelid, ajakavad, hinnapakkumised ja tehnilised lahendused on minu jaoks mitte kohustus, vaid osa tööst, mida ma tõeliselt naudin. Rahulik meel ja põhjalikkus aitavad mul leida lahendusi ka keerulisemates olukordades.</p>
                                    <p>Emana hindan eriti aega, häid inimesi ja väärtuslikke kogemusi. Just seetõttu soovin luua sündmusi, mis pakuvad rõõmu, ühendavad inimesi ning jätavad endast sooja mälestuse.</p>
                                </div>
                            </div>
                        </div>
                    </section>
                </main>
            </div>
        </section>
    );
}

export default AboutUs;
