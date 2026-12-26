# Mise à jour
1. Sauvegardez votre dossier, puis copiez ces fichiers par-dessus. Supprimez ensuite public/hero.png et public/logo.png.
2. `npm test`, `npm run build`, puis `py preview.py`.
3. IA : lancez `ANTHROPIC_API_KEY=... ALLOWED_ORIGIN=https://votre-domaine node server.mjs`, relayez `/api/analyze` vers le port 8787, puis mettez `aiUrl: "/api/analyze"` dans public/config.js.
4. Envoi des demandes : créez un formulaire chez un service acceptant du JSON et collez son adresse dans `formUrl`. Testez la réception avant publication.
