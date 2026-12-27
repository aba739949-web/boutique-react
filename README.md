# boutique-react

Une mini-boutique en React et TypeScript : catalogue, recherche, filtre et panier.

## Lancer le projet

    npm install
    npm run dev

## Comparaison des deux ateliers

1. Appels à afficherPanier() et afficherCatalogue() (atelier 1, puis atelier 2) :

Dans l'atelier 1 (avec la partie 2), j'appelais afficherPanier() 7 fois et afficherCatalogue() 2 fois, plus 2 branchements sur des événements. Dans l'atelier 2, aucun : quand un état change, React réaffiche automatiquement.

2. Fichiers identiques, et pourquoi :

types.ts, catalogue.ts, outils.ts et panier.ts sont identiques : ils contiennent des types, des données et des calculs, sans document. style.css est devenu index.css, avec une ligne ajoutée.

3. Un avantage de React et une difficulté :

Un avantage :la page se met à jour toute seule. Une difficulté : passer les fonctions par les props.