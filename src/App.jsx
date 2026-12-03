import {Outlet} from "react-router-dom";

export default function App(){
    return (
        <div>
          <header>
            <p>Il doit y avoir un logo ici</p>
          </header>
          <main>
            <Outlet />
          </main>
          <footer>
            <p>Il doit y avoir un footer ici</p>
          </footer>
        </div>
    )
}