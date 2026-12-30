**Français** · [English](#english) · [日本語](#日本語)

# Changelog

## v1.0.5a — correction (version japonaise seulement)

- **Plantage à la découverte d'un antre** avec une carte au trésor : corrigé. Il touchait toutes les versions japonaises depuis la
  v1.0. Les versions USA et Europe n'ont jamais eu ce défaut : elles restent en v1.0.5 et n'ont rien à mettre à jour.
- La phrase de Damso à la découverte d'un antre était restée en français. Elle est maintenant en japonais.
- Écran d'avertissement du démarrage en v1.0.5a. Rien d'autre ne change. Les sauvegardes restent compatibles.
- Patchs xdelta : `DQ9_Extended_v1.0.5a_JAP.xdelta` (depuis la ROM d'origine), et mises à jour directes depuis toutes les versions
  précédentes, `DQ9_Extended_<version>_to_v1.0.5a_JAP.xdelta`, v1.0.5 comprise.
- Les installateurs choisissent seuls la v1.0.5a pour une ROM japonaise, et la v1.0.5 pour une ROM USA ou Europe.

## v1.0.5 — corrections

- **Écran noir après un fondu, sur console** (DSi et 3DS) : corrigé dans les scènes du docteur Flegming, de Moby Pick et
  d'Aquila avec le roi Govin (USA, EUR), et dans quatre scènes de la version japonaise. Le jeu d'origine y refait un contrôle de
  la cartouche, et la scène restait bloquée quand il échouait. Vérifié par l'auteur sur DSi XL pour Moby Pick (ROM EUR) ; les
  autres scènes ont la même correction, mais n'ont pas encore été rejouées sur console.
- **Départ avec Damso et Coco après la quête 183** : corrigé. Même avec la quête 183 terminée et une place pour eux deux, Damso
  ne proposait parfois pas de partir. Ce défaut existait depuis la v1.0. Si tu es dans ce cas, garde ta sauvegarde et reparle à Damso.
- **Alchimanach plein** : corrigé. La sauvegarde garde 471 recettes, et chaque alchimiracle réussi prenait aussi une place. Une
  fois le livre plein, les nouvelles recettes n'étaient plus retenues et les 100 % devenaient presque impossibles. Les 471
  recettes tiennent maintenant toujours. S'il t'en manque, refais-les à la marmite.
- **Corvus dans un souvenir de l'histoire** (Dracocardis) : corrigé. Dans la v1.0.4, un autre personnage s'affichait à sa place.
  Rien n'était bloqué, seule l'image était fausse.
- **Quêtes 185, 186 et 187 avec un journal plein** : corrigé. Avec huit quêtes en cours, elles étaient acceptées puis perdues.
  Le jeu te demande maintenant de libérer une place.
- **Damso et Coco** mélangeaient le « tu » et le « vous » : Damso te tutoie, Coco te vouvoie (français, espagnol, allemand,
  italien).
- **Noms de boss en allemand** : quatre noms gardaient une marque technique à la fin. Corrigé.
- Images de démarrage en v1.0.5. Les combats ne changent pas. Les sauvegardes des versions précédentes restent compatibles.
- **Rectification** : nos textes disaient que la v1.0 corrigeait un plantage du jeu d'origine dans l'Alchimanach. C'était faux : ce
  plantage venait des recettes ajoutées par Extended, pas du jeu d'origine.
- Patchs xdelta : `DQ9_Extended_v1.0.5_<région>.xdelta` (depuis la ROM d'origine), et mises à jour directes d'une ROM Extended
  `DQ9_Extended_v1.0_to_v1.0.5_<région>.xdelta`,
  `DQ9_Extended_v1.0.1_to_v1.0.5_<région>.xdelta`,
  `DQ9_Extended_v1.0.2_to_v1.0.5_<région>.xdelta`,
  `DQ9_Extended_v1.0.3_to_v1.0.5_<région>.xdelta`,
  `DQ9_Extended_v1.0.4_to_v1.0.5_<région>.xdelta`.

## v1.0.4 — corrections et bonus

> La v1.0.3 n'était pas au point, et je m'en excuse. Pour me faire pardonner, cette version apporte exceptionnellement
> du contenu en plus des corrections.

**Corrections**

- **Gel dans l'auberge d'Ablithia après un combat** (fin de la quête 125) : corrigé. La v1.0.3 agrandissait la mémoire des
  événements au chargement, mais le jeu la remettait à son ancienne taille en revenant d'un combat. Elle garde maintenant
  ses 12 Ko, et l'auberge a retrouvé ses événements d'origine.
- **Plantage du menu Objets** quand le curseur passe sur Damso ou Coco : corrigé. Ce défaut existait depuis la v1.0.
- **Nouvelles quêtes avec Damso et Coco** : tant qu'ils sont dans l'équipe, on ne peut plus accepter de nouvelle quête. Elle
  reste disponible après leur départ.

**Bonus**

- Une nouvelle quête, la **188**, avec ses personnages et ses scènes, à partir de la fin de la quête 39.
- **Deux nouveaux boss Legacy**, avec leurs cartes au trésor (niveaux 1 à 99), leurs salles, leurs attaques et leurs butins.
- Textes dans les six langues. Détails (spoilers) : [GUIDE_SPOILERS](DOCUMENTATION/GUIDE_SPOILERS.md#français).

**Autres**

- Images de démarrage en v1.0.4. Les sauvegardes des versions précédentes restent compatibles.
- Patchs xdelta : `DQ9_Extended_v1.0.4_<région>.xdelta` (depuis la ROM d'origine), et mises à jour directes d'une ROM Extended
  `DQ9_Extended_v1.0_to_v1.0.4_<région>.xdelta`,
  `DQ9_Extended_v1.0.1_to_v1.0.4_<région>.xdelta`,
  `DQ9_Extended_v1.0.2_to_v1.0.4_<région>.xdelta`,
  `DQ9_Extended_v1.0.3_to_v1.0.4_<région>.xdelta`.

## v1.0.3 — corrections et multijoueur local

- **Écran rouge ou noir dans le menu des cartes au trésor** (« Trésors récupérés ») après avoir récupéré un trésor
  Legacy : corrigé. Les six récompenses Legacy s'affichent maintenant dans les fiches des cartes.
- **Écran rouge ou gel en rendant la quête 125** à Tulipe (quête réussie, retour à l'auberge) : corrigé. La mémoire
  réservée aux événements des lieux est passée de 8 à 12 Ko ; elle était trop juste avec les ajouts d'Extended dans
  l'auberge à ce moment de l'histoire.
- **DSi et 3DS (mode DSi forcé)** : le chargement du module de mémoire supplémentaire avec nds-bootstrap a été
  corrigé (en v1.0.2, il ne se chargeait pas sur console). Eel n'a plus constaté de gel sur sa New 3DS avec la
  version de test EUR. Cela ne veut pas dire que tous les gels signalés auparavant sont résolus : vos retours restent
  bienvenus.
- **Multijoueur local, aventure de Damso et Coco** :
  - un ami peut être présent, ou arriver, pendant et après le recrutement ;
  - seul l'hôte fait avancer l'histoire : proposition de Damso, escalier du grand tombeau, combat contre Nokturnus,
    Fygg ;
  - l'invité voit les scènes avec l'hôte et a ses propres répliques ;
  - dans le monde de l'hôte, l'invité voit Damso et Coco à l'étang de Dracocardis comme l'hôte, même si sa propre
    partie n'en est pas encore là ;
  - après une défaite, Damso et Coco repartent chez les deux joueurs ;
  - la partie de l'invité n'est jamais modifiée par l'aventure de l'hôte.
- Images de démarrage en v1.0.3. Les sauvegardes des versions précédentes restent compatibles.
- Patchs xdelta : `DQ9_Extended_v1.0.3_<région>.xdelta` (depuis la ROM d'origine), et mises à jour directes d'une ROM
  Extended `DQ9_Extended_v1.0_to_v1.0.3_<région>.xdelta`, `DQ9_Extended_v1.0.1_to_v1.0.3_<région>.xdelta`,
  `DQ9_Extended_v1.0.2_to_v1.0.3_<région>.xdelta`.

## v1.0.2 — écran blanc

- **Écran blanc au démarrage** sur melonDS, Delta et les consoles en mode DS : corrigé. Le jeu vérifie maintenant
  quelle mémoire il a le droit de lire avant d'utiliser la réserve de mémoire supplémentaire. Sans cette réserve, il
  fonctionne comme la v1.0, avec toutes les corrections de la v1.0.1.
- Le contenu ne change pas. Les sauvegardes de la v1.0 et de la v1.0.1 restent compatibles.
- Images de démarrage et icônes en v1.0.2.
- Installateurs : mise à jour directe d'une ROM Extended v1.0 ou v1.0.1 ; patchs xdelta
  `DQ9_Extended_v1.0.1_to_v1.0.2_<région>.xdelta` et `DQ9_Extended_v1.0_to_v1.0.2_<région>.xdelta`.

## v1.0.1 — corrections

- **Cartes au trésor Legacy** : les cartes de Corvus final, de Govin final et de Léopold peuvent maintenant être
  obtenues. Les récompenses de Corvus, Corvus final, Govin, Govin final et Dhoulmagus original sont corrigées.
- Nom de la carte de Govin final raccourci : il dépassait de la fenêtre du menu des cartes.
- **Aventure secrète** : la cinématique du boss ne se déclenche plus que sur l'escalier, et non sur toute la largeur
  de la salle.
- **Dhoulmagus original** : bruit de couteau en trop retiré de son attaque.
- **Écrans noirs** dans le menu des cartes au trésor (DSi et 3DS en mode DSi forcé) : le jeu peut maintenant
  utiliser une réserve de mémoire supplémentaire.
- La ROM fait maintenant **512 Mo**. Les sauvegardes de la v1.0 restent compatibles.
- Nouvelle image de démarrage.
- Installateurs : mise à jour directe d'une ROM Extended v1.0 (choix « Mettre à jour »), patchs xdelta de mise à jour.
- Installateur en ligne : nouveau **mode faible mémoire** pour les appareils avec peu de RAM (plus lent, environ 600 Mo de stockage temporaire), en six langues.

## v1.0 — première version publique

- Nouvelle vocation **Héros** (à la place de la Sommité), avec son arbre Héroïsme, ses sorts, ses aptitudes de foudre
  et son coup de grâce **Appel de l'héroïsme**. Quêtes 118 à 120 du Héros.
- **Troubadour** revu. **Livre du Héros** (Chance de grâce) et **Traité du Troubadour** (Ruée vers l'or).
- **12 armes**, **2 boucliers** et **8 pièces d'armure**. **Orbe noir**, **orbe blanc**, **agate d'évolution pure**.
  Nouvelles recettes d'alchimie.
- **Six boss Legacy** avec leurs cartes au trésor, niveaux 1 à 99.
- **Quêtes 185 à 187** et une **aventure secrète** avec un nouveau boss.
- Les **64 quêtes téléchargeables** du jeu d'origine sont accessibles sans connexion ni téléchargement, dans la catégorie « Quêtes bonus ».
- **Sac agrandi**, Alchimanach adapté aux nouvelles recettes, bonus des arbres d'aptitudes corrigés.
- Versions **USA**, **Europe** et **Japon**. Textes traduits dans les **six langues** du jeu.
- Installateur Windows, installateur en ligne et patchs xdelta.

Détail complet : [README](README.md#3-les-nouveautés-de-la-v10).

---

## English

### v1.0.5a — fix (Japanese version only)

- **Crash when discovering a grotto** with a treasure map: fixed. It affected every Japanese version since v1.0. The USA and Europe
  versions never had this fault: they stay on v1.0.5 and have nothing to update.
- Damso's line when a grotto is discovered had been left in French. It is now in Japanese.
- Start-up warning screen updated to v1.0.5a. Nothing else changes. Saves stay compatible.
- xdelta patches: `DQ9_Extended_v1.0.5a_JAP.xdelta` (from the original ROM), and direct updates from every earlier version,
  `DQ9_Extended_<version>_to_v1.0.5a_JAP.xdelta`, including v1.0.5.
- The installers pick v1.0.5a by themselves for a Japanese ROM, and v1.0.5 for a USA or Europe ROM.

### v1.0.5 — fixes

- **Black screen after a fade-out, on console** (DSi and 3DS): fixed in the scenes with Dr Phlegming, with the Lleviathan, and with
  Aquila and King Godwyn (USA, EUR), and in four scenes of the Japanese version. The original game checks the cartridge again
  there, and the scene got stuck when that check failed. Confirmed by the author on DSi XL for the Lleviathan (EUR ROM); the other
  scenes have the same fix but have not been replayed on console yet.
- **Setting off with Damso and Coco after quest 183**: fixed. Even with quest 183 completed and room for both of them, Damso
  sometimes did not offer to leave. This fault had been there since v1.0. If this happened to you, keep your save and talk to Damso again.
- **Full recipe book**: fixed. The save holds 471 recipes, and every successful alchemiracle also took a slot. Once the book was
  full, new recipes were no longer remembered and 100% became almost impossible. All 471 recipes now always fit. If some are
  missing, make them again at the pot.
- **Corvus in a story flashback** (Wormwood Creek): fixed. In v1.0.4, another character appeared in his place. Nothing was blocked, only the
  picture was wrong.
- **Quests 185, 186 and 187 with a full quest list**: fixed. With eight quests in progress, they were accepted and then lost.
  The game now asks you to free a slot.
- **Damso and Coco** mixed informal and polite speech: Damso is now always informal, Coco always polite (French, Spanish,
  German, Italian).
- **Boss names in German**: four names kept a technical mark at the end. Fixed.
- Start-up images updated to v1.0.5. Fights are unchanged. Saves from earlier versions stay compatible.
- **Correction**: our texts said that v1.0 fixed a crash of the original game in the recipe book. That was wrong: the crash came from
  the recipes added by Extended, not from the original game.
- xdelta patches: `DQ9_Extended_v1.0.5_<region>.xdelta` (from the original ROM), and direct updates of an Extended ROM
  `DQ9_Extended_v1.0_to_v1.0.5_<region>.xdelta`,
  `DQ9_Extended_v1.0.1_to_v1.0.5_<region>.xdelta`,
  `DQ9_Extended_v1.0.2_to_v1.0.5_<region>.xdelta`,
  `DQ9_Extended_v1.0.3_to_v1.0.5_<region>.xdelta`,
  `DQ9_Extended_v1.0.4_to_v1.0.5_<region>.xdelta`.

### v1.0.4 — fixes and bonus

> v1.0.3 wasn't ready, and I'm sorry about that. To make up for it, this version exceptionally brings extra content on top
> of the fixes.

**Fixes**

- **Freeze in the Stornway inn after a battle** (end of quest 125): fixed. v1.0.3 enlarged the memory for events when
  loading, but the game put it back to its old size when returning from a battle. It now keeps its 12 KB, and the inn has its
  original events back.
- **Items menu crash** when the cursor moves onto Damso or Coco: fixed. This fault had been there since v1.0.
- **New quests with Damso and Coco**: while they are in the party, new quests can no longer be accepted. They stay available
  after the two of them leave.

**Bonus**

- A new quest, **188**, with its own characters and scenes, available once quest 39 is done.
- **Two new Legacy bosses**, with their treasure maps (levels 1 to 99), rooms, attacks and drops.
- Texts in all six languages. Details (spoilers): [GUIDE_SPOILERS](DOCUMENTATION/GUIDE_SPOILERS.md#english).

**Other**

- Start-up images updated to v1.0.4. Saves from earlier versions stay compatible.
- xdelta patches: `DQ9_Extended_v1.0.4_<region>.xdelta` (from the original ROM), and direct updates of an Extended ROM
  `DQ9_Extended_v1.0_to_v1.0.4_<region>.xdelta`,
  `DQ9_Extended_v1.0.1_to_v1.0.4_<region>.xdelta`,
  `DQ9_Extended_v1.0.2_to_v1.0.4_<region>.xdelta`,
  `DQ9_Extended_v1.0.3_to_v1.0.4_<region>.xdelta`.

### v1.0.3 — fixes and local multiplayer

- **Red or black screen in the treasure map menu** ("Treasures recovered") after recovering a Legacy treasure:
  fixed. The six Legacy rewards now show on the map sheets.
- **Red screen or freeze when handing in quest 125** to Patty (quest completed, back at the inn): fixed. The memory
  set aside for location events went from 8 to 12 KB; it was too tight with Extended's additions to the inn at that
  point of the story.
- **DSi and 3DS (forced DSi mode)**: loading of the extra memory module with nds-bootstrap has been fixed (in v1.0.2
  it did not load on console). Eel has not seen any more freezes on their New 3DS with the EUR test version. This does
  not mean that every freeze reported before is solved: your reports are still welcome.
- **Local multiplayer, Damso and Coco's adventure**:
  - a friend can be present, or join, during and after the recruitment;
  - only the host moves the story forward: Damso's offer, the great tomb's stairs, the fight against Nokturnus, the
    Fygg;
  - the guest sees the scenes with the host and has their own lines;
  - in the host's world, the guest sees Damso and Coco at the Wormwood Creek pond just as the host does, even if their own
    save has not reached that point yet;
  - after a defeat, Damso and Coco leave for both players;
  - the guest's own save is never changed by the host's adventure.
- Start-up images updated to v1.0.3. Saves from earlier versions stay compatible.
- xdelta patches: `DQ9_Extended_v1.0.3_<region>.xdelta` (from the original ROM), and direct updates of an Extended ROM
  `DQ9_Extended_v1.0_to_v1.0.3_<region>.xdelta`, `DQ9_Extended_v1.0.1_to_v1.0.3_<region>.xdelta`,
  `DQ9_Extended_v1.0.2_to_v1.0.3_<region>.xdelta`.

### v1.0.2 — white screen

- **White screen at start-up** on melonDS, Delta and consoles in DS mode: fixed. The game now checks which memory it
  is allowed to read before using the extra memory reserve. Without that reserve, it works like v1.0, with all the
  v1.0.1 fixes.
- The content does not change. v1.0 and v1.0.1 saves stay compatible.
- Start-up images and icons updated to v1.0.2.
- Installers: direct update of an Extended v1.0 or v1.0.1 ROM; xdelta patches
  `DQ9_Extended_v1.0.1_to_v1.0.2_<region>.xdelta` and `DQ9_Extended_v1.0_to_v1.0.2_<region>.xdelta`.

### v1.0.1 — fixes

- **Legacy treasure maps:** the maps of Final Corvus, Final King Godwyn and Leyton can now be obtained. The rewards of
  Corvus, Final Corvus, King Godwyn, Final King Godwyn and Original Dhoulmagus are fixed.
- Shorter name for Final King Godwyn's map: it went past the edge of the treasure map menu window.
- **Secret adventure:** the boss cutscene now only starts on the stairs, not across the whole width of the room.
- **Original Dhoulmagus:** extra knife sound removed from his attack.
- **Black screens** in the treasure map menu (DSi and 3DS in forced DSi mode): the game can now use an extra
  memory reserve.
- The ROM is now **512 MB**. v1.0 saves stay compatible.
- New start-up image.
- Installers: direct update of an Extended v1.0 ROM ("Update" choice), xdelta update patches.
- Online installer: new **low-memory mode** for devices with little RAM (slower, about 600 MB of temporary storage), in six languages.

### v1.0 — first public release

- New **Hero** vocation (replacing the Luminary), with the Heroism skill line, spells, lightning abilities and the
  **Call of Heroism** coup de grâce. Hero quests 118 to 120.
- Reworked **Minstrel**. **"Hero's Lore"** (Lucky Coup) and the Minstrel's book (Gold Rush).
- **12 weapons**, **2 shields** and **8 pieces of armour**. **Black orb**, **white orb**, **pure agate of evolution**.
  New alchemy recipes.
- **Six Legacy bosses** with their treasure maps, levels 1 to 99.
- **Quests 185 to 187** and a **secret adventure** with a new boss.
- The original game's **64 downloadable quests** are available with no connection or download, in the bonus quests category.
- **Bigger bag**, recipe book adapted to the new recipes, skill line bonuses fixed.
- **USA**, **Europe** and **Japan** versions. Text translated into the game's **six languages**.
- Windows installer, online installer and xdelta patches.

Full details: [README](README_EN.md#3-whats-new-in-v10).

---

## 日本語

### v1.0.5a — 修正（日本版のみ）

- **宝の地図の洞くつを発見したときにゲームが止まる不具合**：修正しました。v1.0からのすべての日本版で起きていました。北米版と欧州版には
  この不具合がなく、v1.0.5のままで、アップデートは必要ありません。
- 洞くつを発見したときのダムソのセリフが、フランス語のままになっていました。日本語にしました。
- 起動時の注意画面を v1.0.5a に更新しました。ほかに変更はありません。セーブデータはそのまま使えます。
- xdeltaパッチ：`DQ9_Extended_v1.0.5a_JAP.xdelta`（元のROMから）と、v1.0.5を含む以前のすべてのバージョンから直接更新する
  `DQ9_Extended_<バージョン>_to_v1.0.5a_JAP.xdelta`。
- インストーラーは、日本版のROMには v1.0.5a を、北米版・欧州版のROMには v1.0.5 を自動で選びます。

### v1.0.5 — 修正

- **実機（DSi・3DS）で、暗転したあと画面が黒いまま止まる不具合**：北米版と欧州版の3つの場面（ルーフィン、ぬしさまの場面など）と、日本版の
  4つの場面（イザヤール、グレイナルの場面など）を修正しました。元のゲームがそこでカートリッジをもう一度確認しており、失敗すると
  場面が止まっていました。ぬしさまの場面は、作者がDSi LL（欧州版）で確認済みです。ほかの場面も同じ修正ですが、実機ではまだ確認していません。
- **クエスト183のあとのダムソとココとの出発**：クエスト183をクリアし、仲間に2人分の空きがあっても、ダムソが出発をさそわないことが
  ありました。v1.0からの不具合です。修正しました。セーブデータはそのままで、もう一度ダムソに話しかけてください。
- **錬金レシピがいっぱいのとき**：セーブに残せるレシピは471個ですが、錬金の大成功も1つ分の場所を使っていました。いっぱいになると新しい
  レシピが記録されず、100%にするのがほぼ不可能でした。今は471個すべてが必ず入ります。足りないレシピは、もう一度錬金してください。
- **本編の回想シーンのエルギオス**：v1.0.4では別のキャラクターが代わりに表示されていました。進行に影響はなく、見た目だけの不具合です。
  修正しました。
- **クエスト185・186・187**：進行中のクエストが8つあると、受けたあとに失われていました。今は、空きを作るように案内されます。
- **ダムソとココ** の話し方をそろえました（フランス語・スペイン語・ドイツ語・イタリア語）。
- **ドイツ語のボスの名前**：4つの名前の終わりに余分な記号が残っていました。修正しました。
- 起動画面を v1.0.5 に更新しました。戦闘に変更はありません。以前のバージョンのセーブデータはそのまま使えます。
- **訂正**：「v1.0で、錬金レシピの元のゲームの不具合を修正した」と書いていましたが、誤りでした。この不具合の原因は、元のゲームではなく、
  Extended が追加したレシピでした。
- xdeltaパッチ：`DQ9_Extended_v1.0.5_<地域>.xdelta`（元のROMから）と、Extended のROMを直接更新する
  `DQ9_Extended_v1.0_to_v1.0.5_<地域>.xdelta`、
  `DQ9_Extended_v1.0.1_to_v1.0.5_<地域>.xdelta`、
  `DQ9_Extended_v1.0.2_to_v1.0.5_<地域>.xdelta`、
  `DQ9_Extended_v1.0.3_to_v1.0.5_<地域>.xdelta`、
  `DQ9_Extended_v1.0.4_to_v1.0.5_<地域>.xdelta`。

### v1.0.4 — 修正とおまけ

> v1.0.3は完成度が足りませんでした。申し訳ありません。おわびとして、今回は特別に、修正に加えて新しい内容も入れました。

**修正**

- **戦闘のあとセントシュタインの宿屋でフリーズする** 不具合（クエスト125の終わり）を修正しました。v1.0.3では読み込み時に
  イベント用メモリを増やしていましたが、戦闘から戻ると元の大きさに戻っていました。今は 12 KB のまま保たれ、宿屋の
  イベントも元の内容に戻しました。
- カーソルがダムソやココに移ると **どうぐメニューで止まる** 不具合を修正しました。v1.0からあった不具合です。
- **ダムソとココが仲間のときの新しいクエスト**：ふたりがいるあいだは新しいクエストを受けられません。別れたあとに受けられます。

**おまけ**

- 新しいクエスト **188**。専用のキャラクターと場面があり、クエスト39のクリア後に受けられます。
- **2体の新しい伝説ボス**。宝の地図（Lv1〜99）、部屋、攻撃、落とすものも専用です。
- 6言語に対応。くわしくは（ネタバレ）：[GUIDE_SPOILERS](DOCUMENTATION/GUIDE_SPOILERS.md#日本語)。

**その他**

- 起動画面を v1.0.4 に更新しました。以前のバージョンのセーブデータはそのまま使えます。
- xdeltaパッチ：`DQ9_Extended_v1.0.4_<地域>.xdelta`（元のROMから）と、Extended のROMを直接更新する
  `DQ9_Extended_v1.0_to_v1.0.4_<地域>.xdelta`、
  `DQ9_Extended_v1.0.1_to_v1.0.4_<地域>.xdelta`、
  `DQ9_Extended_v1.0.2_to_v1.0.4_<地域>.xdelta`、
  `DQ9_Extended_v1.0.3_to_v1.0.4_<地域>.xdelta`。

### v1.0.3 — 修正とローカル通信プレイ

- レジェンドの宝を回収したあと、宝の地図のメニュー（回収した宝）で画面が赤や黒になる不具合を修正しました。
  レジェンドの報酬6種類が地図の情報に表示されるようになりました。
- クエスト125をルイーダに報告するとき（クエスト達成後、宿屋に戻ったとき）に画面が赤くなる・フリーズする不具合を
  修正しました。場所のイベント用メモリを 8 KB から 12 KB に増やしました。物語のこの時点では、Extended で宿屋に
  追加した内容に対して足りていませんでした。
- **DSi・3DS（DSiモード強制）**：nds-bootstrap での追加メモリ用モジュールの読み込みを修正しました（v1.0.2 では
  実機で読み込まれていませんでした）。Eel さんの New 3DS では、EUR のテスト版でフリーズが起きなくなりました。
  以前に報告されたフリーズがすべて解決したという意味ではありません。引き続きご報告をお待ちしています。
- **ローカル通信プレイ：ダムソとココの冒険**
  - 仲間にする前も後も、友だちが同じ世界にいても、あとから来ても遊べます。
  - 物語を進めるのはホストだけです（ダムソの誘い、墓の階段、真・ダークドレアムとの戦い、果実）。
  - ゲストはホストと一緒に場面を見て、ゲスト用のせりふがあります。
  - ホストの世界では、ゲスト自身の冒険がまだそこまで進んでいなくても、ホストと同じようにナザム村の池のそばに
    ダムソとココが見えます。
  - 負けたときは、ダムソとココが両方のプレイヤーのもとから去ります。
  - ホストの冒険でゲスト自身のセーブデータが変わることはありません。
- 起動画面を v1.0.3 に更新しました。以前のバージョンのセーブデータはそのまま使えます。
- xdeltaパッチ：`DQ9_Extended_v1.0.3_<地域>.xdelta`（元のROMから）と、Extended のROMを直接更新する
  `DQ9_Extended_v1.0_to_v1.0.3_<地域>.xdelta`、`DQ9_Extended_v1.0.1_to_v1.0.3_<地域>.xdelta`、
  `DQ9_Extended_v1.0.2_to_v1.0.3_<地域>.xdelta`。

### v1.0.2 — 白い画面

- **起動時の白い画面**（melonDS、Delta、DSモードの実機）を修正しました。追加のメモリーを使う前に、読み取ってよい
  メモリーかどうかを確認するようにしました。追加のメモリーがない場合は、v1.0.1の修正をすべて含んだうえでv1.0と同じように動きます。
- 内容は変わりません。v1.0とv1.0.1のセーブデータはそのまま使えます。
- 起動時の画像とアイコンをv1.0.2にしました。
- インストーラー：Extended v1.0／v1.0.1 のROMを直接アップデートできます。xdeltaパッチ
  `DQ9_Extended_v1.0.1_to_v1.0.2_<地域>.xdelta` と `DQ9_Extended_v1.0_to_v1.0.2_<地域>.xdelta`。

### v1.0.1 — 修正

- **伝説ボスの宝の地図：** 真エルギオス、真ガナサダイ、レオパルドの地図が手に入るようになりました。
  エルギオス、真エルギオス、ガナサダイ、真ガナサダイ、初代ドルマゲスの報酬を修正しました。
- **秘密の冒険：** ボスのイベントは部屋の横幅全体ではなく、階段の上でだけ始まるようになりました。
- **初代ドルマゲス：** 攻撃の余計なナイフの音を消しました。
- 宝の地図メニューの **黒い画面**（DSiモード（強制）のDSi・3DS）：追加のメモリーを使えるようにしました。
- ROMは **512MB** になりました。v1.0のセーブデータはそのまま使えます。
- 起動時の画像と、日本版の注意画面を新しくしました。
- インストーラー：Extended v1.0 のROMを直接アップデートできるようになりました（「アップデート」）。アップデート用のxdeltaパッチも追加しました。
- オンライン版インストーラー：RAMの少ない端末向けの **省メモリモード** を追加しました（時間がかかり、一時的に約600MBの空き容量が必要）。6言語に対応しています。

### v1.0 — 最初の公開版

- 新しい職業 **ゆうしゃ**（スーパースターの代わり）。スキル「えいゆう」、呪文、雷の特技、ひっさつわざ
  **ゆうしゃのさけび**。ゆうしゃのクエスト118〜120。
- **旅芸人** を見直し。**ゆうしゃの書**（ひっさつチャンス）と旅芸人の書物（ゴールドラッシュ）。
- **武器12種類**、**盾2種類**、**防具8種類**。**ブラックオーブ**、**ホワイトオーブ**、**純しんかのひせき**。
  新しい錬金レシピ。
- 宝の地図（レベル1〜99）付きの **伝説ボス6体**。
- **クエスト185〜187** と、新しいボスが登場する **秘密の冒険**。
- 元のゲームの **配信クエスト64個** を、通信やダウンロードなしで追加クエストとして遊べます。
- **ふくろの拡張**、新しいレシピに合わせた錬金レシピの一覧の拡張、スキルボーナスの修正。
- **北米版**・**欧州版**・**日本版**。テキストはゲームの **6言語** に翻訳。
- Windows版インストーラー、オンライン版インストーラー、xdeltaパッチ。

くわしくは [README](README_JP.md#3-v10の新要素) をご覧ください。
