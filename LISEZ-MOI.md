# Menu digital Residence Velora — mise en ligne sur Vercel

## Ce que contient le dossier

- `index.html` : le menu et la partie administrateur (adresse du site + `#admin`)
- `img/` : logo, fond d'accueil et photos des rubriques
- `lib/` : outil d'import des photos et vidéos
- `api/` : les petites fonctions serveur (lecture du menu, connexion, enregistrement, import)
- `package.json`, `vercel.json` : réglages pour Vercel

## 1. Mettre le dossier sur GitHub

1. Connectez-vous sur github.com et cliquez sur **New repository**.
2. Nom : `residence-velora-menu`, choisissez **Private**, puis **Create repository**.
3. Cliquez sur **uploading an existing file**.
4. Glissez **tout le contenu** du dossier (les fichiers et les dossiers `api`, `img`, `lib`), pas le dossier lui-même.
5. Cliquez sur **Commit changes**.

## 2. Créer le projet sur Vercel

1. Sur vercel.com, cliquez sur **Add New… > Project**.
2. Choisissez le dépôt `residence-velora-menu` et cliquez sur **Import**.
3. Laissez tous les réglages par défaut (Framework : **Other**).
4. Ouvrez **Environment Variables** et ajoutez :
   - Nom : `ADMIN_PASSWORD`
   - Valeur : le mot de passe de votre choix pour l'admin (au moins 10 caractères)
5. Cliquez sur **Deploy**.

## 3. Activer le stockage (photos, vidéos, modifications)

1. Dans le projet, ouvrez l'onglet **Storage**.
2. Cliquez sur **Create Database**, choisissez **Blob**, puis **Create**.
3. Reliez-le au projet (**Connect Project**) en cochant Production, Preview et Development.
4. Allez dans **Deployments**, cliquez sur les **…** du dernier déploiement puis sur **Redeploy**.

Sans cette étape, le menu s'affiche mais l'admin ne peut rien enregistrer.

## 4. Utiliser le menu

- Menu client : l'adresse donnée par Vercel, par exemple `https://residence-velora-menu.vercel.app`
- Admin : la même adresse suivie de `#admin`, puis le mot de passe choisi à l'étape 2
- Toutes les modifications de l'admin sont visibles par les clients dès l'enregistrement.
- Les 10 dernières versions de la carte sont gardées en sauvegarde dans Storage > Blob > dossier `data`.

## 5. Optionnel

- **Votre propre adresse** (ex. `menu.residencevelora.com`) : Settings > Domains > Add.
- **Statistiques de visites** : onglet Analytics > Enable (Web Analytics).
- **Changer le mot de passe** : Settings > Environment Variables > `ADMIN_PASSWORD`, puis Redeploy.

## Important

L'offre gratuite **Hobby** de Vercel est réservée aux projets non commerciaux. Pour un restaurant, Vercel demande l'offre **Pro**.
