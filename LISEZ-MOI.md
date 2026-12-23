# Site d'Antoine Wert : mode d'emploi

**Voir le site sur ton ordinateur** : double-clique sur `index.html`. Dans ce mode, les vidéos s'ouvrent sur YouTube et la musique s'arrête quand tu changes de page. En ligne, les vidéos se lisent dans la page et la musique continue.

Pour changer un texte, un projet ou une musique, un seul fichier : **`contenu.js`** (clic droit > Ouvrir avec > Bloc-notes, ou mieux, VS Code).

## Ajouter un projet

1. Mets le visuel dans `assets/img` (environ 1200 px de large, JPG ou WebP, moins de 200 Ko).
2. Mets les MP3 dans `assets/audio` (nom simple : minuscules, tirets, sans accent, moins de 25 Mo).
3. Dans `contenu.js`, copie un projet entier, de `{` à `},`, colle-le à l'endroit voulu dans la liste et modifie-le :

```js
{
  id: "mon-projet",                      // unique, minuscules et tirets
  title: "Mon projet",
  type: ["music", "sound"],              // "music", "sound", ou les deux
  role: { en: "Composer", fr: "Compositeur" },
  image: "mon-projet.jpg",
  about: { en: "...", fr: "..." },
  work: { en: "...", fr: "..." },
  videos: ["hJ-JsDsMrvw"],               // ce qui suit "v=" dans l'adresse YouTube
  tracks: [{ title: "Main Theme", file: "mon-projet-main-theme.mp3" }],
  link: "https://...",                   // ou "" s'il n'y en a pas
},
```

La vignette de l'accueil, la page du projet et les menus se créent tout seuls. Options : `tall: true` pour une affiche verticale, `focus: "top"` si le haut du visuel est coupé, `still: "image.jpg"` pour une image à côté de « Mon travail » quand il n'y a qu'une vidéo.

Si la page devient vide après une modification, c'est presque toujours une virgule ou un guillemet oublié dans `contenu.js`.

**Ajouter une démo** : même principe, dans la liste `STYLES` en bas de `contenu.js`.

**Forme d'onde** : un nouveau morceau s'affiche avec une simple barre de progression. Les formes d'onde sont dans `assets/peaks.js`, demande à Claude de le mettre à jour.

**Changer le CV** : remplace `assets/Antoine-Wert-Resume.pdf` en gardant le même nom.

## Mettre à jour le site en ligne

Le site est hébergé gratuitement par GitHub Pages, à l'adresse https://antoinewert.github.io (dépôt `antoinewert/antoinewert.github.io`).

1. Modifie tes fichiers.
2. Ouvre GitHub Desktop. La première fois : File > Add local repository > choisis ce dossier, et accepte de lui faire confiance.
3. Écris un petit résumé, clique sur « Commit to main », puis « Push origin ».
4. Le site se met à jour en quelques minutes.

Le dépôt est public : tout ce que tu y mets, MP3 et CV compris, peut être téléchargé.

Limites de GitHub Pages : 1 Go pour le site (il en fait environ 0,4) et environ 100 Go de trafic par mois.

**N'utilise pas Cloudflare Pages pour ce site** : il ne gère pas la lecture partielle des fichiers, dont Safari et l'iPhone ont besoin pour l'audio.

## Garder antoinewert.com sans Wix

À faire seulement quand le nouveau site est en ligne.

1. Chez Wix : Domaines > les trois points > « Transfer away from Wix ». Wix envoie un code de transfert par e-mail.
2. Chez le nouveau vendeur (OVH, Cloudflare, Gandi...) : demande un transfert entrant avec ce code. Compte environ une semaine.
3. Dans GitHub : Settings > Pages > Custom domain > `www.antoinewert.com`. Chez le vendeur du domaine, crée ces réglages DNS :
   - `www` : CNAME vers `antoinewert.github.io`
   - `@` : quatre lignes A vers 185.199.108.153, 185.199.109.153, 185.199.110.153 et 185.199.111.153
4. Une fois le domaine transféré et le site vérifié, arrête l'abonnement Wix.

Un domaine acheté ou transféré il y a moins de 60 jours ne peut pas être transféré.

Les anciens liens (`antoinewert.com/blank-2-1`...) sont redirigés vers les nouvelles pages par `404.html`.

Si tu passes à antoinewert.com, remplace `https://antoinewert.github.io/` par `https://www.antoinewert.com/` dans la ligne `og:image` de `index.html`, `project.html` et `demos.html` : c'est l'image affichée quand le lien est partagé.

## Recevoir les messages du formulaire directement

Par défaut, le bouton « Envoyer » ouvre la messagerie du visiteur avec le message prêt. Pour les recevoir sans cette étape : demande une clé gratuite sur web3forms.com avec ton e-mail et colle-la dans `contenu.js`, à la ligne `formKey: ""`.
