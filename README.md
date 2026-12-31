# SmartStage

Application full stack de gestion des offres de stage et des candidatures.

- **Auteur :** Hiba Jaber
- **Filière :** Bachelor 2IADS, EST Béni Mellal
- **Module :** Architecture Web pour l'IA

## Description

SmartStage propose deux espaces. L'administrateur publie et gère les offres et consulte les candidatures classées par score. L'étudiant gère ses compétences, consulte les offres et postule. Le frontend React communique avec une API REST NestJS qui lit et écrit dans une base MySQL via Prisma.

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
| Frontend | React, Vite, React Router, Tailwind CSS v4 |
| Backend | NestJS 11, Prisma 6, JWT, bcryptjs, class-validator |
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
cd Smart-stage
```

### 2. Créer la base de données vide

1. Démarrer **Apache** et **MySQL** dans XAMPP.
2. Ouvrir `http://localhost/phpmyadmin`.
3. Créer une base vide nommée `smartstage` (interclassement `utf8mb4_general_ci`).

Les tables sont créées par Prisma.

### 3. Configurer et lancer le backend

```bash
cd backend
pnpm install
cp .env.example .env
```

Sous Windows PowerShell, utiliser `copy .env.example .env`.

Vérifier les variables dans `backend/.env` :

```
DATABASE_URL="mysql://root:@localhost:3306/smartstage"
JWT_SECRET="une_longue_valeur_secrete"
```

Appliquer les migrations, générer le client Prisma et lancer le serveur :

```bash
pnpm prisma migrate dev
pnpm prisma generate
pnpm start:dev
```

L'API est disponible sur `http://localhost:3000`.

### 4. Lancer le frontend

Dans un second terminal, à la racine du projet :

```bash
cd frontend
pnpm install
pnpm dev
```

L'application est disponible sur `http://localhost:5173`.

### 5. Créer un administrateur

L'inscription crée toujours un compte étudiant. Pour obtenir un administrateur :

1. S'inscrire dans l'application.
2. Exécuter dans phpMyAdmin, avec l'email utilisé :

```sql
UPDATE users SET role='ADMIN' WHERE email='admin@example.com';
```

3. Se connecter (se déconnecter d'abord si nécessaire).

Les offres peuvent ensuite être ajoutées depuis l'espace administrateur.

## Modèle de données

| Table | Colonnes principales |
|---|---|
| `users` | id, nom, email (unique), password (haché), role, skills |
| `stages` | id, titre, entreprise, ville, domaine, duree, description, competences |
| `candidatures` | id, message, createdAt, userId, stageId |

Une candidature relie un étudiant à une offre. Un étudiant ne peut postuler qu'une fois à la même offre. La suppression d'une offre supprime ses candidatures.

## Routes de l'API

| Méthode | Route | Accès | Fonctionnalité |
|---|---|---|---|
| POST | `/auth/register` | Public | Inscription étudiant |
| POST | `/auth/login` | Public | Connexion |
| GET | `/auth/me` | Connecté | Voir son profil |
| PATCH | `/auth/me` | Connecté | Modifier ses compétences |
| GET | `/stages` | Connecté | Liste des offres |
| GET | `/stages/:id` | Connecté | Détails d'une offre |
| GET | `/stages/ville/:ville` | Connecté | Offres d'une ville |
| POST | `/stages` | Admin | Ajouter une offre |
| PATCH | `/stages/:id` | Admin | Modifier une offre |
| DELETE | `/stages/:id` | Admin | Supprimer une offre |
| POST | `/candidatures` | Étudiant | Postuler |
| GET | `/candidatures` | Admin | Candidatures classées par score (`?stageId=` pour filtrer) |

Les routes protégées demandent l'en-tête `Authorization: Bearer <token>`. Le token expire après 1 heure.

Principaux codes d'erreur : `400` données invalides, `401` token absent ou invalide, `403` rôle non autorisé, `404` ressource introuvable, `409` email déjà utilisé ou candidature en double.

Exemple de corps pour `POST /stages` :

```json
{
  "titre": "Stage Cybersécurité",
  "entreprise": "Inwi",
  "ville": "Casablanca",
  "domaine": "Cybersécurité",
  "duree": "3 mois",
  "description": "Participation à des audits de sécurité.",
  "competences": "Linux, Réseaux"
}
```

## Matching

Les compétences sont saisies sous forme de liste séparée par des virgules. La comparaison ignore les majuscules et les doublons.

```
Score = compétences communes / compétences demandées × 100
```

Si l'offre ne demande aucune compétence, le score est 0.

## Fonctionnalités

- Inscription, connexion et déconnexion
- Routes protégées selon le rôle
- Profil étudiant avec compétences modifiables
- Recherche par titre et filtre par ville
- Détails d'une offre et envoi d'une candidature
- Ajout, modification et suppression des offres (avec confirmation)
- Candidatures filtrées par offre et classées par score
- Messages de confirmation et d'erreur
- Interface responsive

## Structure du projet

```
Smart-stage/
├── backend/
│   ├── prisma/          (schema.prisma, migrations)
│   ├── src/
│   │   ├── auth/
│   │   ├── candidatures/
│   │   ├── matching/
│   │   ├── prisma/
│   │   ├── stages/
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── .env.example
├── frontend/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       └── App.jsx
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

| Test POST | Test PATCH |
|---|---|
| ![Post](docs/screenshots/post.png) | ![Patch](docs/screenshots/patch.png) |

| Test DELETE | Test GET |
|---|---|
| ![Delete](docs/screenshots/Delete.png) | ![Get](docs/screenshots/Get.png) |

| Responsive |
|---|
| ![Responsive](docs/screenshots/responsive.png) |

## Dépannage

- **`Failed to fetch` dans React :** vérifier que le backend tourne et que CORS autorise `http://localhost:5173` dans `backend/src/main.ts`.
- **Erreur `P1001` de Prisma :** MySQL n'est pas démarré dans XAMPP, ou `DATABASE_URL` est incorrecte.
- **`EPERM` sous Windows lors de `prisma generate` :** arrêter le backend (`Ctrl+C`) puis relancer la commande.