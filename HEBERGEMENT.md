# Mettre Sahel-Market-Center en ligne

## Contenu
- `index.html` : page Marché. `services.html` : page Taimako Services.
- `img/`, `fonts/` : images WebP allégées et polices (le site ne dépend plus de Google).
- `sw.js`, `manifest.webmanifest`, icônes : application installable, qui marche aussi avec un réseau faible.
- `sitemap.xml`, `robots.txt`, `_headers` : référencement et sécurité.

## 1. Hébergement gratuit (Cloudflare Pages ou Netlify)
1. Créez un compte, choisissez « déposer un dossier » (Netlify Drop) ou « Direct Upload » (Cloudflare Pages).
2. Déposez tout le contenu de ce dossier (pas le zip).
3. Vous obtenez une adresse https. Ouvrez-la sur un téléphone et testez le panier.

## 2. Votre nom de domaine
Remplacez `https://VOTRE-DOMAINE.com` par votre vraie adresse dans : `index.html`, `services.html`, `sitemap.xml`, `robots.txt`
(rechercher / remplacer dans un éditeur de texte). Sans cela Google et WhatsApp affichent une mauvaise adresse.

## 3. Google
1. Google Search Console : ajoutez le site, envoyez `https://votre-domaine/sitemap.xml`.
2. Google Business Profile : créez une fiche « Sahel-Market-Center » et une fiche « Taimako Services » avec le même numéro WhatsApp.
3. Testez le partage du lien sur WhatsApp : l'image d'aperçu est `apercu.jpg`.

## 4. Sécurité de l'administration
- Changez le mot de passe admin dès la première connexion (Administration > Réglages).
- Le mot de passe est vérifié dans le navigateur : il protège l'écran d'administration, pas les données. Ne mettez rien de secret dans le site.
- Pour une vraie protection, activez « Cloudflare Access » (gratuit jusqu'à 50 personnes) sur l'adresse du site ou sur `#admin`.
- Photos de pièces d'identité des prestataires : ne les publiez jamais sur le site ; elles se traitent par WhatsApp, supprimez-les après vérification, et faites relire la page Confidentialité par un juriste du Niger.

## 5. Avant le lancement
- Remplacez les produits et boutiques marqués « Exemple » (Administration > Produits / Boutiques).
- Remplacez les images de la maquette par vos vraies photos (WebP ou JPEG, 1200 px de large maximum).
- Faites relire le haoussa et le zarma (`traductions-a-completer.csv`).
- Après chaque nouvelle version : changez le nom du cache dans `sw.js` (`smc-v4` → `smc-v5`) pour que les clients reçoivent la mise à jour.

## Ce que le site ne fait pas encore
Paiement Orange Money / Airtel Money automatique, comptes pour chaque boutique, suivi de commande automatique, statistiques de visites. Ces fonctions demandent un serveur (base de données et API) : à prévoir comme prochaine étape.

## Améliorations de la version révisée
- Tableau de bord administrateur enrichi de graphiques adaptatifs : prestataires par métier, activité mensuelle, état des profils et commissions.
- Graphiques générés localement en HTML/CSS : aucune bibliothèque distante supplémentaire n'est nécessaire.
- Contrôle de syntaxe JavaScript effectué sur les deux pages principales.

## Limites à régler avant une ouverture commerciale complète
- Les graphiques reflètent uniquement les données réellement enregistrées dans l'application ; les profils et produits de démonstration doivent être remplacés.
- Les commandes sont transmises par WhatsApp. Le site ne collecte pas automatiquement les paiements Orange Money, Airtel Money, Moov Money ou Wave.
- Les données locales du navigateur ne constituent pas une base de données multi-utilisateurs ni une sauvegarde centralisée.
- La gestion d'abonnements boutiques à 2 500 FCFA/mois, essai de 30 jours et paiements Nita Amana/Wave n'est pas présente dans ce code révisé. Elle nécessite un module serveur sécurisé avant activation réelle.
- Remplacer les URL `VOTRE-DOMAINE.com` dans les métadonnées SEO après avoir obtenu le vrai domaine public.
