import {useNavigate} from "react-router-dom";

export default function Accueil(){
    const navigate = useNavigate();
    return (
        <div>
            <h1>Page d'Accueil</h1>
            <section>
                <button
                onClick={() => navigate("/tcg")}
            >
                Portail TCG
            </button>
            <button
                onClick={() => navigate("/porte-cyber")}
            >
                PorteCyber
            </button>
            <button
                onClick={() => navigate("/pitch")}
            >
                Pitch
            </button>
            </section>
        
        </div>
    )
};

