---
name: init-project
description: Initialise un nouveau projet full-stack avec frontend React + backend FastAPI
model: opus
---

# Skill: /init-project

Initialise un nouveau projet full-stack moderne avec :
- Frontend : React + Vite + TypeScript + TailwindCSS + shadcn/ui
- Backend : FastAPI + SQLAlchemy + PostgreSQL
- Auth : Session cookies + optionnel TOTP 2FA
- DevOps : Docker, docker-compose, Alembic migrations

## Variables

- `PROJECT_NAME` : Nom du projet (snake_case)
- `PROJECT_DESC` : Description courte
- `WITH_TOTP` : Inclure l'authentification TOTP 2FA (true/false)
- `WITH_S3` : Inclure le support S3 storage (true/false)
- `PYTHON_VERSION` : Version Python (ex: 3.13)
- `NODE_VERSION` : Version Node (ex: 20)

## Étapes

1. **Scaffold Frontend** avec create-vite + configuration
2. **Scaffold Backend** avec pyproject.toml + structure FastAPI
3. **Initialiser Auth** avec endpoints login/register
4. **Configurer DevOps** avec Docker et docker-compose
5. **Générer Migrations** avec Alembic
6. **Ajouter Documentation** avec README et CLAUDE.md

## Résultat

Un projet complet, fonctionnel et prêt au développement, avec :
- ✅ Tous les fichiers de configuration
- ✅ Structure de projet standardisée
- ✅ Authentification complète
- ✅ Variables d'environnement pré-configurées
- ✅ Commandes de développement dans Makefile
