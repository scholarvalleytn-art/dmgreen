# Pip • guide de maintenance

Pip propose des réponses rédigées en français et en anglais. La langue du site détermine celle de la réponse. Il ne génère ni prix ni bilan environnemental.

- Les services, formules, prix HT et prestations viennent de `public/config.js`. Une valeur de prix nulle demande un devis.
- Les 25 fiches dans `src/knowledge.js` contiennent chacune quatre paires de questions anglais/français, deux réponses français/anglais et éventuellement un lien vers une formule. Les numéros de service et de formule commencent à zéro et suivent le catalogue.
- Les questions connues fonctionnent sans réseau. Le guide local gère aussi les tarifs, le choix des formules et les rendez-vous. Pour une question non résolue, Pip lance MiniLM automatiquement si le réseau et l’appareil le permettent. Pas de chargement si le navigateur signale le mode économie de données, une connexion mobile, lente ou facturée au volume, le mode hors ligne ou 2 Go de mémoire ou moins. Annuler suspend les recherches avancées pour la discussion. Le classement par similarité est indicatif. Les cas ambigus restent à préciser.
- Le module charge Transformers.js 3.8.1 depuis jsDelivr et [MiniLM multilingue](https://huggingface.co/Xenova/paraphrase-multilingual-MiniLM-L12-v2) depuis Hugging Face. Les fournisseurs voient les requêtes de fichiers et les métadonnées réseau habituelles. Les questions sont traitées sur l’appareil. Le formulaire de contact transmet séparément les informations soumises à D&M Green.
- Prévoir environ 140 Mo pour le premier chargement (modèle q8, tokenizer et moteur WASM). Le navigateur peut libérer le cache. Un seul thread est utilisé. Le worker se ferme après 90 secondes sans recherche ou à la fermeture de Pip. Aucun jeton API ni serveur d’inférence. Les frais éventuels de connexion et d’hébergement restent à considérer.
- L’index public/pip-index.json, chargé à la demande sur le site et intégré au fichier autonome, contient quatre vecteurs quantifiés par fiche. La recherche compare une question aux vecteurs pré-calculés. Les seuils de similarité et de marge dans `src/retrieval.js` sont empiriques. Tester avec des questions inédites avant de les adapter.

## Mise à jour

Après avoir modifié une question, l’ordre ou le nombre des fiches, ou le modèle, régénérer l’index. La mise à jour d’un prix seul ne demande aucun calcul de vecteurs. Depuis la racine du dépôt avec Node 22+ et Edge installé, lancer :

```sh
npm ci
npm install --no-save --package-lock=false playwright-core
node scripts/build-index.mjs
npm test
npm run build
node offline.mjs
```

La génération télécharge le modèle dans un navigateur temporaire. Ne la lancer que si nécessaire. Conserver ensemble les sources, l’index, dist/client et OPEN-ME.html. Le fichier autonome fonctionne hors ligne pour le guide standard. Le modèle optionnel requiert Internet au premier usage et peut rester indisponible selon le navigateur. Sur un hébergement web, utiliser HTTPS et autoriser les workers blob, WebAssembly et le chargement des ressources du modèle si une politique de sécurité de contenu est appliquée.
