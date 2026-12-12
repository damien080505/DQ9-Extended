**Français** | [English](../EN/INSTALLATION_GUIDE.md) | [日本語](../JP/INSTALL_GUIDE_JP.md) · [Retour au README](../../README.md)

# Guide d'installation de Dragon Quest IX Extended v1.0.1

## Ce qu'il te faut

- Ta ROM **originale et non modifiée** de Dragon Quest IX : USA, Europe ou Japon (ou ta ROM **Extended v1.0** pour
  une mise à jour : l'installateur coche alors « Mettre à jour » tout seul ; ta sauvegarde v1.0 reste valable)
  ([liste exacte](../../README.md#2-quelle-rom-utiliser-)).
- Un des trois installateurs ([README, partie 1](../../README.md#1-télécharger-et-installer)).
- Un émulateur ou une console pour jouer.

## Créer la ROM

**Sur PC (Windows) :** ouvre `DQ9 Extended Patcher.exe`, choisis ta ROM, écris si tu veux le nom de ta sauvegarde,
choisis le dossier, puis clique sur **Convertir**.

**Sur n'importe quel ordinateur ou téléphone :** ouvre l'[installateur en ligne](https://damien080505.github.io/DQ9-Extended/),
choisis ta ROM, puis clique sur **Convertir**. La ROM se télécharge.

**Mode faible mémoire** ([lien direct](https://damien080505.github.io/DQ9-Extended/faible-memoire.html), ou lien en bas de la page de l'installateur en ligne) :
- recommandé pour les appareils qui ont peu de mémoire (RAM), par exemple un téléphone ou une tablette ;
- la conversion peut prendre beaucoup plus de temps (plusieurs minutes) ;
- il faut environ **600 Mo d'espace de stockage temporaire**, libéré après le téléchargement ;
- sur **Android et iOS**, son fonctionnement reste **expérimental** : il n'a pas encore été testé sur ces appareils ;
- il donne exactement la même ROM que le mode standard, vérifiée de la même façon.

**Avec un outil xdelta :** applique le patch de ta région sur ta ROM originale, puis compare l'empreinte du résultat
avec [CHECKSUMS.txt](../../CHECKSUMS.txt).

## Jouer

| Support | Ce qu'il faut faire |
|---|---|
| DeSmuME (PC) | Menu **Fichier > Ouvrir une ROM**, puis choisis la ROM créée. |
| melonDS (PC) | Menu **System > Open ROM**, puis choisis la ROM créée. |
| DraStic (Android) | Copie la ROM sur le téléphone, puis choisis-la dans la liste des jeux. |
| Delta (iPhone, iPad) | Copie la ROM sur l'iPhone, puis ajoute-la dans Delta avec le bouton **+**. |
| DSi ou 3DS avec TWiLight Menu++ | Copie la ROM dans ton dossier de jeux, règle le jeu en **mode DSi forcé** (ci-dessous), puis lance-le. |
| DS et DS Lite | Pas encore compatibles. |

### Mode DSi forcé (DSi, 3DS)

Obligatoire avec TWiLight Menu++. Sans ce réglage, le menu (bouton X) peut se bloquer, ou un écran
« Heap Allocation Error » peut apparaître : Extended a besoin de plus de mémoire que le jeu d'origine.

1. Dans TWiLight Menu++, sélectionne le jeu **sans le lancer**, puis appuie sur **Y** : les réglages du jeu s'ouvrent.
2. Choisis le réglage **Run in** (« Lancer en » selon la langue du menu) et mets-le sur **DSi mode (Forced)**
   (« Mode DSi (forcé) »).
3. Quitte les réglages, puis lance le jeu. Le réglage est gardé pour ce jeu.

Testé sur DSi XL avec TWiLight Menu++ v27.23.0 et nds-bootstrap v2.15.0. Sur 3DS : à confirmer.

**Langue du jeu :** le jeu prend la langue de la console. Dans DeSmuME : **Config > Firmware Settings > Language**,
puis relance le jeu. La ROM USA propose anglais, français et espagnol. La ROM européenne ajoute l'allemand et
l'italien. La ROM japonaise est en japonais.

## Garder ta sauvegarde

Ton émulateur retrouve ta partie grâce au **nom** du fichier : la sauvegarde doit porter le même nom que la ROM.
C'est à ça que sert le champ « Nom de ta sauvegarde » des installateurs.

1. **Fais d'abord une copie de ta sauvegarde**, dans un autre dossier.
2. Regarde le nom de ta sauvegarde, sans l'extension. Exemple : `DQ9.sav` → `DQ9`.
3. Dans l'installateur, écris ce nom. La ROM créée s'appellera `DQ9.nds`.
4. Place la ROM comme indiqué ci-dessous, puis lance-la.

| Support | Où est la sauvegarde (réglage par défaut) |
|---|---|
| DeSmuME | dossier `Battery` de DeSmuME, fichier `Nom.dsv` |
| melonDS | à côté de la ROM, fichier `Nom.sav` |
| DraStic | dossier `DraStic/backup`, fichier `Nom.dsv` |
| TWiLight Menu++ | dossier `saves` à côté de la ROM, fichier `Nom.sav` |

Exemple avec melonDS : `Damso.sav` est dans `Jeux/`. Crée `Damso.nds` dans `Jeux/`. Ouvre `Damso.nds` : ta partie est là.

### Delta (iPhone, iPad)

Delta donne à ses fichiers des noms faits de chiffres et de lettres. Le nom écrit dans l'installateur ne sert donc
pas : ta sauvegarde doit prendre le nom de celle que Delta crée.

1. Fais une copie de ta sauvegarde.
2. Lance le jeu une première fois dans Delta, puis quitte-le : Delta crée sa propre sauvegarde.
3. Dans l'app **Fichiers**, ouvre le dossier de Delta et trouve cette sauvegarde. Copie son nom.
4. Supprime cette sauvegarde.
5. Mets ta sauvegarde dans le même dossier, puis renomme-la exactement comme celle que tu as supprimée.
6. Relance le jeu dans Delta : ta partie est là.

**Ce qui change dans ta partie :** tes personnages Sommité deviennent des Héros. Tes objets, équipements, cartes,
quêtes et niveaux sont gardés.

**Attention :** une sauvegarde jouée dans Extended n'est pas prévue pour revenir dans le jeu d'origine. Garde ta copie.

## En cas de problème

| Message ou problème | Solution |
|---|---|
| « ROM différente » ou « ne correspond pas » | Ta ROM est modifiée, déjà patchée ou différente. Utilise la ROM originale de la liste. |
| « Cette ROM est déjà Extended v1.0.1 » | Ta ROM est déjà à jour : il n'y a rien à faire. |
| « Le fichier existe déjà » | L'installateur ne remplace jamais un fichier. Choisis un autre nom ou supprime l'ancien fichier toi-même. |
| « Pas assez de mémoire » | Ferme d'autres programmes ou onglets, puis réessaie. Sur téléphone, utilise un ordinateur. |
| Windows bloque le programme | **Informations complémentaires**, puis **Exécuter quand même**. Ou utilise l'installateur en ligne. |
| La partie ne se charge pas | Vérifie que la ROM et la sauvegarde ont exactement le même nom, au bon endroit. |

Toujours bloqué ? Ouvre un ticket sur la page [Issues](https://github.com/damien080505/DQ9-Extended/issues/new/choose).
