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
                <div className="site-footer-project">
                    <p className="site-footer-title">Musée des révolutions</p>
                    <p>Un projet de la Nuit de l’Info 2026</p>
                </div>

                <div className="site-footer-info">
                    <details>
                        <summary>Mentions légales</summary>
                        <p>Éditeur du site, contact et hébergeur à renseigner.</p>
                    </details>

                    <details>
                        <summary>Crédits photographiques</summary>
                        <p>
                            Les légendes de <Link to="/">l’exposition</Link> indiquent
                            l’auteur, la source et la licence de chaque photographie.
                        </p>
                    </details>
                </div>
            </footer>
        </div>
    );
}
