# Edura — Frontend

Interface utilisateur de la plateforme Edura. Construite avec **Vite + React + Tailwind CSS**.

---

## Stack
- **Vite** — build tool ultra rapide
- **React 18** — UI
- **React Router v6** — navigation
- **Tailwind CSS** — styles
- **Recharts** — graphiques
- **Axios** — appels API
- **Lucide React** — icônes

---

## Structure

```
src/
├── App.jsx                  # Routes principales
├── main.jsx                 # Point d'entrée
├── index.css                # Tailwind + styles globaux
├── config/
│   └── api.js               # URLs de toutes les APIs (groupes)
├── hooks/
│   ├── useWebSocket.js      # WebSocket avec streaming
│   └── useApi.js            # Appels REST
├── pages/
│   ├── LoginPage.jsx        # Connexion + choix rôle
│   ├── MeetingPage.jsx      # Salle de réunion (étudiant)
│   ├── DashboardPage.jsx    # Dashboard live (prof)
│   ├── PostMeetingPage.jsx  # Résumé post-meeting (étudiant)
│   └── ReportPage.jsx       # Rapport (prof)
└── components/
    ├── layout/
    │   └── Navbar.jsx
    ├── meeting/
    │   └── PollPopup.jsx
    └── chat/
        └── ChatSidebar.jsx
```

---

## Installation

### Sans Docker

```bash
npm install
cp .env.example .env
npm run dev
```

Ouvre **http://localhost:3000**

### Avec Docker (recommandé en équipe)

```bash
docker-compose up --build
```

Tous les services démarrent ensemble :
- Frontend → http://localhost:3000
- RAG Chat (C+G) → http://localhost:8000
- MongoDB → localhost:27017
- Ollama → localhost:11434

---

## Variables d'environnement

Copie `.env.example` en `.env` et renseigne les URLs :

```env
VITE_GROUP_B=http://localhost:8002     # Smart Notes + Emotions
VITE_GROUP_CG=http://localhost:8000    # RAG Chat (C+G)
VITE_GROUP_D=http://localhost:8003     # Polls + Dashboard
VITE_GROUP_E=http://localhost:8004     # Whiteboard OCR
VITE_GROUP_F=http://localhost:8005     # Reports + Summary
VITE_WS_CG=ws://localhost:8000
```

---

## Pages et routes

| Route | Page | Rôle |
|---|---|---|
| `/` | Login | Tous |
| `/meeting` | Salle de réunion | Étudiant |
| `/dashboard` | Dashboard live | Professeur |
| `/summary` | Résumé post-meeting | Étudiant |
| `/report` | Rapport complet | Professeur |

---

## Comment ajouter une nouvelle API

1. Ouvre `src/config/api.js`
2. Ajoute l'URL du nouveau groupe
3. Ajoute l'endpoint dans `ENDPOINTS`
4. Utilise `useApi()` ou `axios` dans le composant

---

## Pour les autres groupes

Pour intégrer votre service, ajoutez votre container dans `docker-compose.yml` et remplacez le placeholder :

```yaml
group-b:
  build:
    context: ../votre-dossier
    dockerfile: Dockerfile
  ports:
    - "8002:8002"
  networks:
    - edura-network
```
