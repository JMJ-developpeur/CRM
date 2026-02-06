---
name: plan-with-team
description: Crée un plan d'implémentation détaillé avec orchestration d'équipe multi-agents
model: opus
---

# Skill: Planifier avec équipe

Crée un plan d'implémentation structuré pour un projet complexity, orchestrant plusieurs agents :
- Builder agents pour l'implémentation
- Validator agents pour la vérification
- Code Simplifiers pour la qualité

## Workflow

1. **Découvrir** le codebase et les patterns existants (lecture seule, sans sous-agents)
2. **Analyser** les exigences de l'utilisateur
3. **Concevoir** la solution technique
4. **Identifier** les membres de l'équipe (builders, validators, simplifiers)
5. **Structurer** les tâches avec dépendances
6. **Générer** le plan en markdown

## Structure du Plan

Chaque plan contient :

- **Description générale** : context et objectifs
- **Membres de l'équipe** : builders assignés, validators, simplifiers
- **Tâches** : liste complète avec dépendances
- **Orchestration** : instructions pour le `Build` skill

## Format des Tâches

```markdown
## Tâche 1: [nom]

- **Description** : [description courte]
- **Assigné à** : [builder name]
- **Dépendances** : [tâches bloquantes]
- **Fichiers concernés** : [list]
- **Critères d'acceptation** : [list]
```

## Règles

- PLANIFICATION UNIQUEMENT — Ne pas exécuter, coder ou déployer
- Output : document de plan markdown
- Tâches : ordonnées avec clarté et dépendances explicites
- Équipe : minimum 1 builder, 1 validator
