---
name: documente
description: Génère la documentation complète du projet (ADRs, C4, API, troubleshooting)
model: opus
---

# Skill: Documentation de Projet

Génère une documentation claire, structurée et copiable pour :
- Architecture (C4 diagrams, ADRs - Architectural Decision Records)
- Guides opérationnels (Getting Started, Development, Deployment)
- API Reference (avec exemples curl copiables)
- Troubleshooting

## Principes

- **ADRs** : documenter le POURQUOI, pas juste le QUOI
- **C4** : 3 niveaux (context → containers → components)
- **README locaux** : max 1 écran, conventions du dossier
- **Exemples API** : copiables avec `$API_URL` et `$TOKEN`
- **Troubleshooting** : cause + solution copiable

## Structure cible

```
docs/
├── TROUBLESHOOTING.md
├── architecture/
│   ├── OVERVIEW.md
│   ├── decisions/          # ADRs
│   └── diagrams/           # C4 diagrams
├── guides/
│   ├── GETTING_STARTED.md
│   ├── DEVELOPMENT.md
│   └── DEPLOYMENT.md
└── api/
    ├── openapi.json        # Auto-généré
    └── EXAMPLES.md         # Curl copiables

src/
├── api/README.md           # Doc locale
├── services/README.md
└── models/README.md
```

## Workflow

1. Analyser le codebase
2. Identifier l'architecture et les patterns
3. Générer les ADRs pour les décisions clés
4. Créer les diagrammes C4
5. Documenter l'API avec exemples
6. Compiler le troubleshooting depuis les issues
7. Générer READMEs locaux par dossier

## Résultat

Documentation complète, maintenable et utile pour :
- Nouveaux développeurs
- Maintenance long terme
- Décisions architecturales futures
