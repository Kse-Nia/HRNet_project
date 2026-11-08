# HRnet – Application de gestion des employés

HRnet est l'application interne d'une entreprise permettant de créer et consulter des fiches d'employés.

Il s'agit de la migration de l'ancienne application jQuery (voir dossier `P12_Front-end-master`) vers une version moderne : React + TS + Redux Toolkit. 

La modale de confirmation (ancien plugin jQuery) est remplacée par un composant React réutilisable, déployé sur npm (voir `react-hrnet-modal`).


## Fonctionnalités

| Création d'un employé | `/` | Formulaire de saisie : prénom, nom, date de naissance, date d'embauche, adresse et département. 
Une modale vient cpnfirmer la création. |

| Liste des employés | `/employee-list` | Affichage des employés enregistrés dans le store Redux. |
| Page introuvable | `*` | Permet d'afficher une page erreur 404 |

## Stack technique

React 19, React Router, TS, Vite, Redux toolkit, ESLint + Prettier, pnpm, GitHub Actions

## Prérequis

- [Node.js] 20 ou supérieur
- [pnpm] (`npm install -g pnpm`)

## Installation et lancement

```bash
# 1. Cloner le dépôt
git clone <url-du-depot>
cd HRNet_project/HRNet_project

# 2. Installer les dépendances
pnpm install

# 3. Lancer le serveur
pnpm dev
```

L'application est alors disponible sur [http://localhost:5173](http://localhost:5173). 
/// ajouter url une fois sur VPS

## Scripts disponibles

À exécuter depuis le dossier `HRNet_project/` :

| Commande | Description |
| --- | --- |
| `pnpm dev` | Lancer le serveur de développement Vite avec rechargement à chaud |
| `pnpm build` | Vérifier les types (`tsc -b`) puis génère le build de production dans `dist/` |
| `pnpm preview` | Prévisualiser localement le build de production |
| `pnpm lint` | Analyser le code avec ESLint |

## Structure

```
HRNet_project/
├── HRNet_project/  
├── react-hrnet-modal/   
├── P12_Front-end-master/     
├── doc/Lighthouse/     
└── .github/workflows/ci.yml 
```


## Composant modale

La modale de confirmation (« Employee Created! ») est fournie par le package **`react-hrnet-modal`**, qui remplace l'ancien plugin jQuery

Exemple :

```tsx
import { Modal } from 'react-hrnet-modal'

<Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Succès">
  Employee Created!
</Modal>
```

## Qualité du code et CI

- **ESLint** : règles React, hooks et accessibilité (`jsx-a11y`) – `pnpm lint`
- **Prettier** : pas de point-virgule, guillemets simples, largeur de 100 caractères, virgules finales
- **TypeScript** : vérification des types à chaque build (`tsc -b`)
- **GitHub Actions** (`.github/workflows/ci.yml`) : à chaque `push` et `pull_request`, installation des dépendances avec pnpm (Node 20), puis `pnpm lint` et `pnpm build`

## Performance (Lighthouse)

Un audit Lighthouse de l'ancienne version jQuery et de la nouvelle version a été réalisé afin de comparer les performances.


## Auteur

Projet réalisé par Ksenia Mudrakova dans le cadre de la formation OC – projet 12 HRnet
