---
name: setup-deployment
description: Configure la pipeline de déploiement complète (Docker, GitHub Actions, Caddy)
model: opus
---

# Setup Deployment Skill

Configure la pipeline de déploiement automatisée avec :
- Dockerfile pour backend (Python) et frontend (Node)
- docker-compose pour dev/staging/prod
- GitHub Actions pour CI/CD
- Caddy pour reverse proxy
- Configurations d'environnement par étape
- Healthchecks et monitoring

## Étapes

1. **Détection de la Stack** : analyse du projet
2. **Mode Analyse** (--analyze) : rapport sans générer de fichiers
3. **Détection des Services** : Redis, S3, SMTP, Twilio
4. **Génération des Fichiers** : Dockerfiles, workflows, configuration
5. **Validation** : vérification de la configuration
6. **Recap Final** : résumé de ce qui a été créé

## Fichiers générés

```
.github/workflows/
├── deploy-dev.yml
└── deploy-prod.yml

backend/
├── Dockerfile
└── .dockerignore

frontend/
├── Dockerfile
├── nginx.conf
└── docker-entrypoint.sh

docker-compose*.yml (dev, staging, prod)

deployment/
├── Caddyfile.dev
├── Caddyfile.prod
└── deploy.sh
```

## Variables clés

- Détection Python (3.9-3.13) et Node (18-20)
- Support des package managers : pip/uv, npm/pnpm/yarn
- Intégrations : Postgres, Redis, S3, SMTP, Twilio
