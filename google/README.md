# D&M Green — rendez-vous et messages

1. Avec le compte professionnel indiqué dans public/config.js, créez une feuille Google privée. Ouvrez Extensions → Apps Script et copiez Code.gs. Enregistrez et lancez setup avec le compte propriétaire. Vérifiez les autorisations demandées. L'adresse du compte exécutant setup reçoit les notifications.
2. Déployez une application Web exécutée en votre nom, accessible à tous. Seule l’application doit être publique. Conservez la feuille et son script privés. Vérifiez dans une fenêtre privée que l'URL /exec renvoie uniquement les créneaux occupés.
3. Dans public/config.js, renseignez formUrl avec l'URL /exec. Lancez npm ci, npm test, npm run build puis node offline.mjs. Publiez dist/client sur votre hébergeur HTTPS.
4. Testez un message et deux réservations simultanées pour le même horaire. Vérifiez la feuille Requests et la boîte de réception. Seule une réservation doit aboutir. Effacez la valeur de la colonne E pour libérer un créneau après annulation. Le calendrier du site consulte cette feuille uniquement.
5. Surveillez la colonne F. En cas d’échec de l’envoi, lancez retryMail pour les lignes Retry. Une réponse positive indique un enregistrement dans la feuille. Les notifications sont destinées à l’équipe uniquement.

Le formulaire public comporte un champ piège simple. Avant une campagne publique, ajoutez une protection anti-abus côté serveur. Les robots pourraient épuiser les quotas ou bloquer des créneaux. Limitez l’accès à la feuille et définissez une durée de conservation.

Sans formUrl, le site propose un brouillon de courriel sans bloquer de créneau. Pip utilise un classement local et des réponses préparées en français et en anglais. Laissez aiUrl vide pour éviter les appels à un modèle payant.
