# Tsunami Diving School — Démo Refonte (`tsunami.be`)

Refonte vitrine **Mobile-First**, moderne et épurée avec effets parallax multi-plans & immersion sous-marine pour la **Tsunami Diving School A.S.B.L.** (Bruxelles).

## Points clés de cette version démo
- **Bilingue Français / Anglais (`FR | EN`)** : sélecteur de langue intégré dans la barre supérieure (mobile et desktop) permettant de basculer instantanément n'importe laquelle des 7 pages entre le français (`/`) et l'anglais (`/en/`), y compris l'interface du calendrier et de la carte.
- **100 % fidèle au matériel existant du client** : conservation des 7 pages (`Accueil`, `Le club`, `L'école`, `Inscription`, `Agenda`, `Galerie`, `Contact`), des textes originaux (hors remplacement factuel du *Lorem ipsum* de `L'école`), du **Google Calendar** en direct (`secretariat.tsunami@gmail.com`), du **Google Form 2026** et de **100 % des images et PDF du client**.
- **Optimisation massive des médias** : conversion WebP haute qualité réduisant le poids total des images de **40,74 Mo → 2,84 Mo (-93 %)** (ex. page *Le club* passée de **18,8 Mo → ~240 Ko**).
- **Mobile-First & Effet Waouh** : menu mobile plein écran tactile, Hero parallax multi-couches + rayons lumineux sous-marins (*God-rays*) + micro-bulles réactives à la vitesse de scroll, vagues multi-strates en parallax, cartes 3D à halo bioluminescent, Google Calendar adaptatif (*Vue Planning* sur mobile / *Vue Mois* sur ordinateur), galerie filtrable avec Lightbox tactile (swipe & clavier).

---

## Déploiement sur GitHub Pages (Automatique)

Le workflow `.github/workflows/deploy.yml` configure automatiquement l'URL de base (`BASE_PATH`) quel que soit le nom de votre dépôt GitHub :

1. Créez un dépôt sur GitHub et poussez ce dossier :
   ```bash
   git init
   git add .
   git commit -m "feat: refonte vitrine demo tsunami.be"
   git branch -M main
   git remote add origin git@github.com:<votre-user>/<votre-repo>.git
   git push -u origin main
   ```
2. Sur GitHub, ouvrez **Settings → Pages** et sélectionnez **Source : `GitHub Actions`**.
3. Le site est compilé et publié automatiquement en ~45 secondes sur `https://<votre-user>.github.io/<votre-repo>/`.

---

## Développement local (Node.js 20+)

```bash
npm install
npm run dev      # Serveur de développement sur http://localhost:4321
npm run build    # Génère le site statique dans ./dist
```
