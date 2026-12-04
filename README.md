# FloraDesk

Application web de gestion de pépinière. Elle permet de suivre l'inventaire des plantes, de repérer les stocks critiques et de consulter la météo de la ferme selon la ville choisie.

Projet réalisé en JavaScript Vanilla dans le cadre de la formation YouCode.

- Site en ligne : https://github.com/asmaarahbi/floradesk
- Tableau Jira : https://rahbiasma0.atlassian.net/jira/software/projects/FD/boards/38?filter=&groupBy=none&atlOrigin=eyJpIjoiNTE1ZTAwZmFjOTc4NDQ5YmEwMTRhYTI3NmU0NTQ5YzgiLCJwIjoiaiJ9

## Fonctionnalités

- Chargement des plantes depuis le fichier `data/plants.json`
- Tableau de bord : nombre de références, quantité totale en stock et valeur de l'inventaire en DH
- Ajout, modification et suppression d'une plante (avec confirmation avant suppression)
- Validation des champs du formulaire avec des Regex, en temps réel et à l'envoi
- Badge « Stock critique » quand la quantité est inférieure ou égale à 5
- Recherche par nom ou nom scientifique
- Filtre par catégorie
- Tri par nom, prix et quantité
- Messages adaptés quand l'inventaire est vide ou quand la recherche ne trouve rien
- Météo en temps réel par ville (température, vent, pluie) avec un conseil d'arrosage, un indicateur de chargement et un message d'erreur
- Sauvegarde de l'inventaire et de la dernière ville dans le localStorage

## Technologies

- HTML5
- Tailwind CSS (via CDN)
- JavaScript Vanilla (ES6, modules, async / await)
- API Open-Meteo (géocodage et prévisions, sans clé API)
- Git et GitHub

## Captures d'écran

Version desktop :

![Version desktop](/assets/screenshot/desktop.png)

Version mobile :

![Version mobile](/assets/screenshot/mobile.png)

## Structure du projet

floradesk/
index.html
css/
style.css
data/
plants.json
assets/
(logo, images et captures d'écran)
js/
main.js point d'entrée, relie les fichiers
state.js les données de l'application
api.js lecture de plants.json
render.js affichage des KPIs et des cartes
filters.js recherche, filtre et tri
validation.js validation des champs avec des Regex
weather.js météo avec l'API Open-Meteo
storage.js sauvegarde dans le localStorage

## Lancer le projet

1. Cloner le dépôt :

git clone https://github.com/asmaarahbi/floradesk.git

2. Ouvrir le dossier dans VS Code.
3. Lancer `index.html` avec l'extension **Live Server**

Le projet utilise des modules JavaScript et lit un fichier JSON : il ne fonctionne pas en ouvrant `index.html` directement dans le navigateur.

Pour repartir des plantes de `plants.json`, vider le localStorage : F12, onglet _Application_, _Local Storage_, clic droit puis _Clear_, puis rafraîchir la page.

## Workflow Git

Les commits suivent la convention `feat:`, `fix:`, `style:`, `refactor:` et `docs:`, avec le numéro du ticket Jira entre parenthèses. Exemple :

feat: ajoute la recherche, le filtre par catégorie et le tri (FD-3)

## Auteur

ASMAA RAHBI - Formation YouCode, 2026
