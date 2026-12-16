# SmartStage

Application full stack de consultation et de gestion des offres de stage.

- **Auteur :** Hiba jaber
- **Filière :** Bachelor IIADS, EST Béni Mellal
- **Module :**  Architecture Web pour IA 

## Description

SmartStage permet de consulter, rechercher, filtrer par ville, ajouter, modifier et supprimer des offres de stage. Le frontend React communique avec une API REST NestJS qui lit et écrit dans une base MySQL via Prisma.

## Architecture

```
React → Controller NestJS → Service NestJS → Prisma → MySQL
                                                       ↓
React ←──────────────── Réponse JSON ←─────────────────┘
```

![Architecture](docs/architecturee.png)


## Technologies

| Partie | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS v4 |
| Backend | NestJS 11, Prisma 6 |
| Base de données | MySQL (XAMPP) |
| Outils | Node.js 22 LTS, pnpm 10 |

## Prérequis

- Node.js 22 LTS
- pnpm 10 (`corepack enable` puis `corepack prepare pnpm@10 --activate`)
- XAMPP (Apache et MySQL)
- Git

## Installation et lancement

### 1. Cloner le dépôt

```bash
git clone https://github.com/hibat24/Smart-stage.git
cd smartstage
```

### 2. Créer la base de données vide

1. Démarrer **Apache** et **MySQL** dans XAMPP.
2. Ouvrir `http://localhost/phpmyadmin`.
3. Créer une base vide nommée `smartstage` (interclassement `utf8mb4_general_ci`).

Aucune table n'est créée manuellement : Prisma s'en charge.

### 3. Configurer et lancer le backend

```bash
cd backend
pnpm install
cp .env.example .env
```

Sous Windows PowerShell, utilisez `copy .env.example .env`.

Vérifier `DATABASE_URL` dans `.env` (adapter le mot de passe si nécessaire) :

```
DATABASE_URL="mysql://root:@localhost:3306/smartstage"
```

Créer les tables à partir du modèle Prisma et générer le client :

```bash
pnpm prisma migrate dev --name init
pnpm prisma generate
```

Lancer le serveur :

```bash
pnpm start:dev
```

L'API est disponible sur `http://localhost:3000`.

### 4. Insérer les données initiales

Au choix :

- **phpMyAdmin :** ouvrir `smartstage` → table `stages` → onglet **Insérer**, puis saisir les offres (laisser `id` vide, il est auto-incrémenté).
- **Script SQL :** onglet **Importer** de phpMyAdmin avec le fichier `backend/prisma/seed.sql`.

Le jeu initial contient [5 ou 6] offres, dont au moins une à Rabat.

### 5. Lancer le frontend

Dans un second terminal :

```bash
cd frontend
pnpm install
pnpm dev
```

L'application est disponible sur `http://localhost:5173`.

## Modèle de données

Table `stages` (modèle Prisma `Stage`) :

| Colonne | Type | Contrainte |
|---|---|---|
| id | Int | clé primaire, auto-incrément |
| titre | VARCHAR(150) | obligatoire |
| entreprise | VARCHAR(100) | obligatoire |
| ville | VARCHAR(100) | obligatoire |
| domaine | VARCHAR(100) | obligatoire |
| duree | VARCHAR(50) | obligatoire |
| description | TEXT | obligatoire |

## Routes de l'API

| Méthode | Route | Fonctionnalité |
|---|---|---|
| GET | `/stages` | Liste des offres |
| GET | `/stages/:id` | Détails d'une offre |
| GET | `/stages/ville/:ville` | Filtrage par ville |
| POST | `/stages` | Ajout d'une offre |
| PATCH | `/stages/:id` | Modification d'une offre |
| DELETE | `/stages/:id` | Suppression d'une offre |

Codes d'erreur : `404` si l'offre n'existe pas, `400` si l'identifiant n'est pas un nombre valide.

Exemple de corps pour `POST /stages` :

```json
{
  "titre": "Stage Cybersécurité",
  "entreprise": "Inwi",
  "ville": "Casablanca",
  "domaine": "Cybersécurité",
  "duree": "3 mois",
  "description": "Participation à des audits de sécurité."
}
```

## Fonctionnalités

- Liste des offres avec chargement et gestion des erreurs
- Recherche par titre et filtre par ville
- Compteur de résultats et message si aucune offre ne correspond
- Bouton de réinitialisation des filtres
- Détails d'une offre
- Ajout, modification et suppression (avec confirmation)
- Interface responsive (mobile, tablette, ordinateur)


## Structure du projet

```
SmartStage/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   ├── src/
│   │   ├── prisma/      (PrismaModule, PrismaService)
│   │   ├── stages/      (StagesModule, StagesService, StagesController)
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── .env.example
├── frontend/
│   └── src/
│       ├── components/  (Header, StageCard, StageForm)
│       ├── data/        (stages.js, données simulées initiales)
│       ├── services/    (stageService.js, appels HTTP)
│       └── App.jsx
|__ .gitignore
├── docs/                (captures et architecture)
└── README.md
```
## Captures d'écran

| Liste des offres | Détails d'une offre |
|---|---|
| ![Page principale](docs/screenshots/pageprincipale.png) | ![Détails](docs/screenshots/Detailstages.png) |

| Formulaire d'ajout | Table `stages` dans phpMyAdmin |
|---|---|
| ![Formulaire](docs/screenshots/formulairedajout.png) | ![phpMyAdmin](docs/screenshots/basedonnees.png) |

| Test Post| Test Patch|
|---|---|---|---|
| ![Post](docs/screenshots/post.png) | ![Patch](docs/screenshots/patch.png)|

|Test Delete| Test Get|
|---|---|
| ![Delete](docs/screenshots/Delete.png)|![Get](docs/screenshots/Get.png)|

|Responsive|
|---|
|![responsive](docs/screenshots/responsive.png)|


## Dépannage

- **`Failed to fetch` dans React :** vérifier que le backend tourne et que CORS autorise `http://localhost:5173` dans `backend/src/main.ts`.
- **Erreur `P1001` de Prisma :** MySQL n'est pas démarré dans XAMPP, ou `DATABASE_URL` est incorrecte.
- **`EPERM` sous Windows lors de `prisma generate` :** arrêter le backend (`Ctrl+C`) puis relancer la commande.