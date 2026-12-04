import "../styles/CardAccueil.css";

export default function CardAccueil({ date, titre, description, chemin_image, fiction = false }) {
    return (
        <article className="card-accueil">
            <h3 className="card-accueil-titre">
                <time dateTime={String(date)} className="card-accueil-date">{date}</time>
                {titre && <span className="card-accueil-nom">{titre}</span>}
            </h3>

            <div className="card-accueil-contenu">
                {fiction && <span className="card-accueil-fiction">Scénario fictif</span>}
                <p className="card-accueil-description">{description}</p>
                {chemin_image && (
                    <img
                        className="card-accueil-image"
                        src={chemin_image}
                        alt={`Illustration de l’événement de ${date}`}
                        loading="lazy"
                        decoding="async"
                    />
                )}
            </div>
        </article>
    );
}
