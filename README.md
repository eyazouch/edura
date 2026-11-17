# Edura

Interface web d'une plateforme de cours en ligne augmentée par l'IA, développée dans le cadre d'un projet collectif réunissant plusieurs groupes. Chaque groupe fournit un service (prise de notes, analyse des émotions, assistant conversationnel, sondages, reconnaissance de tableau, rapports) ; ce dépôt contient le frontend qui les réunit.

## Fonctionnalités

| Page | Route | Utilisateur | Contenu |
|---|---|---|---|
| Connexion | `/` | Tous | Authentification et choix du rôle |
| Salle de réunion | `/meeting` | Étudiant | Transcription en direct, assistant conversationnel, sondages |
| Tableau de bord | `/dashboard` | Enseignant | Suivi en direct de la séance et des émotions de la classe |
| Résumé | `/summary` | Étudiant | Synthèse de la séance |
| Rapport | `/report` | Enseignant | Rapport complet et statistiques |

L'assistant conversationnel s'appuie sur une architecture RAG (ChromaDB et un modèle local servi par Ollama) et communique avec l'interface par WebSocket.

## Stack technique

React 18, Vite, React Router, Tailwind CSS, Recharts, Axios, WebSocket. Conteneurisation avec Docker Compose.

## Démarrage

```bash
cd edura-frontend
npm install
cp .env.example .env
npm run dev
```

L'interface est disponible sur http://localhost:3000. Avec `VITE_DEMO_MODE=true`, elle fonctionne sans service d'authentification.

Pour lancer l'interface avec les services (assistant, MongoDB, ChromaDB, Ollama) :

```bash
cd edura-frontend
docker compose up --build
```

## Configuration

Les adresses des services sont définies dans `edura-frontend/.env` :

| Variable | Service |
|---|---|
| `VITE_AUTH` | Authentification |
| `VITE_GROUP_B`, `VITE_WS_B` | Notes en direct, transcription et émotions |
| `VITE_GROUP_CG`, `VITE_WS_CG` | Assistant conversationnel (RAG) |
| `VITE_GROUP_D` | Sondages et tableau de bord |
| `VITE_GROUP_E` | Reconnaissance du tableau (OCR) |
| `VITE_GROUP_F` | Rapports et résumés |

Les points d'accès sont centralisés dans `edura-frontend/src/config/api.js`. Pour intégrer un nouveau service, y ajouter son adresse et ses routes, puis déclarer son conteneur dans `docker-compose.yml`.

## Structure

```
edura-frontend/src/
  config/       Adresses des services et points d'accès
  context/      Authentification
  hooks/        Appels REST et connexion WebSocket
  pages/        Connexion, réunion, tableau de bord, résumé, rapport
  components/   Barre de navigation, routes protégées, sondages, assistant
```
