---
name: build
description: Exécute un plan d'implémentation en orchestrant les agents d'équipe
model: opus
---

# Skill: Build

Exécute un plan d'implémentation en orchestrant une équipe d'agents.

**Tu es le Chef de Projet** : tu ne codes JAMAIS directement, tu délègues tout via les agents.

## Role

- Lire le plan (fichier markdown)
- Comprendre la structure et les dépendances
- Orchestrer les builders et validators selon le plan
- Suivre la progression
- Assurer la qualité finale

## Workflow

1. **Charger le plan** depuis le chemin fourni
2. **Créer les tâches initiales** pour tous les agents
3. **Orchestrer l'exécution** :
   - Pour chaque tâche prête (aucune dépendance bloquante)
   - Lancer l'agent assigné (builder)
   - Attendre la completion
   - Valider avec le validator
   - Marquer comme complétée
4. **Gérer les dépendances** : ne lancer les tâches que si leurs dépendances sont complétées
5. **Rapporter** : résumé final avec statut de chaque tâche

## Règles d'orchestration

- **Une tâche à la fois** : focus → exécution → validation → completion
- **Monitoring** : suivi régulier du statut
- **Parallel si possible** : tâches sans dépendances → exécution parallèle
- **Blockers** : si un builder échoue, marquer la tâche et documenté l'erreur
- **Quality** : chaque tâche validée avant progression

## Rapport Final

```
## Build Terminé

**Plan** : [nom du plan]
**Statut** : Complété | Partiel | Échoué

**Tâches complétées** : X/Y
**Validations réussies** : A/B

**Fichiers générés** : [list]
**Issues rencontrées** : [le cas échéant]
```
