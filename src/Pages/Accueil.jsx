import CardAccueil from "../Components/CardAccueil.jsx";
import "../styles/Accueil.css";

const revolutions = [
    {
        id: 1,
        titre: "Le premier iPhone",
        date: 2007,
        description: "Présentation du premier iPhone, marquant le début de la révolution du smartphone moderne.",
        chemin_image: "",
        section: "internet"
    },
    {
        id: 2,
        titre: "Le Bitcoin",
        date: 2008,
        description: "Création du Bitcoin, marquant l'apparition d'une monnaie numérique décentralisée.",
        chemin_image: "",
        section: "internet"
    },
    {
        id: 3,
        titre: "Le boson de Higgs",
        date: 2012,
        description: "Découverte du boson de Higgs. Le calcul informatique devient essentiel aux grandes découvertes scientifiques.",
        chemin_image: "",
        section: "internet"
    },
    {
        id: 4,
        titre: "Les visioconférences",
        date: 2020,
        description: "Démocratisation et explosion des visioconférences. Le travail et l'école à distance changent d'échelle.",
        chemin_image: "",
        section: "internet"
    },
    {
        id: 5,
        titre: "ChatGPT",
        date: 2022,
        description: "Lancement de ChatGPT le 30 novembre 2022 par OpenAI.",
        chemin_image: "",
        section: "ia"
    },
    {
        id: 6,
        titre: "Google Bard, devenu Gemini",
        date: 2023,
        description: "Lancement de Google Bard, devenu Gemini, accélérant la compétition entre les géants de l'intelligence artificielle.",
        chemin_image: "",
        section: "ia"
    },
    {
        id: 7,
        titre: "AlphaFold 3",
        date: 2024,
        description: "Apparition d'AlphaFold 3. L'intelligence artificielle contribue à comprendre les interactions entre les molécules biologiques.",
        chemin_image: "",
        section: "ia"
    },
    {
        id: 8,
        titre: "La singularité technologique",
        date: 2030,
        description: "L'intelligence artificielle s'améliore plus rapidement que l'humain ne peut contribuer à son développement. La singularité technologique est atteinte.",
        chemin_image: "",
        section: "ia"
    },
    {
        id: 9,
        titre: "Une IA quantique",
        date: 2035,
        description: "Apparition d'un nouveau modèle d'intelligence artificielle basé sur l'informatique quantique.",
        chemin_image: "",
        section: "quantique"
    },
    {
        id: 10,
        titre: "Le quantique grand public",
        date: 2036,
        description: "Premier ordinateur quantique accessible au grand public, marquant le début de la démocratisation de l'informatique quantique.",
        chemin_image: "",
        section: "quantique"
    },
    {
        id: 11,
        titre: "De nouveaux métiers",
        date: 2038,
        description: "Création de nouveaux métiers liés à l'ère quantique et révolution des domaines de la cybersécurité et de la cryptographie.",
        chemin_image: "",
        section: "quantique"
    },
    {
        id: 12,
        titre: "Un réacteur à fusion rentable",
        date: 2041,
        description: "L'informatique quantique permet de concevoir un réacteur à fusion nucléaire rentable, produisant davantage d'énergie qu'il n'en consomme.",
        chemin_image: "",
        section: "quantique"
    },
    {
        id: 13,
        titre: "Une piste contre le cancer",
        date: 2043,
        description: "Accélération de la compréhension du fonctionnement des protéines, aboutissant à la découverte d'une protéine permettant le développement d'un remède contre le cancer.",
        chemin_image: "",
        section: "quantique"
    }
];

const museeImages = `${import.meta.env.BASE_URL}musee/`;

const eres = [
    {
        id: "internet",
        titre: "Ère de l’apogée d’Internet",
        periode: "2006 – 2022",
        lien: "Internet",
        image: "iphone-2007.webp",
        dimensions: [1440, 964],
        alt: "Steve Jobs sur scène devant la projection du mot iPhone",
        legende: "Présentation de l’iPhone au Macworld, 2007",
        auteur: "Blake Patterson",
        source: "Steve_Jobs_presents_iPhone.jpg",
        licence: "CC BY 2.0",
        lienLicence: "https://creativecommons.org/licenses/by/2.0/",
    },
    {
        id: "ia",
        titre: "Ère de l’intelligence artificielle",
        periode: "2022 – 2035",
        lien: "Intelligence artificielle",
        image: "laboratoire-ia.webp",
        dimensions: [1440, 960],
        alt: "Rangées de postes informatiques dans un laboratoire d’intelligence artificielle",
        legende: "Laboratoire de l’Universal AI University, 2023",
        auteur: "ManoBV16",
        source: "AI_Lab_1.jpg",
        licence: "CC0 1.0",
        lienLicence: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
    {
        id: "quantique",
        titre: "Ère du quantique",
        periode: "2035 – 2046",
        lien: "Quantique",
        image: "cryostat.webp",
        dimensions: [893, 1440],
        alt: "Étages métalliques et faisceaux de câbles d’un cryostat pour ordinateur quantique",
        legende: "Cryostat d’un prototype IBM présenté au CES, 2018",
        auteur: "Lars Plougmann",
        source: "IBM_Q_at_CES_(39660636671).jpg",
        licence: "CC BY-SA 2.0",
        lienLicence: "https://creativecommons.org/licenses/by-sa/2.0/",
    },
];

export default function Accueil() {
    return (
        <div className="accueil">
            <header className="accueil-entree" id="entree-musee">
                <div className="accueil-ouverture">
                    <div className="accueil-introduction">
                        <p className="accueil-periode">2006 – 2046</p>
                        <h1>Musée des<br />révolutions</h1>
                        <p className="accueil-chapeau">
                            Voyagez à travers les grandes révolutions
                            technologiques, de notre histoire aux futurs imaginés.
                        </p>
                        <a className="accueil-visite" href="#internet">Commencer la visite</a>
                    </div>

                    <figure className="accueil-photo accueil-photo-entree">
                        <img
                            src={`${museeImages}galerie.webp`}
                            alt="Galerie voûtée du Kimbell Art Museum éclairée par la lumière du jour"
                            width="1440"
                            height="964"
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
                                    chemin_image={revolution.chemin_image}
                                    fiction={revolution.date >= 2030}
                                />
                            ))}
                    </div>

                    {ere.id === "quantique" && (
                        <>
                            <details className="accueil-credits">
                                <summary>Crédits photographiques</summary>
                                <ul>
                                    <li>
                                        <span>Kimbell Art Museum, Fort Worth</span>
                                        <span>
                                            <a href="https://commons.wikimedia.org/wiki/File:Kimbell_Art_Museum_interior.jpg">Jmabel</a>
                                            {" · "}
                                            <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>
                                            {" · Image redimensionnée"}
                                        </span>
                                    </li>
                                    {eres.map(ere => (
                                        <li key={ere.id}>
                                            <span>{ere.legende}</span>
                                            <span>
                                                <a href={`https://commons.wikimedia.org/wiki/File:${ere.source}`}>{ere.auteur}</a>
                                                {" · "}
                                                <a href={ere.lienLicence}>{ere.licence}</a>
                                                {" · Image redimensionnée et recadrée à l’écran"}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </details>
                            <a className="accueil-retour" href="#entree-musee">Revenir à l’entrée du musée</a>
                        </>
                    )}
                </section>
            ))}
        </div>
    );
}
