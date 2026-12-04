# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Énigme PorteCyber

En local, démarrez `npm run dev:api` et `npm run dev` dans deux terminaux, puis ouvrez la page `/porte-cyber`. La vérification utilise l’API Express et fonctionne sans connexion à MongoDB.

Configurez `PORTE_CYBER_KEY_1`, `PORTE_CYBER_KEY_2` et `PORTE_CYBER_KEY_3` dans le fichier local `.env` ignoré par Git, ou dans les variables du projet Vercel. Associez chaque valeur à la réponse du dossier correspondant. Ces variables sont réservées au serveur et ne doivent pas porter le préfixe `VITE_`.

- **Image d’archive** — placez le fichier original, avec sa clé dans les métadonnées, dans `public/porte-cyber/image-a-remplacer.jpg`. Si le nom ou le format change, adaptez la constante `imageEnigme` de `src/Pages/PorteCyber.jsx`. Configurez `PORTE_CYBER_KEY_1` avec la valeur intégrée à l’image.
- **Note invisible** — la valeur de `cleHtml` apparaît en clair dans l’attribut HTML `data-cle`. Elle doit correspondre à `PORTE_CYBER_KEY_2`.
- **Identifiant codé** — la valeur de `identifiant` apparaît dans l’attribut HTML `id`. Sa valeur décodée doit correspondre à `PORTE_CYBER_KEY_3`.
