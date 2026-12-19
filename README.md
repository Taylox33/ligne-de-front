# Ligne de Front

Jeu de stratégie et de survie pour téléphone (HTML5 / Three.js), installable comme une application.

**Jouer :** https://taylox33.github.io/ligne-de-front/

Sur téléphone, ouvre le lien puis :
- Android (Chrome) : menu ⋮ > « Installer l'application » ;
- iPhone (Safari) : bouton Partager > « Sur l'écran d'accueil ».

Le multijoueur (comptes, serveurs, guildes, attaques, visites de bases) passe par Firebase.
Les règles de sécurité de la base sont dans `firestore.rules`.

## Applications mobiles

Les applications sont fabriquées automatiquement par GitHub (onglet **Actions**, « Applications mobiles ») à chaque mise à jour du jeu :

- **Android** : télécharger `ligne-de-front-android`, ouvrir le fichier `ligne-de-front.apk` sur le téléphone et autoriser l'installation.
- **iPhone** : télécharger `ligne-de-front-iphone`, puis installer `ligne-de-front.ipa` depuis un ordinateur avec Sideloadly ou AltStore et un identifiant Apple (à réactualiser tous les 7 jours).
