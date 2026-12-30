**Français** | [English](README_EN.md) | [日本語](README_JP.md)

# Dragon Quest IX Extended — v1.0.5 (v1.0.5a pour la version japonaise)

[![Discord officiel de Dragon Quest IX Extended](https://img.shields.io/badge/Discord-Rejoindre%20le%20serveur%20officiel-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/S7nBwAnvgp)

![Dragon Quest IX Extended](IMAGES/banniere_v1.0.5.webp)

**Dragon Quest IX Extended** est un mod gratuit de *Dragon Quest IX : Les Sentinelles du Firmament* (Nintendo DS).
Il ajoute du contenu pour l'après-jeu : une nouvelle vocation, de nouveaux équipements, huit boss Legacy, des quêtes
inédites et une aventure secrète. L'histoire d'origine ne change pas.

Il fonctionne avec les ROM **USA**, **Europe** et **Japon**, dans les **six langues** du jeu.

> Projet communautaire gratuit et non officiel, indépendant de Square Enix, Level-5 et Nintendo.
> Aucun fichier du jeu n'est fourni : tu dois utiliser ta propre copie du jeu (vidéo si besoin d'aide ou DM moi).

> **v1.0.5a, version japonaise seulement :** le jeu ne plante plus quand on découvre un antre avec une carte au trésor. Les versions USA et Europe n'avaient pas ce défaut et restent en v1.0.5.
>
> **Dans la v1.0.5 :** des corrections seulement. Les scènes du docteur Flegming et de Moby Pick ne restent plus bloquées sur un **écran noir sur DSi et 3DS**, **Damso et Coco** proposent bien le départ après la quête 183, et l'**Alchimanach** ne perd plus de recettes quand il est plein. **Corvus** retrouve son apparence dans un souvenir de l'histoire (un autre personnage s'affichait à sa place), les **quêtes 185, 186 et 187** ne se perdent plus quand ton journal est plein, Damso et Coco parlent toujours sur le même ton, et quatre noms de boss sont corrigés en allemand. **Dans la v1.0.4 :** correction du **gel dans l'auberge d'Ablithia après un combat** (quête 125), correction du **plantage du menu Objets** avec Damso ou Coco dans l'équipe, et un bonus inattendu (juste en dessous). **Depuis les versions précédentes :** menu des cartes au trésor après un trésor Legacy, module de mémoire supplémentaire sur **DSi et 3DS** (mode DSi forcé), **aventure de Damso et Coco en multijoueur local**, écran blanc au démarrage sur melonDS, Delta et en mode DS. La ROM fait 512 Mo. Tes sauvegardes des versions précédentes restent compatibles. Tu as déjà la v1.0 ? Voir [Mettre à jour depuis la v1.0](#mettre-à-jour-depuis-la-v10). Tu as une v1.0.1, v1.0.2, v1.0.3 ou v1.0.4 ? Voir [Mettre à jour une ROM v1.0.1, v1.0.2, v1.0.3 ou v1.0.4](#mettre-à-jour-une-rom-v101-v102-v103-ou-v104). Détail : [CHANGELOG](CHANGELOG.md).

> 🎁 **Un mot sur la v1.0.4**
>
> La v1.0.3 n'était pas au point : certains d'entre vous se sont retrouvés bloqués à l'auberge alors que je la croyais
> réparée. Je m'en excuse, et je remercie tous ceux qui ont pris le temps de me le signaler.
>
> Une correction seule ne me semblait pas suffire. Alors, exceptionnellement, la v1.0.4 apporte aussi du contenu qui
> n'était pas prévu : **une nouvelle quête, une histoire inédite et deux nouveaux boss Legacy**. C'est ma façon de me
> faire pardonner. Pour la commencer, promène-toi au **Kilimagmaro** une fois la quête 39 terminée… je n'en dis pas plus
> ici ! *(Tout est dans la [section spoilers](#11-spoilers--laventure-secrète).)*

## Sommaire

1. [Télécharger et installer](#1-télécharger-et-installer)
2. [Quelle ROM utiliser ?](#2-quelle-rom-utiliser-)
3. [Les nouveautés de la v1.0](#3-les-nouveautés-de-la-v10)
4. [Jouer sur console ou émulateur](#4-jouer-sur-console-ou-émulateur)
5. [Garder ta sauvegarde](#5-garder-ta-sauvegarde)
6. [Configurations testées](#6-configurations-testées)
7. [Problèmes connus](#7-problèmes-connus)
8. [Questions fréquentes](#8-questions-fréquentes)
9. [Signaler un problème ou une erreur de traduction](#9-signaler-un-problème-ou-une-erreur-de-traduction)
10. [Changelog, crédits et contact](#10-changelog-crédits-et-contact)
11. [Spoilers : l'aventure secrète](#11-spoilers--laventure-secrète)

## 1. Télécharger et installer

Quatre méthodes, au choix. Les quatre donnent exactement la même ROM, à partir de ta ROM originale ou de ta ROM Extended v1.0, v1.0.1, v1.0.2, v1.0.3 ou v1.0.4.

| Méthode | Pour qui ? | Lien |
|---|---|---|
| **1. Installateur Windows** | Le plus simple sur PC | [DQ9 Extended Patcher.exe](INSTALLATEUR/DQ9%20Extended%20Patcher.exe) |
| **2. Installateur en ligne** | Sur ordinateur, sans rien installer | [damien080505.github.io/DQ9-Extended](https://damien080505.github.io/DQ9-Extended/) |
| **3. Installateur en ligne faible mémoire** | Téléphones, tablettes et appareils avec peu de RAM (plus lent) | [Mode faible mémoire](https://damien080505.github.io/DQ9-Extended/faible-memoire.html) |
| **4. Patchs xdelta** | Joueurs expérimentés | ROM originale : [USA](PATCHS/DQ9_Extended_v1.0.5_USA.xdelta) · [EUR](PATCHS/DQ9_Extended_v1.0.5_EUR.xdelta) · [JAP](PATCHS/DQ9_Extended_v1.0.5a_JAP.xdelta)<br>Mise à jour d'une ROM v1.0 : [USA](PATCHS/DQ9_Extended_v1.0_to_v1.0.5_USA.xdelta) · [EUR](PATCHS/DQ9_Extended_v1.0_to_v1.0.5_EUR.xdelta) · [JAP](PATCHS/DQ9_Extended_v1.0_to_v1.0.5a_JAP.xdelta)<br>Mise à jour d'une ROM v1.0.1 : [USA](PATCHS/DQ9_Extended_v1.0.1_to_v1.0.5_USA.xdelta) · [EUR](PATCHS/DQ9_Extended_v1.0.1_to_v1.0.5_EUR.xdelta) · [JAP](PATCHS/DQ9_Extended_v1.0.1_to_v1.0.5a_JAP.xdelta)<br>Mise à jour d'une ROM v1.0.2 : [USA](PATCHS/DQ9_Extended_v1.0.2_to_v1.0.5_USA.xdelta) · [EUR](PATCHS/DQ9_Extended_v1.0.2_to_v1.0.5_EUR.xdelta) · [JAP](PATCHS/DQ9_Extended_v1.0.2_to_v1.0.5a_JAP.xdelta)<br>Mise à jour d'une ROM v1.0.3 : [USA](PATCHS/DQ9_Extended_v1.0.3_to_v1.0.5_USA.xdelta) · [EUR](PATCHS/DQ9_Extended_v1.0.3_to_v1.0.5_EUR.xdelta) · [JAP](PATCHS/DQ9_Extended_v1.0.3_to_v1.0.5a_JAP.xdelta)<br>Mise à jour d'une ROM v1.0.4 : [USA](PATCHS/DQ9_Extended_v1.0.4_to_v1.0.5_USA.xdelta) · [EUR](PATCHS/DQ9_Extended_v1.0.4_to_v1.0.5_EUR.xdelta) · [JAP](PATCHS/DQ9_Extended_v1.0.4_to_v1.0.5a_JAP.xdelta)<br>Mise à jour d'une ROM v1.0.5 (version japonaise seulement) : [JAP](PATCHS/DQ9_Extended_v1.0.5_to_v1.0.5a_JAP.xdelta) |

Tous les fichiers sont aussi sur la page [Releases](https://github.com/damien080505/DQ9-Extended/releases).

### Méthode 1 : installateur Windows

1. Télécharge `DQ9 Extended Patcher.exe` (aucune installation : il se lance directement).
2. Clique sur **Parcourir** et choisis ta ROM originale, ou ta ROM Extended v1.0, v1.0.1, v1.0.2, v1.0.3 ou v1.0.4 pour la mettre à jour. La région
   et le choix **Nouvelle installation** ou **Mettre à jour** sont reconnus tout seuls.
3. *(Facultatif)* Écris le nom de ta sauvegarde. Exemple : ta sauvegarde s'appelle `DQ9.sav` ? Écris `DQ9`.
   La ROM s'appellera `DQ9.nds`, et ton émulateur retrouvera ta partie.
4. Choisis le dossier où créer la ROM, puis clique sur **Convertir**.

L'installateur vérifie la ROM avant et après. Il ne modifie jamais la ROM choisie ni tes sauvegardes, et il ne
remplace jamais un fichier existant. Rien n'est envoyé sur Internet. Langues : français, anglais, japonais.

Si Windows affiche « Windows a protégé votre ordinateur », clique sur **Informations complémentaires**, puis sur
**Exécuter quand même**. Ce message apparaît pour tous les petits programmes non signés.

### Méthode 2 : installateur en ligne

1. Ouvre [damien080505.github.io/DQ9-Extended](https://damien080505.github.io/DQ9-Extended/).
2. Choisis ta ROM originale (ou ta ROM Extended v1.0, v1.0.1, v1.0.2, v1.0.3 ou v1.0.4), écris le nom de ta sauvegarde si tu veux, puis clique sur
   **Convertir**.
3. La ROM se télécharge toute seule. Un bouton permet de la télécharger à nouveau.

Tout se passe dans ton navigateur : ta ROM n'est jamais envoyée sur Internet. Il faut un navigateur récent et environ
3 Go de mémoire libre (la ROM fait 512 Mo). Sur un vieux téléphone, la conversion peut échouer : utilise alors un ordinateur.

### Méthode 3 : installateur en ligne faible mémoire

[Ouvre le mode faible mémoire](https://damien080505.github.io/DQ9-Extended/faible-memoire.html) (lien aussi en bas de la page de l'installateur en ligne) :
- recommandé pour les appareils qui ont peu de mémoire (RAM), par exemple un téléphone ou une tablette ;
- la conversion peut prendre beaucoup plus de temps (plusieurs minutes) ;
- il faut environ **600 Mo d'espace de stockage temporaire**, libéré après le téléchargement ;
- il donne exactement la même ROM que le mode standard, vérifiée de la même façon.

### Méthode 4 : patchs xdelta

Applique le patch de ta région sur ta ROM originale (ou le patch de mise à jour sur ta ROM Extended v1.0, v1.0.1, v1.0.2, v1.0.3 ou v1.0.4) avec
l'outil de ton choix : xdelta3, Delta Patcher,
[Rom Patcher JS](https://www.marcrobledo.com/RomPatcher.js/)…

```
xdelta3 -d -s "ROM originale.nds" DQ9_Extended_v1.0.5_USA.xdelta DQ9_Extended_v1.0.5_USA.nds
```

Vérifie ensuite l'empreinte du résultat avec [CHECKSUMS.txt](CHECKSUMS.txt).

### Mettre à jour depuis la v1.0

- Prends ta ROM **Extended v1.0** telle qu'elle est (non modifiée) et passe-la dans l'installateur Windows ou en
  ligne : le choix **Mettre à jour une ROM Extended v1.0 / v1.0.1 / v1.0.2 / v1.0.3 / v1.0.4** est coché tout seul. Avec xdelta, utilise le patch
  `DQ9_Extended_v1.0_to_v1.0.5_<région>.xdelta` (version japonaise : `DQ9_Extended_v1.0_to_v1.0.5a_JAP.xdelta`).
- Une ROM originale reste aussi possible : le résultat est exactement le même.
- **Ta sauvegarde v1.0 fonctionne telle quelle.** Donne à la nouvelle ROM le même nom que ta sauvegarde (étape 3
  de l'installateur), ou renomme-la. L'installateur ne remplace jamais un fichier : si ta ROM v1.0 porte déjà ce
  nom dans le même dossier, choisis un autre dossier, puis remplace l'ancienne ROM toi-même.
- Sur DSi ou 3DS, garde le réglage **mode DSi forcé** (section 4). Pense à copier ta sauvegarde avant, par
  précaution.

### Mettre à jour une ROM v1.0.1, v1.0.2, v1.0.3 ou v1.0.4

- Passe ta ROM **Extended v1.0.1**, **v1.0.2**, **v1.0.3** ou **v1.0.4** telle qu'elle est dans l'installateur Windows ou en ligne : la mise
  à jour est choisie toute seule. Avec xdelta, utilise le patch de ta version :
  `DQ9_Extended_v1.0.1_to_v1.0.5_<région>.xdelta`, `DQ9_Extended_v1.0.2_to_v1.0.5_<région>.xdelta`,
  `DQ9_Extended_v1.0.3_to_v1.0.5_<région>.xdelta` ou `DQ9_Extended_v1.0.4_to_v1.0.5_<région>.xdelta`.
- **Version japonaise :** les patchs vont jusqu'à la v1.0.5a (noms en `_to_v1.0.5a_JAP.xdelta`). Une ROM japonaise v1.0.5 se met à
  jour de la même façon, avec `DQ9_Extended_v1.0.5_to_v1.0.5a_JAP.xdelta`.
- **Ta sauvegarde reste valable.** Mêmes conseils que ci-dessus pour le nom de la ROM.

### Vidéos d'installation

Des vidéos d'installation en français, en anglais et en japonais arrivent bientôt : https://www.youtube.com/channel/UCmW1wX-Nsm4aC3WoZWcxyDw.

## 2. Quelle ROM utiliser ?

Il faut une ROM **originale et non modifiée** de Dragon Quest IX, ou ta ROM **Extended v1.0, v1.0.1, v1.0.2, v1.0.3 ou v1.0.4** pour une mise à jour.
Les installateurs la vérifient pour toi.

| Région | ROM originale | Langues du jeu | Patch |
|---|---|---|---|
| USA | Dragon Quest IX - Sentinels of the Starry Skies (USA) (En,Fr,Es) | anglais, français, espagnol | `DQ9_Extended_v1.0.5_USA.xdelta` |
| Europe | Dragon Quest IX - Sentinels of the Starry Skies (Europe) (En,Fr,De,Es,It) | anglais, français, allemand, espagnol, italien | `DQ9_Extended_v1.0.5_EUR.xdelta` |
| Japon | Dragon Quest IX - Hoshizora no Mamoribito (Japan) | japonais | `DQ9_Extended_v1.0.5a_JAP.xdelta` |

Les empreintes des ROM originales et finales sont dans [CHECKSUMS.txt](CHECKSUMS.txt).

**Changer la langue :** le jeu prend la langue de la console. Sur émulateur, change la langue de la console virtuelle
(DeSmuME : menu **Config > Firmware Settings > Language**), puis relance le jeu.

## 3. Les nouveautés de la v1.0

Tous les textes ajoutés par Extended sont traduits dans les six langues du jeu.

### Nouvelle vocation : le Héros

![Vocation Héros](IMAGES/vocation_heros_fr.png)

- Le **Héros** remplace la Sommité. Il manie l'épée, l'éventail, l'arc et le bouclier.
- Arbre d'aptitudes propre : **Héroïsme**.
- Sorts de soin, de feu et d'explosion, et des aptitudes de foudre : **Éclair crépitant**, **Coup de foudre**,
  **Terrible éclair** et **Désastre**.
- Son coup de grâce, **Appel de l'héroïsme**, augmente l'attaque et la défense de toute l'équipe.
- Il se débloque avec la quête 118, **Une lumière est née**, après la fin de l'histoire.
- Les quêtes 118 à 120 deviennent les quêtes du Héros. Elles sont données par **Aphrodia**, à Ouadi.

### Vocations revues

- **Troubadour** : il reçoit le charme de l'ancienne Sommité, apprend Gigatornade au niveau 58 et a un nouvel arbre
  d'aptitudes (Relooking, One-man-show, Charme + 100…).
- **Livre du Héros** : porté dans l'inventaire, il donne **Chance de grâce** à toutes les vocations. Pour 56 PM, une
  chance sur deux de rendre le coup de grâce disponible.
- **Traité du Troubadour** : il donne **Ruée vers l'or** au lieu de Chant du combattant.

### Nouveaux équipements

![Équipements](IMAGES/equipement_jp_1.png) ![Équipements](IMAGES/equipement_jp_2.png)

- **12 armes 5 étoiles rouges**, une par type d'arme : dague extraordinaire, épée astrale, gringhamiste, bâton de
  sagesse, fantastuisane, matraclysme, nébulirang, griffes drago-impériales, éventail divin, hachéclipse,
  pilon galactique, arc du firmament.
- **2 boucliers** : enfer et paradis.
- **8 pièces d'armure** : coiffe saisonnière, démheaumniaque, manteau omniscient, armystique, gants magistraux,
  pantalon exponentiel, spartiates éthérées, bottes de légende.
- Chaque pièce a son nom, sa description, ses stats et ses propres couleurs.

### Nouveaux objets et alchimie

- **Orbe noir**, **orbe blanc** et **agate d'évolution pure** : ingrédients rares d'alchimie.
- **De nouvelles recettes d'alchimie**, toutes dans l'Alchimanach : [liste complète des recettes](DOCUMENTATION/RECETTES_ALCHIMIE.md#français).

### Six boss Legacy

![Boss Legacy](IMAGES/boss_legacy.png)

- **Corvus**, **Corvus final**, **Roi Govin de Klenfer**, **Roi Govin de Klenfer final**, **Dhoulmagus original** et
  **Léopold**.
- Chacun a sa carte au trésor Legacy, du niveau 1 au niveau 99, et ses répliques avant le combat.
- Plus le niveau monte, plus le boss agit souvent et plus ses attaques changent.

![Cartes Legacy](IMAGES/cartes_legacy_fr.png) ![Dialogue de boss](IMAGES/boss_dialogue_fr.png)

![Combat contre Dhoulmagus original](IMAGES/combat_dhoulmagus_original_fr.png)

### Nouvelles quêtes

- **185 Un créateur bien curieux**, **186 Le collectionneur d'Ouadi** et **187 Une batterie pour Coco**.
- La première apparaît à Chérubelle après la quête 39.
- **Les 64 quêtes téléchargeables du jeu d'origine sont accessibles**, sans connexion ni téléchargement : chacune
  apparaît d'elle-même quand ses conditions habituelles sont remplies, dans la catégorie « Quêtes bonus », comme si
  elle avait été téléchargée.

### Confort et corrections

- **Sac agrandi** : objets 200 places (152 à l'origine), objets importants 110 (94), armes 304 (272),
  boucliers 64 (48), bras 96 (80). Les places en plus sont gardées dans la sauvegarde.
- **Alchimanach** : adapté aux nouvelles recettes, 471 au total (448 à l'origine).
- **Arbres d'aptitudes** : le jeu lit maintenant le vrai bonus de chaque panneau.
- **Coiffes** : les cheveux s'affichent correctement sous la coiffe saisonnière et le démheaumniaque.
- **Écran de présentation** au démarrage, avec un QR code.

### Corrigé dans la v1.0.5a (version japonaise seulement)

- **Antres des cartes au trésor** : le jeu ne plante plus au moment où un antre est découvert.
- La phrase de Damso à ce moment-là est maintenant en japonais.

### Corrigé dans la v1.0.5

- **Écran noir sur DSi et 3DS** dans les scènes du docteur Flegming, de Moby Pick et d'Aquila avec le roi Govin : le contrôle de la
  cartouche du jeu d'origine ne bloque plus ces scènes.
- **Damso et Coco** proposent toujours le départ quand la quête 183 a été terminée et qu'il reste deux places dans l'équipe.
- **Alchimanach** : les alchimiracles ne prennent plus la place des recettes ; les 100 % sont possibles.
- **Corvus** retrouve son apparence dans un souvenir de l'histoire ; dans la v1.0.4, un autre personnage s'affichait à sa place.
- **Quêtes 185, 186 et 187** : avec huit quêtes en cours, le jeu te demande de libérer une place au lieu de perdre la quête.
- **Damso** te tutoie et **Coco** te vouvoie, partout. En allemand, quatre noms de boss sont corrigés.

### Nouveau dans la v1.0.4

- Une quête inédite de plus, la **188**, avec ses personnages et ses scènes.
- **Deux nouveaux boss Legacy**, avec leurs cartes au trésor, leurs salles, leurs attaques et leurs butins.
- Leurs noms, l'histoire et les récompenses sont dans la [section spoilers](#11-spoilers--laventure-secrète).

### Et une aventure secrète…

Après certaines quêtes, deux personnages proposent une aventure inédite, avec un nouveau boss. Les détails sont dans
la [section spoilers](#11-spoilers--laventure-secrète).

## 4. Jouer sur console ou émulateur

La ROM créée s'utilise comme n'importe quelle ROM de Nintendo DS. Pas à pas pour chaque support :
[guide d'installation](DOCUMENTATION/FR/GUIDE_INSTALLATION.md).

- **PC** : DeSmuME ou melonDS. Ouvre la ROM créée.
- **Android** : DraStic ou melonDS. Copie la ROM sur le téléphone, puis ouvre-la.
- **iPhone, iPad** : Delta. Copie la ROM sur l'iPhone, puis ajoute-la dans Delta avec le bouton **+**.
- **DSi ou 3DS** : TWiLight Menu++, réglé en **mode DSi forcé** (obligatoire, voir ci-dessous).
- **DS et DS Lite** : pas encore compatibles (voir ci-dessous).

### Régler TWiLight Menu++ (DSi, 3DS)

Extended a besoin de plus de mémoire que le jeu d'origine. Sans le mode DSi forcé, le menu (bouton X) peut se
bloquer, ou un écran « Heap Allocation Error » peut apparaître. Le mode DSi forcé donne au jeu 4 Mo de mémoire en plus.

1. Copie la ROM dans ton dossier de jeux (par exemple `roms/nds`), et ta sauvegarde dans le dossier `saves` à côté,
   avec le même nom.
2. Dans TWiLight Menu++, sélectionne le jeu **sans le lancer**, puis appuie sur **Y** : les réglages du jeu s'ouvrent.
3. Choisis le réglage **Run in** (« Lancer en » selon la langue du menu) et mets-le sur **DSi mode (Forced)**
   (« Mode DSi (forcé) »).
4. Quitte les réglages, puis lance le jeu. Le réglage est gardé pour ce jeu.

### DS et DS Lite

Pas encore compatibles : ces consoles n'ont pas de mode DSi, et Extended n'a pas assez de mémoire avec leur lanceur.
Le menu peut se bloquer. Une solution est à l'étude pour une prochaine version.

## 5. Garder ta sauvegarde

Tu peux continuer ta partie de Dragon Quest IX dans Extended :

1. **Fais une copie de ta sauvegarde** et range-la à part.
2. Crée la ROM avec **le même nom** que ta sauvegarde. Exemple : `DQ9.sav` → écris `DQ9` dans l'installateur →
   `DQ9.nds`.
3. Place la ROM là où ton émulateur ou TWiLight Menu++ attend tes jeux, puis lance-la : ta partie est là.

Tes personnages Sommité deviennent des Héros. Tes objets, cartes, quêtes et niveaux sont gardés.
Une sauvegarde jouée dans Extended n'est pas prévue pour revenir dans le jeu d'origine : garde ta copie.
Détails pour chaque émulateur : [guide d'installation](DOCUMENTATION/FR/GUIDE_INSTALLATION.md#garder-ta-sauvegarde).
Sur Delta (iPhone, iPad), la méthode est différente : elle est expliquée dans le même guide.

## 6. Configurations testées

| Quoi | Configuration | Résultat |
|---|---|---|
| Jeu complet, ROM USA, EUR et JAP (v1.0) | DeSmuME sur Windows | testé par l'auteur |
| Corrections de la v1.0.1, ROM USA | DeSmuME sur Windows | testé par l'auteur |
| v1.0.1 | melonDS sur Windows, Delta sur iPhone | **écran blanc** au démarrage (signalé par des joueurs, reproduit sur melonDS) ; DeSmuME et Manic EMU (moteur DeSmuME) fonctionnaient |
| v1.0.2, ROM USA, EUR et JAP | melonDS 1.1 sur Windows (mode DS) | démarrage jusqu'à l'écran titre (contrôle technique) ; pas encore de partie |
| v1.0.1, ROM EUR et JAP | DeSmuME sur Windows | contrôles techniques (démarrage, sauvegardes v1.0, menus, obtention d'une carte Legacy en JAP) et quelques essais de l'auteur (EUR) ; pas de partie complète |
| v1.0.3, ROM USA, EUR et JAP | melonDS 1.1 sur Windows (mode DS) | démarrage, menus ; multijoueur local de l'aventure de Damso et Coco à deux (recrutement, scènes, combat, Fygg) en EUR et JAP, testé par l'auteur |
| v1.0.3, multijoueur local, ROM EUR | DSi XL (hôte) et 3DS (invitée), TWiLight Menu++ en **mode DSi forcé** | parcours complet de l'aventure de Damso et Coco à deux, jusqu'à la Fygg, avec une version de test au boss affaibli ; testé par l'auteur |
| v1.0.3, ROM EUR | New 3DS, TWiLight Menu++ en mode DSi forcé | aucun gel constaté par Eel avec la version de test EUR |
| v1.0.4, corrections de l'auberge et du menu Objets, ROM EUR | DSi XL, TWiLight Menu++ en **mode DSi forcé** | parcours complet sans plantage (combats, quête 125, menus, auberge), testé par l'auteur sur une version de test sans le nouveau contenu |
| v1.0.4, corrections de l'auberge et du menu Objets, ROM USA et JAP | melonDS 1.1 sur Windows | même parcours sans plantage, testé par l'auteur |
| v1.0.4, nouvelle quête et deux nouveaux boss, ROM EUR en français | melonDS 1.1 sur Windows | histoire jouée du début à la fin par l'auteur, avec une version de test aux boss affaiblis |
| v1.0.4, corrections, nouvelle quête et deux nouveaux boss, ROM EUR | DSi XL, TWiLight Menu++ en **mode DSi forcé** | tout fonctionne, aucun plantage ; testé par l'auteur avec une version de test aux boss affaiblis, avant les dernières retouches de textes et d'animation |
| v1.0.4, nouveaux boss, ROM USA et JAP | melonDS 1.1 sur Windows | contrôles techniques (cartes, dialogues, combats) ; pas de partie complète |
| v1.0.5, corrections, ROM USA | melonDS 1.1 sur Windows | souvenir de Corvus, journal plein (quête 186), départ avec Damso et Coco, Alchimanach plein : testés par l'auteur, sur des versions de test |
| v1.0.5, écran noir de la scène de Moby Pick, ROM EUR | DSi XL, TWiLight Menu++ en **mode DSi forcé** | bloquée en v1.0.4, passe jusqu'au bout avec une version de test de la v1.0.5 ; testé par l'auteur |
| v1.0.5a, découverte d'un antre, ROM JAP | melonDS 1.1 sur Windows | plantait en v1.0.5, fonctionne avec une version de test de la v1.0.5a ; testé par l'auteur |
| v1.0.5, ROM EUR et JAP | melonDS 1.1 sur Windows | démarrage jusqu'au menu du titre (contrôle technique) |
| Installateur Windows, 3 régions, depuis la ROM originale, Extended v1.0, v1.0.1, v1.0.2, v1.0.3 et v1.0.4 | Windows 11 | ROM identiques aux versions finales (SHA-256), ROM choisie non modifiée |
| Installateur en ligne : ROM originales et Extended v1.0.4 des 3 régions, v1.0.3 EUR | Microsoft Edge sur Windows 11 | ROM identiques aux versions finales (SHA-256) |
| Mode faible mémoire : ROM originale JAP, Extended v1.0.4 EUR | Microsoft Edge sur Windows 11 | ROM identiques aux versions finales (SHA-256) |
| Patchs xdelta, 3 régions (installation et les cinq mises à jour) | xdelta3 | ROM identiques aux versions finales (SHA-256) |
| Console : ROM EUR (v1.0) | DSi XL, TWiLight Menu++ v27.23.0 (nds-bootstrap v2.15.0), **mode DSi forcé** | environ 1 h de jeu (quêtes, boss, menus) sans problème, testé par l'auteur |
| Jeu sur iPhone : ROM EUR (v1.0) | Delta | fonctionne sans problème, testé par l'auteur |

**À confirmer :** les autres scènes corrigées de la v1.0.5 sur console ; nouvelle quête et nouveaux boss en multijoueur local et sur 3DS ; partie complète sur
Delta, DeSmuME et Manic EMU ; ROM USA et JAP sur console ; DraStic,
téléphones Android, iPhone et iPad (mode standard et mode faible mémoire), Firefox et Safari.

**Pas compatible pour l'instant :** DS et DS Lite, et TWiLight Menu++ en mode DS ou en mode DSi normal.
Tes retours sont les bienvenus.

## 7. Problèmes connus

- Certaines animations des nouvelles aptitudes du Héros seront améliorées dans une future version.
- Les monstres du palais réapparaissent après avoir quitté la zone et y être revenu, après le départ de Damso et Coco
  (signalé sur une version précédente, non revérifié en v1.0.5).
- Des erreurs de traduction peuvent encore subsister malgré les vérifications.

Liste à jour : [KNOWN_ISSUES.md](KNOWN_ISSUES.md).

## 8. Questions fréquentes

**C'est gratuit ?** Oui, entièrement. Extended est un projet de fan, gratuit et non officiel.

**Où trouver la ROM ?** Aucun fichier du jeu n'est fourni ici. Utilise ta propre copie de Dragon Quest IX.

**L'installateur dit que ma ROM ne correspond pas.** Ta ROM est modifiée, déjà patchée, ou c'est une copie
différente. Il faut la ROM originale non modifiée de la liste plus haut.

**Je ne retrouve pas ma partie.** La ROM et la sauvegarde doivent avoir le même nom, au même endroit. Voir
[Garder ta sauvegarde](#5-garder-ta-sauvegarde).

**Comment jouer en allemand, en espagnol ou en italien ?** Prends la ROM européenne et change la langue de la console.

**Le patch xdelta ne s'applique pas avec mon outil.** Vérifie que tu utilises le patch de ta région et la ROM
originale. Sinon, utilise l'installateur Windows ou en ligne.

**Mon antivirus bloque l'installateur.** C'est un petit programme non signé. Ses sources sont dans
[INSTALLATEUR/sources](INSTALLATEUR/sources). Tu peux aussi utiliser l'installateur en ligne.

## 9. Signaler un problème ou une erreur de traduction

Pour un bug : ouvre un ticket sur la page [Issues](https://github.com/damien080505/DQ9-Extended/issues/new/choose).
Un formulaire te guide (version, région, langue, console ou émulateur, étapes, capture d'écran).

Tu as vu une erreur de traduction, une faute, une phrase bizarre ou un texte qui dépasse ? Écris-moi dans ta langue :

- 🇫🇷 **Français** : Tu as trouvé une erreur de traduction, une faute ou un problème d'affichage ? Écris-moi en français, je corrigerai.
- 🇬🇧 **English**: Found a translation error, a typo or a display problem? Write to me in English and I'll fix it.
- 🇯🇵 **日本語**：翻訳の間違い、誤字、表示の不具合を見つけたら、日本語で気軽にご連絡ください。修正します。
- 🇩🇪 **Deutsch**: Du hast einen Übersetzungsfehler, einen Tippfehler oder ein Anzeigeproblem gefunden? Schreib mir auf Deutsch, ich korrigiere es.
- 🇪🇸 **Español**: ¿Has encontrado un error de traducción, una errata o un problema de visualización? Escríbeme en español y lo corregiré.
- 🇮🇹 **Italiano**: Hai trovato un errore di traduzione, un refuso o un problema di visualizzazione? Scrivimi in italiano e lo correggerò.

Contact : [Issues GitHub](https://github.com/damien080505/DQ9-Extended/issues) · Discord **NowL_Damso** ·
TikTok [@dragonquestextended](https://www.tiktok.com/@dragonquestextended)

## 10. Changelog, crédits et contact

- [CHANGELOG.md](CHANGELOG.md) : historique des versions.
- [KNOWN_ISSUES.md](KNOWN_ISSUES.md) : problèmes connus.
- [CREDITS.md](CREDITS.md) : crédits et licences.
- [CHECKSUMS.txt](CHECKSUMS.txt) : empreintes des fichiers.

**Créateur : NowL Damso (Damsss)**

| Réseau | Lien |
|---|---|
| TikTok | [@dragonquestextended](https://www.tiktok.com/@dragonquestextended) |
| TikTok (secondaire) | [@damsss089](https://www.tiktok.com/@damsss089) |
| YouTube | [@dragonquestprojet](https://www.youtube.com/@dragonquestprojet) |
| Discord | NowL_Damso |
| GitHub | [damien080505/DQ9-Extended](https://github.com/damien080505/DQ9-Extended) |

*Dragon Quest* est une marque de Square Enix. Extended est un projet communautaire gratuit et non officiel,
indépendant des ayants droit de Dragon Quest IX. Il ne contient aucune ROM.

## 11. Spoilers : l'aventure secrète

<details>
<summary><b>Afficher les spoilers</b> (l'aventure de Damso et Coco, Nokturnus l'Absolu, la Fygg rose, la quête 188 et les deux nouveaux boss)</summary>

**Guide complet, dans l'ordre de la partie** (où, quand et comment obtenir chaque nouveauté, cartes et butins des
boss Legacy, aventure secrète pas à pas) : [GUIDE_SPOILERS](DOCUMENTATION/GUIDE_SPOILERS.md#français).

### L'aventure de Damso et Coco

- **Damso** et **Coco** sont deux nouveaux personnages, liés aux quêtes 185 à 187.
- Une fois les quêtes **183** et **187** terminées, va voir Damso à **Dracocardis**. La quête 183 est une des
  quêtes téléchargeables du jeu d'origine, accessible directement dans Extended.
- Reviens le voir **seul ou à deux** : Damso et Coco rejoignent ton équipe. Damso est un Sage 99 +10, Coco un
  Gladiateur 99 +5.
- Ils t'emmènent vers le **grand tombeau au nord du palais de Lanfair**.
- Si l'équipe perd, ils retournent à Dracocardis : il suffit d'aller leur reparler.

### Nokturnus l'Absolu

- Un nouveau boss t'attend devant le grand tombeau : **Nokturnus l'Absolu**, avec ses propres répliques, ses trois
  formes et une scène de victoire.

### La Fygg rose

- Après la victoire, une **Fygg rose** apparaît devant le tombeau.
- Damso et Coco te disent au revoir et quittent l'équipe. On peut ensuite les retrouver au **Kilimagmaro**.

### La réponse de Psaro (quête 188, nouveau dans la v1.0.4)

- Après la quête **39**, un inconnu attend de dos sur le grand pont du **Kilimagmaro** : **Psaro**. La dernière fois qu'il
  a vu **Rose**, elle lui a demandé de rester. Il ne lui a jamais répondu.
- Il te confie sa réponse. Rose aimait la mer, surtout la nuit : va à **Port Ehcep**, **de nuit**.
- De retour auprès de Psaro, tu apprends qui a causé la mort de Rose et tu reçois la **carte d'Aamon**.
- Pour la suite : monte la carte d'Aamon entre les niveaux **57 et 90** ; il peut alors laisser la carte d'**Estark l'Enseveli**.

### Aamon et Estark l'Enseveli (nouveau dans la v1.0.4)

- **Aamon** : 12 700 à 27 300 PV, 2 à 4 attaques par tour. Il renvoie les sorts et peut crier de rage à la moitié de ses PV.
- **Estark l'Enseveli** : 14 700 à 29 500 PV, 2 à 4 attaques par tour. Sa carte s'obtient en battant Aamon entre les niveaux 57 et 90.
- Attaques par niveau et butins détaillés : [GUIDE_SPOILERS](DOCUMENTATION/GUIDE_SPOILERS.md#6-la-réponse-de-psaro-v104).

</details>
