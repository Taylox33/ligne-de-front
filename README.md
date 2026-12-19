# Ligne de Front

Jeu de stratégie et de survie pour téléphone (HTML5 / Three.js), installable comme une application.

**Jouer :** https://taylox33.github.io/ligne-de-front/

Sur téléphone, ouvre le lien puis :
- Android (Chrome) : menu ⋮ > « Installer l'application » ;
- iPhone (Safari) : bouton Partager > « Sur l'écran d'accueil ».

Le multijoueur (comptes, serveurs, guildes, attaques, visites de bases) passe par Firebase.
Les règles de sécurité de la base sont dans `firestore.rules`.

## Applications mobiles

Les applications sont fabriquées automatiquement par GitHub à chaque mise à jour du jeu, puis mises en téléchargement :

- **Android** : https://github.com/Taylox33/ligne-de-front/releases/latest/download/ligne-de-front.apk  
  Ouvrir le fichier sur le téléphone et autoriser l'installation.
- **iPhone** : https://github.com/Taylox33/ligne-de-front/releases/latest/download/ligne-de-front.ipa  
  1. Sur un ordinateur, installer Sideloadly (sideloadly.io). Sous Windows, installer aussi iTunes et iCloud téléchargés sur le site d'Apple (pas ceux du Microsoft Store).
  2. Brancher l'iPhone, le déverrouiller et toucher « Se fier à cet ordinateur ».
  3. Glisser `ligne-de-front.ipa` dans Sideloadly, entrer son identifiant Apple, cliquer sur **Start**.
  4. Sur l'iPhone : Réglages → Confidentialité et sécurité → Mode développeur → activer (redémarrage), puis Réglages → Général → VPN et gestion de l'appareil → faire confiance à son identifiant.
  5. Tous les 7 jours : rebrancher l'iPhone et refaire l'étape 3 (la partie n'est pas effacée).
