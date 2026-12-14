# Mini-projet 3 : formulaire d'inscription à une newsletter

Défi [Frontend Mentor](https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv), niveau Junior, gratuit. Les maquettes, les images et les polices sont ceux du défi officiel.

## Le découpage

- **Semaine 14 : HTML et CSS.** Tu construis les deux écrans (le formulaire et le message de succès) et tu les rends fidèles aux maquettes, sur mobile comme sur ordinateur. Rien ne bouge encore.
- **Semaine 15 : JavaScript.** Tu fais vivre le formulaire : vérification de l'e-mail, messages d'erreur, affichage du message de succès. Le JS sera expliqué dans les notes de la semaine 15, ne l'écris pas avant.

Durée estimée : 4 à 6 h en tout, dont environ 3 à 4 h pour cette première partie. C'est le projet le plus riche en CSS jusqu'ici : prends le temps, avance section par section.

## Ce que ta page doit faire (à la fin des deux semaines)

- Afficher le formulaire : un champ e-mail et un bouton.
- Si le champ est vide ou si l'e-mail est mal écrit : afficher un message d'erreur et colorer le champ.
- Si l'e-mail est correct : afficher le message de succès avec l'adresse saisie.
- Le bouton « Fermer le message » ramène au formulaire.
- S'afficher correctement du mobile (320px) au grand écran.
- Montrer un état au survol (`:hover`) et au clavier (`:focus`) pour chaque élément cliquable.

**Cette semaine** : tu fais tout ce qui est visuel (les deux écrans, le responsive, les états hover et focus). L'erreur et le succès, tu les stylises en les affichant à la main (voir « Astuce »).

## Contenu du dossier

- `design/` : les 7 maquettes (desktop, mobile, états d'erreur, états actifs, succès). Ouvre-les côte à côte avec ton navigateur.
- `assets/images/` : illustrations (mobile, tablette, desktop), icônes, favicon.
- `assets/fonts/` : la police Roboto (tu peux l'utiliser en local ou via Google Fonts, voir plus bas).
- `index.html`, `style.css`, `script.js` : tes fichiers de départ, quasi vides.
- `style-guide.md` : couleurs et typographie.

## Les textes (traduits en français)

Formulaire :

- Titre : `Reste informé !`
- Paragraphe : `Rejoins plus de 60 000 chefs de produit qui reçoivent chaque mois des nouvelles sur :`
- Liste : `Découvrir les besoins et construire ce qui compte` / `Mesurer pour s'assurer que les mises à jour réussissent` / `Et bien plus encore !`
- Étiquette du champ : `Adresse e-mail`
- Texte indicatif du champ (placeholder) : `email@societe.com`
- Bouton : `S'abonner à la newsletter mensuelle`
- Message d'erreur : `Adresse e-mail valide requise`

Succès :

- Titre : `Merci pour ton abonnement !`
- Texte : `Un e-mail de confirmation a été envoyé à ash@loremcompany.com. Ouvre-le et clique sur le bouton à l'intérieur pour confirmer ton abonnement.`
- Bouton : `Fermer le message`

Les textes sont plus longs qu'en anglais : vérifie à 320px que rien ne déborde.

## Repères de mesure (relevés sur les maquettes, à vérifier toi-même)

Les maquettes sont des images : tu ne peux pas lire les valeurs exactes, seulement les estimer. Ces repères t'évitent de tâtonner, mais compare toujours avec ton rendu.

- Carte du formulaire sur desktop : environ 930px de large, 640px de haut, coins très arrondis, ombre douce. Deux colonnes : texte à gauche, illustration à droite (400px de large), avec environ 24px d'espace autour de l'illustration et 64px de marge intérieure côté texte.
- Carte de succès sur desktop : environ 500px de large, 64px de marge intérieure.
- Sur mobile : l'illustration est collée en haut, le texte en dessous avec environ 24px de marge. Le succès occupe tout l'écran, bouton Fermer collé en bas.

## Notions nouvelles pour ce projet

Chacune sert dans ce projet précisément, c'est pour ça qu'elle arrive maintenant.

**1. `hsl()`, une quatrième façon d'écrire une couleur.** Tu connais le nom, l'hexadécimal et `rgb()`. Le style-guide de ce défi donne ses couleurs en `hsl(teinte, saturation, luminosité)` : par exemple `hsl(4, 100%, 67%)` est le rouge. Tu n'as rien à convertir, colle les valeurs telles quelles. Range-les dans des variables dès le début, comme en semaine 6 :

```css
:root {
  --rouge: hsl(4, 100%, 67%);
}
```

**2. `box-shadow`, une ombre autour d'une boîte.** Les cartes et le bouton survolé en ont une. Valeurs dans l'ordre : décalage horizontal, décalage vertical, flou, couleur.

```css
.exemple {
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.2);
}
```

Un flou plus grand donne une ombre plus douce. Une couleur avec une opacité (le dernier nombre de `rgba`, entre 0 et 1) évite l'ombre noire dure.

**3. `linear-gradient`, un dégradé comme fond.** Le bouton passe au survol d'un rose à un orange (valeurs dans `style-guide.md`). Un dégradé se met dans `background`, pas dans `background-color`.

```css
.exemple {
  background: linear-gradient(to right, #FF527B, #FF6A3A);
}
```

**4. `<picture>`, une image différente selon l'écran.** Tu as trois illustrations pour trois tailles d'écran. Le navigateur lit les `<source>` de haut en bas et prend la première dont la condition est vraie ; `<img>` est le choix par défaut et ne doit jamais manquer.

```html
<picture>
  <source media="(min-width: 900px)" srcset="assets/images/image-grande.svg">
  <source media="(min-width: 600px)" srcset="assets/images/image-moyenne.svg">
  <img src="assets/images/image-petite.svg" alt="">
</picture>
```

Les seuils 900px et 600px sont un exemple, à toi de choisir les tiens en testant. L'`alt` est vide ici parce que l'illustration est purement décorative : un `alt=""` dit aux lecteurs d'écran d'ignorer l'image (en semaine 1, tu as vu l'`alt` pour décrire une image utile ; ici c'est le cas inverse).

## La police

Lien Google Fonts pour Roboto 400 et 700, à coller dans le `<head>` (l'emplacement est marqué dans `index.html`) :

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap" rel="stylesheet">
```

Rappel de la semaine 6 : si tu modifies ce lien à la main, un détail faux le fait échouer sans message d'erreur. Copie-le tel quel. Tu peux aussi utiliser les fichiers du dossier `assets/fonts/` avec `@font-face`, mais ce n'est pas nécessaire.

## Les étapes

**Étape 1 : le HTML du formulaire.** Dans l'ordre de lecture de la page : image, titre, paragraphe, liste, puis le formulaire. Un `<form>`, un `<label>` relié à son `<input type="email">` (attributs `for` et `id`), un `<button>`. Pas de balise `<div>` si une balise plus précise existe.

**Étape 2 : le HTML du message de succès.** Dans le même fichier, sous le formulaire : l'icône, le titre, le texte avec l'adresse, le bouton. Mets l'adresse dans un élément à part (par exemple `<strong>`) : c'est elle que le JavaScript remplacera en semaine 15.

**Étape 3 : le CSS de base.** Variables de couleurs, police, `box-sizing`, fond de page en bleu 700.

**Étape 4 : l'écran du formulaire en mobile.** Commence par le mobile (375px). Illustration, texte, liste avec les icônes `icon-list.svg`, champ, bouton.

**Étape 5 : la version desktop.** Une media query qui passe la carte en deux colonnes (Flexbox ou Grid, au choix : explique ton choix dans un commentaire).

**Étape 6 : l'écran de succès**, en mobile puis en desktop.

**Étape 7 : les états.** `:hover` et `:focus` du champ et des deux boutons, puis le style de l'erreur (bordure rouge, fond rosé, message rouge).

**Étape 8 : les tests.** Redimensionne de 320px à 1440px en continu, pas seulement aux deux tailles des maquettes.

## Astuce : styliser un écran qui ne s'affiche pas encore

Tant que le JavaScript n'existe pas, un seul écran doit être visible à la fois pour que tu puisses travailler. Utilise la classe `hidden` comme au mini-projet 1 : une règle `.hidden { display: none; }` dans le CSS, et tu poses ou retires la classe à la main dans le HTML sur le formulaire ou sur le succès. De même, pour voir l'état d'erreur, ajoute à la main la classe d'erreur à ton champ et à son message le temps de les styliser.

## Pièges probables

- **Les puces de la liste.** Quand le texte passe sur deux lignes en mobile, l'icône doit rester alignée sur la première ligne. Chercher du côté de Flexbox, ou d'un `::before` (rappel : un `::before` ne s'affiche pas sans `content: ""`, et une image de fond n'apparaît que s'il a une largeur et une hauteur).
- **Le succès en mobile occupe toute la hauteur de l'écran**, avec le bouton collé en bas : pense à `min-height` et à Flexbox en colonne.
- **Le survol du bouton** : n'oublie pas `transition` posée sur l'état de base, pas seulement dans `:hover` (semaine 3).
- **Le focus** : ne supprime jamais l'`outline` sans proposer un autre signe visible.
- **Une valeur fixe en pixels** sur la carte peut déborder à 320px : préfère `max-width` à `width`.

## Quand tu as fini

Compare ta page aux maquettes `design/`, vérifie de 320px à 1440px, puis envoie-moi le dossier en zip, comme d'habitude. Le JavaScript commence en semaine 15.
