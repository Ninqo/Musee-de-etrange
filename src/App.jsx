import { Link, NavLink, Outlet } from "react-router-dom";
import PinguRopeGuide from "./components/PinguRopeGuide.jsx";
import "./styles/App.css";

const pages = [
    { path: "/", label: "Accueil" },
    { path: "/tcg", label: "TCG" },
    { path: "/pitch", label: "Pitch" },
    { path: "/porte-cyber", label: "PorteCyber" },
];

export default function App() {
    return (
        <div className="site-layout">
          <PinguRopeGuide />
            <header className="site-header">
                <Link className="site-brand" to="/">
                    <span>Musée des révolutions</span>
                    <span>Nuit de l’Info 2026</span>
                </Link>

                <nav className="site-nav" aria-label="Navigation principale">
                    {pages.map(page => (
                        <NavLink key={page.path} to={page.path} end>
                            {page.label}
                        </NavLink>
                    ))}
                </nav>
            </header>

            <main className="site-content">
                <Outlet />
            </main>

            <footer className="site-footer">
                <details className="site-footer-legal">
                    <summary>Mentions légales</summary>
                    <div className="site-footer-legal-content">
                        <p>Ce projet a été réalisé par une équipe de cinq personnes dans le cadre de la Nuit de l’Info 2026.</p>
                        <div>
                            <p>
                                <strong>Hébergement par Vercel Inc.</strong><br />
                                440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.
                            </p>
                            <p>
                                <a href="https://vercel.com">Site web</a>
                                {" · "}
                                <a href="https://vercel.com/contact">Contact et support</a>
                                {" · "}
                                <a href="https://vercel.com/abuse">Signaler un abus</a>
                            </p>
                        </div>
                    </div>
                </details>

                <details className="site-footer-sources">
                    <summary>Sources et licences des images</summary>
                    <p>
                        Les photographies des expositions proviennent de Wikimedia Commons.
                        Leurs auteurs, sources et licences figurent en fin d’exposition.
                    </p>
                </details>
            </footer>
        </div>
    );
}
