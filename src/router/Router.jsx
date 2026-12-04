import {createBrowserRouter, Route, createRoutesFromElements} from "react-router-dom";

import Accueil from "../Pages/Accueil.jsx";


import App from "../App";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route index element={<Accueil />} />
    </Route>
  )
);

export default router;