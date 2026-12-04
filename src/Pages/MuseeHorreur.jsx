import CardAccueil from "../Components/CardAccueil.jsx";
import "../styles/Accueil.css";
import "../styles/MuseeHorreur.css";

const revolutions = [
    { id: 1, date: 2006, titre: "Explosion des réseaux sociaux", description: "L'exposition permanente de la vie privée commence à se banaliser.", section: "internet" },
    { id: 2, date: 2013, titre: "Révélations d'Edward Snowden", description: "La surveillance numérique de masse prend une dimension mondiale.", section: "internet" },
    { id: 3, date: 2017, titre: "WannaCry", description: "Un ransomware paralyse des organisations dans de nombreux pays, dont des hôpitaux.", section: "internet" },
    { id: 4, date: 2022, titre: "Deepfakes et désinformation", description: "La frontière entre vrai et faux devient de plus en plus floue.", section: "internet" },
    { id: 5, date: 2022, titre: "Explosion de l'IA générative", description: "La création de faux contenus devient accessible à tous.", section: "ia" },
    { id: 6, date: 2023, titre: "Première vague d'arnaques utilisant des clones vocaux", description: "L'identité sonore devient falsifiable.", section: "ia" },
    { id: 7, date: 2025, titre: "Accélération des fraudes et contenus artificiels", description: "La vérification de l'authenticité devient un défi quotidien.", section: "ia" },
    { id: 8, date: 2028, titre: "Des agents IA prennent des décisions administratives sans véritable contrôle humain", description: "Perte de responsabilité", section: "ia" },
    { id: 9, date: 2032, titre: "Des assistants numériques connaissent mieux nos habitudes que nos proches", description: "Disparition de l'intimité", section: "ia" },
    { id: 10, date: 2037, titre: "Effondrement d'une partie des protections numériques obsolètes", description: "Les identités numériques sont menacées", section: "quantique" },
    { id: 11, date: 2040, titre: "Des systèmes quantiques et des IA sont interconnectés", description: "Des décisions complexes deviennent difficiles à comprendre", section: "quantique" },
    { id: 12, date: 2044, titre: "Une nouvelle génération de cyberattaques exploite des capacités de calcul avancées", description: "La cybersécurité doit être entièrement repensée", section: "quantique" },
    { id: 13, date: 2046, titre: "Une société hyperconnectée découvre sa dépendance absolue aux infrastructures informatiques", description: "Le monde peut-il encore fonctionner sans ses machines ?", section: "quantique" },
];

const museeImages = `${import.meta.env.BASE_URL}musee-horreur/`;

const eres = [
    {
        id: "internet",
        titre: "Ère d’Internet",
        periode: "2006 – 2022",
        lien: "Internet",
        image: "surveillance.webp",
        dimensions: [1440, 954],
        alt: "Caméra de surveillance et son ombre sur un mur de briques",
        legende: "Caméra de vidéosurveillance",
        auteur: "Raysonho @ Open Grid Scheduler / Grid Engine",
        source: "CCTVBrickWall2.jpg",
        licence: "CC0 1.0",
        lienLicence: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
    {
        id: "ia",
        titre: "Ère de l’intelligence artificielle",
        periode: "2022 – 2035",
        lien: "Intelligence artificielle",
        image: "visages.webp",
        dimensions: [1440, 960],
        alt: "Des repères encadrent les visages de personnes réunies autour d’une table",
        legende: "Démonstration de reconnaissance faciale",
        auteur: "Pete Woodhead",
        source: "Demonstration_of_facial_recognition_software.jpg",
        licence: "CC BY 2.0",
        lienLicence: "https://creativecommons.org/licenses/by/2.0/",
    },
    {
        id: "quantique",
        titre: "Ère du quantique",
        periode: "2035 – 2046",
        lien: "Quantique",
        image: "serveurs.webp",
        dimensions: [1440, 956],
        alt: "Rangées de baies de serveurs de part et d’autre d’une allée étroite",
        legende: "Baies de serveurs du NERSC",
        auteur: "Derrick Coetzee",
        source: "Front_of_server_racks_at_NERSC.jpg",
        licence: "CC0 1.0",
        lienLicence: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
];

export default function MuseeHorreur() {
    return (
        <div className="accueil musee-horreur">
            <header className="accueil-entree" id="entree-horreur">
                <div className="accueil-ouverture">
                    <div className="accueil-introduction">
                        <p className="accueil-periode">2006 – 2046</p>
                        <h1>Musée de<br />l’horreur</h1>
                        <p className="accueil-chapeau">
                            De la surveillance de masse à la dépendance aux machines,
                            explorez la face sombre des révolutions numériques.
                        </p>
                        <a className="accueil-visite" href="#internet">Commencer la visite</a>
                    </div>

                    <figure className="accueil-photo accueil-photo-entree">
                        <img
                            src={`${museeImages}couloir.webp`}
                            alt="Long couloir délabré, avec des flaques au sol et une faible lueur au fond"
                            width="1440"
                            height="958"
                            fetchPriority="high"
                        />
                    </figure>
                </div>

                <nav className="accueil-sommaire" aria-label="Les trois ères du musée">
                    {eres.map(ere => (
                        <a key={ere.id} href={`#${ere.id}`}>
                            <span>{ere.lien}</span>
                            <span className="accueil-sommaire-periode">{ere.periode}</span>
                        </a>
                    ))}
                </nav>
            </header>

            {eres.map(ere => (
                <section
                    key={ere.id}
                    id={ere.id}
                    className={`accueil-section accueil-section-${ere.id}`}
                    aria-labelledby={`titre-${ere.id}`}
                    tabIndex={-1}
                >
                    <header className="accueil-chapitre">
                        <div className="accueil-chapitre-titre">
                            <p className="accueil-periode">{ere.periode}</p>
                            <h2 id={`titre-${ere.id}`}>{ere.titre}</h2>
                            {ere.id === "quantique" && (
                                <p className="accueil-fiction">Scénario fictif</p>
                            )}
                        </div>

                        <figure className="accueil-photo accueil-photo-chapitre">
                            <img
                                src={`${museeImages}${ere.image}`}
                                alt={ere.alt}
                                width={ere.dimensions[0]}
                                height={ere.dimensions[1]}
                                loading="lazy"
                                decoding="async"
                            />
                        </figure>
                    </header>

                    <div className="accueil-chronologie">
                        {revolutions
                            .filter(revolution => revolution.section === ere.id)
                            .map(revolution => (
                                <CardAccueil
                                    key={revolution.id}
                                    date={revolution.date}
                                    titre={revolution.titre}
                                    description={revolution.description}
                                    fiction={revolution.date >= 2028}
                                />
                            ))}
                    </div>

                    {ere.id === "quantique" && (
                        <>
                            <details className="accueil-credits">
                                <summary>Crédits photographiques</summary>
                                <ul>
                                    <li>
                                        <span>Couloir d’un bâtiment délaissé, Ban Chang</span>
                                        <span>
                                            <a href="https://commons.wikimedia.org/wiki/File:DSC_7573_A_long_dim_corridor_in_an_unfinished_or_abandoned_building_with_cracked_plaster_walls_and_puddles_reflecting_the_ceiling.jpg">PattayaPatrol</a>
                                            {" · "}
                                            <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
                                            {" · Image redimensionnée et teintée à l’écran"}
                                        </span>
                                    </li>
                                    {eres.map(ere => (
                                        <li key={ere.id}>
                                            <span>{ere.legende}</span>
                                            <span>
                                                <a href={`https://commons.wikimedia.org/wiki/File:${ere.source}`}>{ere.auteur}</a>
                                                {" · "}
                                                <a href={ere.lienLicence}>{ere.licence}</a>
                                                {" · Image redimensionnée, recadrée et teintée à l’écran"}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </details>
                            <a className="accueil-retour" href="#entree-horreur">Revenir à l’entrée du musée</a>
                        </>
                    )}
                </section>
            ))}
        </div>
    );
}
