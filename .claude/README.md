# .claude — System d'agents et Skills

Structure centralisée pour les agents Claude et les Skills réutilisables du projet.

## 📁 Structure

```
.claude/
├── agents/                     # Agents Claude réutilisables
│   ├── code-simplifier-backend.md
│   ├── code-simplifier-frontend.md
│   └── team/                   # Agents d'équipe
│       ├── builder.md          # Implémentation
│       └── validator.md        # Validation
│
└── skills/                     # Skills réutilisables
    ├── init-project/           # Initialiser un nouveau projet
    ├── setup-deployment/       # Pipeline de déploiement
    ├── plan-with-team/         # Planifier avec orchestration
    ├── build/                  # Exécuter un plan
    └── documente/              # Générer la documentation
```

## 🤖 Agents

### Team Agents

**Builder** (`agents/team/builder.md`)
- Exécute UNE tâche à la fois
- Écrit du code, crée des fichiers
- Autonome et focalisé

**Validator** (`agents/team/validator.md`)
- Vérifie la complétude des tâches
- Lecture seule - ne modifie jamais
- Valide contre les critères d'acceptation

### Code Simplifiers

**Backend** (`agents/code-simplifier-backend.md`)
- Refactorize du code Python/FastAPI
- Améliore la clarté et la consistency
- Suit les standards du projet

**Frontend** (`agents/code-simplifier-frontend.md`)
- Refactorize du code TypeScript/React
- Supprime la complexité inutile
- Évite les ternaires imbriquées

## 🔧 Skills

### 1. Init Project
Initialise un nouveau projet full-stack :
- Frontend: React + Vite + TypeScript
- Backend: FastAPI + SQLAlchemy
- Auth + DevOps complets

### 2. Setup Deployment
Configure la pipeline de déploiement :
- Docker + docker-compose
- GitHub Actions CI/CD
- Caddy reverse proxy
- Détection automatique de la stack

### 3. Plan with Team
Crée un plan d'implémentation avec orchestration :
- Analyse du codebase
- Design technique
- Composition d'équipe
- Structure avec dépendances

### 4. Build
Exécute un plan orchestrant les agents :
- Délègue aux builders
- Valide avec validators
- Gère les dépendances
- Suit la progression

### 5. Documente
Génère la documentation complète :
- Architecture (C4, ADRs)
- Guides opérationnels
- API Reference
- Troubleshooting

## 🚀 Utilisation

### Initialiser un projet
```
Utilise: /init-project
Fournis: PROJECT_NAME, description, options
```

### Implémenter une feature complexe
```bash
# Étape 1: Planifier
/plan-with-team "Description de la feature"

# Étape 2: Exécuter
/build <chemin-vers-le-plan>
```

### Déployer
```
/setup-deployment --analyze   # Voir la configuration
/setup-deployment             # Générer les fichiers
```

### Documenter
```
/documente "Générer la doc complète"
```

## 📋 Conventions

- **Agents** : référencés par le chemin relatif `.claude/agents/...`
- **Skills** : invoqués avec `/skill-name`
- **Plans** : générés en markdown avec structure standardisée
- **Tâches** : avec description, fichiers, critères d'acceptation, dépendances

## 🔗 Intégration

Ces agents et skills sont conçus pour fonctionner ensemble :

1. **Init Project** crée la base
2. **Plan with Team** définit le travail
3. **Build** exécute via les agents
4. **Code Simplifiers** améliorent la qualité
5. **Setup Deployment** configure le déploiement
6. **Documente** génère la documentation finale

## 📚 Ressources

Pour plus d'informations et les templates complets :
- Repo source : https://github.com/yannzurkinden/masterclass-cc-lausanne
- Voir les fichiers SKILL.md dans chaque dossier
- Consulter les agents pour les standards du projet
