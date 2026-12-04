import {createBrowserRouter, Route, createRoutesFromElements} from "react-router-dom";

import Accueil from "../Pages/Accueil.jsx";
import Tcg from "../Pages/Tcg.jsx";
import Pitch from "../Pages/Pitch.jsx";
import PorteCyber from "../Pages/PorteCyber.jsx";

import App from "../App";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route index element={<Accueil />} />
      <Route path="tcg" element={<Tcg />} />
      <Route path="pitch" element={<Pitch />} />
      <Route path="porte-cyber" element={<PorteCyber />} />
    </Route>
  )
);

export default router;