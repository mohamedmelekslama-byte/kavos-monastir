# Kavos — Micro-Torréfaction & Café (Monastir 5000)

Site web multi-pages éditorial et minimaliste conçu pour **Kavos**, espace café et micro-torréfaction situé à **Monastir, Tunisie**.

## Aperçu du Projet

Le site repose sur une architecture statique sans framework (HTML5, CSS3, JavaScript Vanilla) articulée autour de 6 pages interconnectées, d'une barre latérale fixe (*sidecar*) et d'un système de commande **Click & Collect** synchronisé entre toutes les pages via `localStorage`.

### Structure des Pages

* **`index.html`** — Page d'accueil avec héros pleine largeur et index éditorial vers les différents univers de la maison.
* **`barista.html`** — **Barista Virtuel** : guide interactif par profil aromatique (*Doux*, *Intense*, *Frais*, *Végétal*) relié directement à la carte et aux lots de grains.
* **`carte.html`** — **La Carte Artisanale** : catalogue filtrable de 12 créations (cafés signatures, boissons froides, matcha & thés, pâtisseries maison) avec tableau des allergènes et alternatives végétales.
* **`espace.html`** — **La Salle & Télétravail** : présentation des équipements (Wi-Fi haut débit, prises à chaque table, lumière et acoustique) et politique écrans.
* **`grains.html`** — **Micro-Torréfaction** : séries limitées en sachets de 250g (*Éthiopie Guji Hambela*, *Colombie Huila Pink Bourbon*, *Kenya Nyeri AA*, *Guatemala Huehuetenango*) avec FAQ.
* **`adresse.html`** — **Adresse & Horaires** : localisation à Monastir (`Unnamed Road Monastir, 5000`), horaires hebdomadaires, contact téléphonique (`22 399 000`) et lien Google Maps.

## Fonctionnalités Clés

* **Click & Collect persistant :** Modale partagée permettant de choisir sa boisson ou son lot de grains, le type de lait, un accompagnement sucré, l'heure de retrait et la réduction tasse réutilisable (`-0,500 DT`), avec conservation de la sélection via `localStorage`.
* **Statut d'ouverture en temps réel :** Détection automatique de l'heure locale pour afficher si le comptoir est ouvert (`Lun–Sam, 10h00 – 22h00`) ou fermé (`Dimanche`).
* **Liaisons croisées :** Navigation directe entre les recommandations du Barista Virtuel (`barista.html`), les fiches produits (`carte.html?item=...`) et l'origine des grains torréfiés (`grains.html#lot-...`).
* **Ambiance sonore intégrée :** Générateur audio Web Audio API (bruit brun feutré) activable depuis la barre latérale droite.

## Arborescence des Fichiers

```text
├── index.html      # Accueil & sommaire éditorial
├── barista.html    # Guide d'extraction interactif
├── carte.html      # Carte filtrable & tableau des allergènes
├── espace.html     # Présentation de la salle & télétravail
├── grains.html     # Lots de café en grains 250g & FAQ
├── adresse.html    # Coordonnées, horaires & accès Monastir 5000
├── style.css       # Système typographique, grille et composants UI
├── script.js       # Données du menu, filtres, modale Click & Collect & audio
└── README.md       # Documentation du projet
