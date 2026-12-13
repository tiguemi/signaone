# Signa One - Site vitrine Angular

Site vitrine pour une société de conception d'enseigne **Signa One**.

## Stack

- Angular standalone (v21) avec signaux (`signal`, `computed`).
- Bootstrap 5.3 (CDN) pour la grille et les composants UI.
- Reactive Forms pour la demande de devis.

## Fonctionnalités

- Présentation des services.
- Section "Nos concrétisations" avec filtrage par catégorie.
- Formulaire de demande de devis.

## Lancer le projet

```bash
npm install
npm start
```

Puis ouvrir `http://localhost:4200`.

## Publier une modification

1. Ouvrir une pull request vers `main`.
2. Hostinger construit automatiquement un **aperçu** de la PR et poste son
   adresse (`*.hostingersite.com`) en commentaire de la PR. L'aperçu se met à
   jour à chaque push et disparaît quand la PR est fermée.
3. Le workflow « Vérification du build » s'assure que le site compile.
4. Une fois l'aperçu validé, fusionner la PR : Hostinger publie `dist/` sur
   **signaone.fr** (production). Pour revenir en arrière, il suffit d'annuler
   (« Revert ») la PR sur GitHub.
