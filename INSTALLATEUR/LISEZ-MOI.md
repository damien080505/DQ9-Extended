# DQ9 Extended Patcher

**FR** — Installateur Windows gratuit de Dragon Quest IX Extended. Un seul fichier, sans installation :
double-clique sur `DQ9 Extended Patcher.exe`. Il fonctionne sur Windows 10 et 11 (.NET Framework 4, déjà présent
dans Windows). Les patchs USA, EUR et JAP sont intégrés, ainsi que la mise à jour d'une ROM Extended v1.0, v1.0.1, v1.0.2, v1.0.3 ou v1.0.4, et v1.0.5 pour la version japonaise (choix « Mettre à jour »). Mode d'emploi : [README](../README.md#méthode-1--installateur-windows).

**EN** — Free Windows installer for Dragon Quest IX Extended. One file, no installation: double-click
`DQ9 Extended Patcher.exe`. Works on Windows 10 and 11 (.NET Framework 4, already part of Windows). The USA, EUR and JAP patches
are built in, as well as the update of an Extended v1.0, v1.0.1, v1.0.2, v1.0.3 or v1.0.4 ROM, and v1.0.5 for the Japanese version ("Update" choice). How to use it: [README](../README_EN.md#method-1-windows-installer).

**JP** — Dragon Quest IX Extended の無料Windows版インストーラーです。インストール不要の1ファイルで、
`DQ9 Extended Patcher.exe` をダブルクリックするだけで使えます。Windows 10・11 対応（Windowsに含まれる .NET Framework 4）。
北米版・欧州版・日本版のパッチと、Extended v1.0／v1.0.1／v1.0.2／v1.0.3／v1.0.4（日本版は v1.0.5 も）のROMのアップデート（「アップデート」）を内蔵しています。使い方：[README](../README_JP.md#方法1windows版インストーラー)。

## Sources

| Fichier | Rôle |
|---|---|
| `sources/Fenetre.cs` | fenêtre, couleurs, boutons, langues |
| `sources/Conversion.cs` | reconnaître la ROM, choisir le nom, appliquer, vérifier, écrire (sans jamais remplacer un fichier) |
| `sources/Vcdiff.cs` | lecture des patchs xdelta (VCDIFF, RFC 3284) |
| `sources/Manifeste.cs` | lecture de `patcher/manifest.json` (le même fichier que l'installateur en ligne) |
| `sources/Textes.cs` | textes en français, anglais et japonais |
| `sources/construire.cmd` | construit le programme avec le compilateur C# de Windows |

**Construire :** double-clique sur `sources/construire.cmd`. Aucun logiciel à installer, aucune dépendance externe.

**Nouvelle version d'Extended :** mettre les nouveaux patchs dans `PATCHS/`, mettre à jour `patcher/manifest.json`
(version, empreintes, noms des patchs ; champ facultatif `version` par région si elle diffère ; entrée facultative `mise_a_jour` par région pour une ROM Extended de la version
précédente), puis relancer `construire.cmd`. L'installateur en ligne lit le même manifeste.

**Contrôle :** `"DQ9 Extended Patcher.exe" --tester <rom> <dossier> [nom] [--patch fichier.xdelta]` fait une
conversion sans fenêtre et écrit le résultat dans `resultat_test.txt`, à côté du programme.

Licence : gratuit, sources fournies. Le programme ne se connecte jamais à Internet.
