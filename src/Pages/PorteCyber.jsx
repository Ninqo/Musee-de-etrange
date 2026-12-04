import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/PorteCyber.css";

const imageEnigme = `${import.meta.env.BASE_URL}public/musee/cyber.jpg`;

const dossiers = [
    {
        titre: "L’image d’archive",
        trace: "Une image emporte parfois des informations invisibles à l’œil nu.",
        indice: "Téléchargez le fichier original et examinez ses métadonnées pour trouver la première clé.",
        fichier: imageEnigme,
    },
    {
        titre: "La note invisible",
        trace: "Cette note contient plus que ce que vous voyez à l’écran.",
        indice: "Faites un clic droit sur la note ci-dessus, puis choisissez « Inspecter ». La clé est dans un attribut HTML de la note.",
        cleHtml: "CTF{Musee-de-Horreur}",
    },
    {
        titre: "L’identifiant codé",
        trace: "Même une note d’archive a un identifiant.",
        indice: "Inspectez cette note, puis décodez la valeur de son attribut id depuis le Base64.",
        identifiant: "Q1RGe051aXQtRGUtSW5mb30=",
    },
];

export default function PorteCyber() {
    const navigate = useNavigate();
    const [cles, setCles] = useState(["", "", ""]);
    const [resultats, setResultats] = useState([null, null, null]);
    const [verification, setVerification] = useState(false);
    const [erreur, setErreur] = useState("");
    const nombreValides = resultats.filter((resultat) => resultat === true).length;
    const enigmeResolue = nombreValides === dossiers.length;

    function modifierCle(index, valeur) {
        setCles((precedentes) => precedentes.map((cle, position) => position === index ? valeur : cle));
        setResultats((precedents) => precedents.map((resultat, position) => position === index ? null : resultat));
        setErreur("");
    }

    async function verifier(event) {
        event.preventDefault();
        setErreur("");
        setVerification(true);

        try {
            const reponse = await fetch("/api/porte-cyber/verifier", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ keys: cles }),
            });

            if (!reponse.ok) {
                if (reponse.status === 429) {
                    setErreur("Trop de tentatives. Réessayez dans une minute.");
                } else if (reponse.status === 400) {
                    setErreur("La demande est invalide. Saisissez au moins une clé de 128 caractères maximum.");
                } else {
                    setErreur(`La vérification est indisponible pour le moment (HTTP ${reponse.status}). Réessayez plus tard.`);
                }
                return;
            }

            const { results } = await reponse.json();
            setResultats(results);
        } catch {
            setErreur("Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.");
        } finally {
            setVerification(false);
        }
    }

    return (
        <div className="porte-cyber">
            <header className="porte-cyber-entree">
                <p className="porte-cyber-sur-titre">Les archives du musée</p>
                <h1>PorteCyber</h1>
                <p>Trois dossiers ont été placés sous scellés. Examinez les traces laissées dans chacun d’eux et retrouvez les trois clés pour ouvrir la porte.</p>
            </header>

            <form className="porte-cyber-formulaire" onSubmit={verifier} autoComplete="off">
                <p className="porte-cyber-consigne">Vérifiez une clé à la fois ou les trois ensemble.</p>
                <div className="porte-cyber-dossiers">
                    {dossiers.map(({ titre, trace, indice, fichier, cleHtml, identifiant }, index) => (
                        <section className="porte-cyber-dossier" key={titre} aria-labelledby={`cyber-titre-${index}`}>
                            <h2 id={`cyber-titre-${index}`}>{titre}</h2>
                            <blockquote id={identifiant} data-cle={cleHtml}>{trace}</blockquote>
                            <p id={`cyber-indice-${index}`}>{indice}</p>
                            {fichier && (
                                <a className="porte-cyber-fichier" href={fichier} download>
                                    Télécharger l’image originale
                                </a>
                            )}
                            <label htmlFor={`cyber-cle-${index}`}>Clé {index + 1}</label>
                            <input
                                id={`cyber-cle-${index}`}
                                type="text"
                                value={cles[index]}
                                onChange={(event) => modifierCle(index, event.target.value)}
                                maxLength={128}
                                spellCheck={false}
                                disabled={verification}
                                aria-invalid={resultats[index] === false}
                                aria-describedby={`cyber-indice-${index} cyber-resultat-${index}`}
                            />
                            <p
                                id={`cyber-resultat-${index}`}
                                className="porte-cyber-resultat"
                                data-valide={resultats[index] ?? undefined}
                                role="status"
                            >
                                {resultats[index] === true && "Clé validée"}
                                {resultats[index] === false && "Clé incorrecte"}
                            </p>
                        </section>
                    ))}
                </div>

                <div className="porte-cyber-actions">
                    <button type="submit" disabled={verification || !cles.some((cle) => cle.trim())}>
                        {verification ? "Vérification en cours…" : "Vérifier les clés"}
                    </button>
                    <p role="status">
                        {enigmeResolue ? "Porte ouverte. Énigme résolue !" : `${nombreValides} clé${nombreValides === 1 ? "" : "s"} sur 3`}
                    </p>
                    {enigmeResolue ? (
                        <button type="button" onClick={() => navigate("/MuseeHorreur")}>
                            Entrer dans le Musée de l’horreur
                        </button>
                    ) : null}
                </div>
                {erreur && <p className="porte-cyber-erreur" role="alert">{erreur}</p>}
            </form>
        </div>
    );
}
