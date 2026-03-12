# API REST Node.js — Capteurs

API REST construite avec Express, SQLite et authentification JWT.

## Endpoints

| Méthode | Route | Auth | Description |
|---|---|---|---|
| POST | /login | ❌ | Obtenir un token JWT |
| GET | /capteurs | ❌ | Toutes les mesures |
| GET | /capteurs/:nom | ❌ | Mesures d'un capteur spécifique |
| GET | /alertes | ❌ | Seulement les alertes |
| POST | /capteurs | ✅ | Ajouter une mesure |

## Stack

- Node.js
- Express
- better-sqlite3
- jsonwebtoken

## Lancer le projet
```bash
npm install
node index.js
```

## Flow d'authentification
```
POST /login → reçois un token JWT
Headers: Authorization: Bearer <token>
→ accès aux routes protégées
```

## Exemple
```json
// POST /login
{ "username": "admin", "password": "admin123" }

// POST /capteurs (avec token)
{ "nom": "temp_cuisine", "valeur": 45.0 }
```