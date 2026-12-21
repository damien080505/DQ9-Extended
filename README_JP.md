[Français](README.md) | [English](README_EN.md) | **日本語**

# Dragon Quest IX Extended — v1.0.3

[![Dragon Quest IX Extended 公式Discord](https://img.shields.io/badge/Discord-%E5%85%AC%E5%BC%8F%E3%82%B5%E3%83%BC%E3%83%90%E3%83%BC%E3%81%AB%E5%8F%82%E5%8A%A0-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/S7nBwAnvgp)

![Dragon Quest IX Extended](IMAGES/banniere_v1.0.3.webp)

**Dragon Quest IX Extended** は、ニンテンドーDS『ドラゴンクエストIX 星空の守り人』の無料改造（MOD）です。
クリア後のやりこみ要素を追加します：新しい職業、新しい装備、6体の伝説ボス、新しいクエスト、そして秘密の冒険。
本編のストーリーは変わりません。

**北米版**・**欧州版**・**日本版**のROMに対応し、ゲームの**6言語**すべてで遊べます。

> 無料・非公式のファンプロジェクトです。スクウェア・エニックス、レベルファイブ、任天堂とは関係ありません。
> ゲームのファイルは配布していません。ご自身でお持ちのゲームのデータをお使いください。

> **v1.0.3の内容：** レジェンドの宝を回収したあと宝の地図のメニューで画面が **赤や黒** になる不具合と、**クエスト125の報告時に画面が赤くなる・フリーズする** 不具合を修正し、**DSi・3DS**（DSiモード強制）での追加メモリ用モジュールの読み込みを修正し、**ダムソとココの冒険をローカル通信プレイ** で遊べるようにしました。**v1.0.1・v1.0.2からの内容：** melonDS、Delta、DSモードで起動時に白い画面のまま進まない問題、伝説ボスの宝の地図と報酬、秘密の冒険のイベント、初代ドルマゲスの攻撃の余計な音を修正しました。ROMは512MBです。以前のバージョンのセーブデータはそのまま使えます。v1.0をお持ちの方は [v1.0からのアップデート](#v10からのアップデート) をご覧ください。v1.0.1・v1.0.2をお持ちの方は [v1.0.1・v1.0.2のROMのアップデート](#v101v102のromのアップデート) をご覧ください。くわしくは [CHANGELOG](CHANGELOG.md#日本語)。

## 目次

1. [ダウンロードとインストール](#1-ダウンロードとインストール)
2. [どのROMを使う？](#2-どのromを使う)
3. [v1.0の新要素](#3-v10の新要素)
4. [実機・エミュレーターで遊ぶ](#4-実機エミュレーターで遊ぶ)
5. [セーブデータを引き継ぐ](#5-セーブデータを引き継ぐ)
6. [動作確認済みの環境](#6-動作確認済みの環境)
7. [既知の問題](#7-既知の問題)
8. [よくある質問](#8-よくある質問)
9. [不具合・翻訳ミスの報告](#9-不具合翻訳ミスの報告)
10. [更新履歴・クレジット・連絡先](#10-更新履歴クレジット連絡先)
11. [ネタバレ：秘密の冒険](#11-ネタバレ秘密の冒険)

## 1. ダウンロードとインストール

4つの方法から選べます。元のROMからでも Extended v1.0／v1.0.1／v1.0.2 のROMからでも、どの方法でもまったく同じROMができます。

| 方法 | おすすめ | リンク |
|---|---|---|
| **1. Windows版インストーラー** | PCでいちばん簡単 | [DQ9 Extended Patcher.exe](INSTALLATEUR/DQ9%20Extended%20Patcher.exe) |
| **2. オンライン版インストーラー** | インストール不要、パソコンで使える | [damien080505.github.io/DQ9-Extended](https://damien080505.github.io/DQ9-Extended/) |
| **3. オンライン版インストーラー（省メモリ）** | スマートフォン、タブレット、RAMの少ない端末（時間がかかります） | [省メモリモード](https://damien080505.github.io/DQ9-Extended/faible-memoire.html) |
| **4. xdeltaパッチ** | 慣れている方向け | 元のROM用：[USA](PATCHS/DQ9_Extended_v1.0.3_USA.xdelta) · [EUR](PATCHS/DQ9_Extended_v1.0.3_EUR.xdelta) · [JAP](PATCHS/DQ9_Extended_v1.0.3_JAP.xdelta)<br>v1.0のROMのアップデート用：[USA](PATCHS/DQ9_Extended_v1.0_to_v1.0.3_USA.xdelta) · [EUR](PATCHS/DQ9_Extended_v1.0_to_v1.0.3_EUR.xdelta) · [JAP](PATCHS/DQ9_Extended_v1.0_to_v1.0.3_JAP.xdelta)<br>v1.0.1のROMのアップデート用：[USA](PATCHS/DQ9_Extended_v1.0.1_to_v1.0.3_USA.xdelta) · [EUR](PATCHS/DQ9_Extended_v1.0.1_to_v1.0.3_EUR.xdelta) · [JAP](PATCHS/DQ9_Extended_v1.0.1_to_v1.0.3_JAP.xdelta)<br>v1.0.2のROMのアップデート用：[USA](PATCHS/DQ9_Extended_v1.0.2_to_v1.0.3_USA.xdelta) · [EUR](PATCHS/DQ9_Extended_v1.0.2_to_v1.0.3_EUR.xdelta) · [JAP](PATCHS/DQ9_Extended_v1.0.2_to_v1.0.3_JAP.xdelta) |

すべてのファイルは [Releases](https://github.com/damien080505/DQ9-Extended/releases) ページにもあります。

### 方法1：Windows版インストーラー

1. `DQ9 Extended Patcher.exe` をダウンロードします（インストール不要、そのまま起動できます）。
2. **参照** をクリックして、元のROM、またはアップデートする Extended v1.0／v1.0.1／v1.0.2 のROMを選びます。地域と、
   **新しくインストール**／**アップデート** の選択は自動で判別されます。
3. *（任意）* セーブデータの名前を入力します。例：セーブが `Damso.sav` なら `Damso` と入力。
   ROMは `Damso.nds` という名前になり、エミュレーターがセーブを見つけます。
4. ROMを作成するフォルダーを選び、**変換** をクリックします。

インストーラーは変換の前後でROMを確認します。選んだROMやセーブデータを変更することはなく、既存のファイルを上書きする
こともありません。インターネットには何も送信しません。表示言語：フランス語・英語・日本語。

「WindowsによってPCが保護されました」と表示されたら、**詳細情報** → **実行** をクリックしてください。
署名のない小さなプログラムでは、いつもこの表示が出ます。

### 方法2：オンライン版インストーラー

1. [damien080505.github.io/DQ9-Extended](https://damien080505.github.io/DQ9-Extended/) を開きます。
2. 元のROM（または Extended v1.0／v1.0.1／v1.0.2 のROM）を選び、必要ならセーブデータの名前を入力して、**変換** をクリックします。
3. ROMが自動でダウンロードされます。もう一度ダウンロードするボタンもあります。

処理はすべてブラウザ内で行われ、ROMがインターネットに送られることはありません。最新のブラウザと約3GBの空き
メモリが必要です（ROMは512MBです）。古いスマートフォンでは失敗することがあります。その場合はパソコンをお使いください。

### 方法3：オンライン版インストーラー（省メモリ）

[省メモリモードを開く](https://damien080505.github.io/DQ9-Extended/faible-memoire.html)（オンライン版インストーラーのページ下部にもリンクがあります）：
- メモリ（RAM）の少ない端末（スマートフォン、タブレットなど）におすすめです。
- 変換にかなり時間がかかることがあります（数分）。
- 一時的に **約600MBの空き容量** が必要です（ダウンロード後に解放されます）。
- できるROMは通常モードとまったく同じで、同じ方法で確認されます。

### 方法4：xdeltaパッチ

お使いの地域のパッチを、元のROMに当ててください（アップデート用パッチは Extended v1.0／v1.0.1／v1.0.2 のROMに当てます）。ツールは xdelta3、Delta Patcher、
[Rom Patcher JS](https://www.marcrobledo.com/RomPatcher.js/) など、お好きなものでかまいません。

```
xdelta3 -d -s "元のROM.nds" DQ9_Extended_v1.0.3_JAP.xdelta DQ9_Extended_v1.0.3_JAP.nds
```

完成したROMのチェックサムを [CHECKSUMS.txt](CHECKSUMS.txt) と比べてください。

### v1.0からのアップデート

- 改造していない **Extended v1.0** のROMを、Windows版またはオンライン版のインストーラーで開いてください。
  **Extended v1.0 / v1.0.1 / v1.0.2 のROMをアップデート** が自動で選ばれます。xdeltaの場合は
  `DQ9_Extended_v1.0_to_v1.0.3_<地域>.xdelta` を使います。
- 元のROMからでもかまいません。結果はまったく同じです。
- **v1.0のセーブデータはそのまま使えます。** 新しいROMにセーブデータと同じ名前を付けてください（インストーラーの
  手順3）。インストーラーはファイルを上書きしません。同じフォルダーに同じ名前のv1.0のROMがある場合は、別のフォルダー
  を選び、古いROMはご自身で置き換えてください。
- DSi・3DSでは **DSiモード（強制）** の設定のままにしてください（4章）。念のため、先にセーブデータをコピーしておいてください。

### v1.0.1・v1.0.2のROMのアップデート

- 改造していない **Extended v1.0.1** または **v1.0.2** のROMを、Windows版またはオンライン版のインストーラーで開いて
  ください。アップデートが自動で選ばれます。xdeltaの場合は `DQ9_Extended_v1.0.1_to_v1.0.3_<地域>.xdelta` または
  `DQ9_Extended_v1.0.2_to_v1.0.3_<地域>.xdelta` を使います。
- **セーブデータはそのまま使えます。** ROMの名前については上と同じです。

### インストール解説動画

フランス語・英語・日本語のインストール解説動画を準備中です。公開したら、ここに追加します。

## 2. どのROMを使う？

**改造していない元の**『ドラゴンクエストIX』のROMが必要です。インストーラーが自動で確認します。

| 地域 | 元のROM | ゲームの言語 | パッチ |
|---|---|---|---|
| 北米版 | Dragon Quest IX - Sentinels of the Starry Skies (USA) (En,Fr,Es) | 英語・フランス語・スペイン語 | `DQ9_Extended_v1.0.3_USA.xdelta` |
| 欧州版 | Dragon Quest IX - Sentinels of the Starry Skies (Europe) (En,Fr,De,Es,It) | 英語・フランス語・ドイツ語・スペイン語・イタリア語 | `DQ9_Extended_v1.0.3_EUR.xdelta` |
| 日本版 | Dragon Quest IX - Hoshizora no Mamoribito (Japan) | 日本語 | `DQ9_Extended_v1.0.3_JAP.xdelta` |

元のROMと完成したROMのチェックサムは [CHECKSUMS.txt](CHECKSUMS.txt) にあります。

**言語の切り替え：** ゲームは本体の言語設定で表示されます。エミュレーターでは仮想本体の言語を変えて
（DeSmuME：**Config > Firmware Settings > Language**）、ゲームを再起動してください。

## 3. v1.0の新要素

Extendedで追加したテキストは、すべてゲームの6言語に翻訳されています。

### 新しい職業：ゆうしゃ

![ゆうしゃ](IMAGES/vocation_heros_jp.png)

- **ゆうしゃ** がスーパースターの代わりに登場します。剣・扇・弓・盾を装備できます。
- 専用スキル：**えいゆう**。
- 回復・炎・爆発の呪文と、雷の特技：**デイン**、**ライデイン**、**ギガデイン**、**ジゴデイン**。
- ひっさつわざ **ゆうしゃのさけび** で、仲間全員の攻撃力と守備力が上がります。
- ストーリークリア後、クエスト118 **ひかりのたんじょう** で転職できるようになります。
- クエスト118〜120はゆうしゃのクエストになります。依頼人はグビアナの **サルバリータ** です。

### 見直された職業

- **旅芸人**：スーパースターのみりょくを受けつぎ、レベル58で強力な風の呪文を覚えます。スキル構成も新しくなりました（みりょく+100 など）。
- **ゆうしゃの書**：持っているだけで、どの職業でも **ひっさつチャンス** が使えます。MP56で、2回に1回の確率で
  ひっさつわざが使えるようになります。
- **旅芸人の書物**：いつもの特技の代わりに **ゴールドラッシュ** が使えます。

### 新しい装備

![装備](IMAGES/equipement_jp_1.png) ![装備](IMAGES/equipement_jp_2.png)

- **赤い星5つの武器 12種類**（武器の種類ごとに1つ）：きせきのダガー、てんかいのつるぎ、極グリンガムのムチ、
  えいちの杖、げんそうのやり、てんらいのこん、せいうんブーメラン、りゅうおうのツメ、しんのおうぎ、
  にっしょくのオノ、ぎんがくだき、てんくうの弓。
- **盾 2種類**：じごくの盾、てんごくの盾。
- **防具 8種類**：しきのぼうし、まじんのかぶと、ぜんちのローブ、しんぴのよろい、きょしょうのこて、
  むげんのズボン、てんいのサンダル、でんせつのブーツ。
- それぞれに名前、説明文、能力値、専用の色があります。

### 新しいアイテムと錬金

- **ブラックオーブ**、**ホワイトオーブ**、**純しんかのひせき**：貴重な錬金素材です。
- **新しい錬金レシピ**。すべて錬金レシピの一覧にのります（[レシピの一覧](DOCUMENTATION/RECETTES_ALCHIMIE.md#日本語)）。

### 6体の伝説ボス

![伝説ボス](IMAGES/boss_legacy.png)

- **エルギオス**、**真エルギオス**、**ガナサダイ**、**真ガナサダイ**、**初代ドルマゲス**、**レオパルド**。
- それぞれに伝説の宝の地図（レベル1〜99）と、戦闘前のセリフがあります。
- レベルが上がるほど、行動回数が増え、使う技も変わります。

![宝の地図](IMAGES/cartes_legacy_fr.png) ![ボスのセリフ](IMAGES/boss_dialogue_fr.png)

![初代ドルマゲスとの戦闘](IMAGES/combat_dhoulmagus_original_fr.png)

（この2枚はフランス語版の画面です。）

### 新しいクエスト

- **185 ふしぎなそうぞうしゃ**、**186 ココのコレクション**、**187 ココのゲームのでんち**。
- 最初のクエストは、クエスト39のあとにウォルロ村に現れます。
- **元のゲームの配信クエスト64個がすべて遊べます。** 通信やダウンロードは不要で、いつもの条件を満たすと
  自然に現れます。配信されたときと同じく、追加クエストとして表示されます。

### 遊びやすさと修正

- **ふくろの拡張**：どうぐ 200（元は152）、だいじなもの 110（94）、武器 304（272）、盾 64（48）、
  腕 96（80）。増えた分もセーブに記録されます。
- **錬金レシピ**：レシピをたくさん覚えると元のゲームが止まる不具合を修正しました。
- **スキル**：各スキルの能力ボーナスを正しく読むようになりました。
- **かぶりもの**：しきのぼうし・まじんのかぶとをかぶったときの髪型を修正しました。
- **起動画面**：起動時に、QRコード付きの紹介画面が出ます。

### そして秘密の冒険……

いくつかのクエストのあと、2人のキャラクターが新しい冒険と新しいボスに案内してくれます。
くわしくは [ネタバレ](#11-ネタバレ秘密の冒険) をご覧ください。

## 4. 実機・エミュレーターで遊ぶ

完成したROMは、ふつうのニンテンドーDSのROMと同じように使えます。機器ごとの手順は
[インストールガイド](DOCUMENTATION/JP/INSTALL_GUIDE_JP.md) をご覧ください。

- **PC**：DeSmuME または melonDS で、完成したROMを開きます。
- **Android**：DraStic または melonDS。ROMをスマートフォンにコピーして開きます。
- **iPhone・iPad**：Delta。ROMをiPhoneにコピーし、Delta の **+** ボタンで追加します。
- **DSi・3DS**：TWiLight Menu++ を **DSiモード（強制）** に設定して使います（必須、下記参照）。
- **DS・DS Lite**：まだ対応していません（下記参照）。

### TWiLight Menu++ の設定（DSi・3DS）

Extended は元のゲームより多くのメモリーを使います。DSiモード（強制）にしないと、メニュー（Xボタン）が止まったり、
「Heap Allocation Error」の画面が出たりすることがあります。DSiモード（強制）では、ゲームが使えるメモリーが 4 MB 増えます。

1. ROMをゲーム用フォルダー（例：`roms/nds`）にコピーし、セーブデータを同じ場所の `saves` フォルダーに、同じ名前で置きます。
2. TWiLight Menu++ でゲームを **起動せずに選び**、**Y** を押すと、ゲームの設定が開きます。
3. **Run in** の設定を **DSi mode (Forced)** にします。
4. 設定を閉じてから、ゲームを起動します。この設定はこのゲーム用に保存されます。

### DS・DS Lite

まだ対応していません。これらの本体には DSiモードがなく、起動ツールを使うと Extended のメモリーが足りません。
メニューが止まることがあります。今後のバージョンで対応を検討しています。

## 5. セーブデータを引き継ぐ

『ドラゴンクエストIX』の冒険の続きを、Extendedで遊べます。

1. **セーブデータのコピーを作って**、別の場所に保管します。
2. セーブデータと **同じ名前** でROMを作ります。例：`Damso.sav` → インストーラーに `Damso` と入力 →
   `Damso.nds`。
3. エミュレーターや TWiLight Menu++ がゲームを読み込む場所にROMを置いて起動すれば、冒険の続きから遊べます。

スーパースターのキャラクターはゆうしゃになります。どうぐ、地図、クエスト、レベルはそのまま引き継がれます。Extendedで遊んだセーブを元のゲームに戻すことは想定していません。コピーを残しておいてください。
エミュレーターごとの説明：[インストールガイド](DOCUMENTATION/JP/INSTALL_GUIDE_JP.md#セーブデータを引き継ぐ)。
Delta（iPhone・iPad）では方法が異なります。同じガイドで説明しています。

## 6. 動作確認済みの環境

| 内容 | 環境 | 結果 |
|---|---|---|
| ゲーム全体（北米版・欧州版・日本版、v1.0） | Windows版 DeSmuME | 作者が確認済み |
| v1.0.1の修正（北米版） | Windows版 DeSmuME | 作者が確認済み |
| v1.0.1 | Windows版 melonDS、iPhoneの Delta | 起動時に **白い画面**（プレイヤーからの報告、melonDSで再現）。DeSmuME と Manic EMU（DeSmuMEエンジン）では動作 |
| v1.0.2（北米版・欧州版・日本版） | Windows版 melonDS 1.1（DSモード） | タイトル画面まで起動（技術的な確認）。プレイはまだ |
| v1.0.1（欧州版・日本版） | Windows版 DeSmuME | 技術的な確認（起動、v1.0のセーブデータ、メニュー、日本版で伝説ボスの地図の入手）と作者による簡単なテスト（欧州版）。通しプレイは未実施 |
| v1.0.3（北米版・欧州版・日本版） | Windows版 melonDS 1.1（DSモード） | 起動、メニュー。欧州版と日本版で、ダムソとココの冒険を2人のローカル通信プレイで確認（仲間にする、場面、戦闘、果実）。作者が確認済み |
| v1.0.3、ローカル通信プレイ（欧州版） | DSi LL（ホスト）と3DS（ゲスト）、TWiLight Menu++ の **DSiモード（強制）** | ダムソとココの冒険を2人で果実まで通してプレイ（ボスを弱くしたテスト版）。作者が確認済み |
| v1.0.3（欧州版） | New 3DS、TWiLight Menu++ のDSiモード（強制） | EUR のテスト版で、Eel さんはフリーズを確認していません |
| Windows版インストーラー（3地域、元のROM、Extended v1.0、v1.0.1、v1.0.2 から） | Windows 11 | 完成版と同じROM（SHA-256一致）、選んだROMは変更なし |
| オンライン版インストーラー（3地域、元のROM、Extended v1.0、v1.0.1 から） | Windows 11 の Microsoft Edge | 完成版と同じROM（SHA-256一致） |
| 省メモリモード（3地域、元のROMと Extended v1.0 から、v1.0.1のアップデート） | Windows 11 の Microsoft Edge | 完成版と同じROM（SHA-256一致）。ブラウザの最大プロセスは約130〜280MB（通常モードは約1GB） |
| xdeltaパッチ（3地域、インストールと3種類のアップデート） | xdelta3 | 完成版と同じROM（SHA-256一致） |
| 実機：欧州版ROM（v1.0） | DSi LL、TWiLight Menu++ v27.23.0（nds-bootstrap v2.15.0）、**DSiモード（強制）** | 約1時間のプレイ（クエスト、ボス、メニュー）で問題なし、作者が確認済み |
| iPhoneでのプレイ：欧州版ROM（v1.0） | Delta | 問題なし、作者が確認済み |

**v1.0.3で確認するもの：** Delta、DeSmuME、Manic EMU での通しプレイ、実機での北米版・日本版ROM、DraStic、
Androidスマートフォン、iPhone・iPad（通常モードと省メモリモード）、Firefox、Safari。

**現在は非対応：** DS・DS Lite、DSモードまたは通常のDSiモードの TWiLight Menu++。
動作報告をお待ちしています。

## 7. 既知の問題

- ゆうしゃの新しい特技のアニメーションの一部は、今後のバージョンで改善します。
- ダムソとココが去ったあと、エリアを出て戻ると、宮殿のモンスターが再び現れます（以前のバージョンで報告。v1.0.3では未確認）。
- 確認はしていますが、翻訳ミスが残っている可能性があります。

最新の一覧：[KNOWN_ISSUES.md](KNOWN_ISSUES.md)。

## 8. よくある質問

**無料ですか？** はい、完全に無料です。Extendedは無料・非公式のファンプロジェクトです。

**ROMはどこで手に入りますか？** ここではゲームのファイルを配布していません。ご自身のゲームのデータをお使いください。

**「ROMが一致しません」と表示されます。** 改造済み・パッチ済み、または別のコピーのROMです。上の表にある、改造して
いない元のROMが必要です。

**冒険の続きが出てきません。** ROMとセーブデータは、同じ場所に同じ名前で置く必要があります。
[セーブデータを引き継ぐ](#5-セーブデータを引き継ぐ) をご覧ください。

**ドイツ語・スペイン語・イタリア語で遊ぶには？** 欧州版のROMを使い、本体の言語を変えてください。

**ツールでxdeltaパッチが当たりません。** お使いの地域のパッチと、元のROMを使っているか確認してください。
それでもだめなら、Windows版かオンライン版のインストーラーをお使いください。

**ウイルス対策ソフトがインストーラーを止めます。** 署名のない小さなプログラムのためです。ソースコードは
[INSTALLATEUR/sources](INSTALLATEUR/sources) にあります。オンライン版のインストーラーも使えます。

## 9. 不具合・翻訳ミスの報告

不具合は [Issues](https://github.com/damien080505/DQ9-Extended/issues/new/choose) ページから報告してください。
入力フォーム（バージョン、地域、言語、本体またはエミュレーター、手順、スクリーンショット）があります。

翻訳の間違い、誤字、おかしな文、枠からはみ出る文字を見つけたら、お使いの言語で気軽にご連絡ください：

- 🇫🇷 **Français** : Tu as trouvé une erreur de traduction, une faute ou un problème d'affichage ? Écris-moi en français, je corrigerai.
- 🇬🇧 **English**: Found a translation error, a typo or a display problem? Write to me in English and I'll fix it.
- 🇯🇵 **日本語**：翻訳の間違い、誤字、表示の不具合を見つけたら、日本語で気軽にご連絡ください。修正します。
- 🇩🇪 **Deutsch**: Du hast einen Übersetzungsfehler, einen Tippfehler oder ein Anzeigeproblem gefunden? Schreib mir auf Deutsch, ich korrigiere es.
- 🇪🇸 **Español**: ¿Has encontrado un error de traducción, una errata o un problema de visualización? Escríbeme en español y lo corregiré.
- 🇮🇹 **Italiano**: Hai trovato un errore di traduzione, un refuso o un problema di visualizzazione? Scrivimi in italiano e lo correggerò.

連絡先：[GitHub Issues](https://github.com/damien080505/DQ9-Extended/issues) · Discord **NowL_Damso** ·
TikTok [@dragonquestextended](https://www.tiktok.com/@dragonquestextended)

## 10. 更新履歴・クレジット・連絡先

- [CHANGELOG.md](CHANGELOG.md)：更新履歴
- [KNOWN_ISSUES.md](KNOWN_ISSUES.md)：既知の問題
- [CREDITS.md](CREDITS.md)：クレジットとライセンス
- [CHECKSUMS.txt](CHECKSUMS.txt)：ファイルのチェックサム

**作者：NowL Damso（Damsss）**

| SNS | リンク |
|---|---|
| TikTok | [@dragonquestextended](https://www.tiktok.com/@dragonquestextended) |
| TikTok（サブ） | [@damsss089](https://www.tiktok.com/@damsss089) |
| YouTube | [@dragonquestprojet](https://www.youtube.com/@dragonquestprojet) |
| Discord | NowL_Damso |
| GitHub | [damien080505/DQ9-Extended](https://github.com/damien080505/DQ9-Extended) |

「ドラゴンクエスト」はスクウェア・エニックスの商標です。Extendedは無料・非公式のファンプロジェクトで、
『ドラゴンクエストIX』の権利者とは関係ありません。ROMは含まれておらず、販売もしていません。

## 11. ネタバレ：秘密の冒険

<details>
<summary><b>ネタバレを表示</b>（ダムソとココの冒険、真ダークドレアム、ピンクの果実）</summary>

**ゲームの流れに沿った完全ガイド**（新要素の場所・時期・手に入れ方、伝説ボスの地図と落とすもの、秘密の冒険の手順）：
[GUIDE_SPOILERS](DOCUMENTATION/GUIDE_SPOILERS.md#日本語)。

### ダムソとココの冒険

- **ダムソ** と **ココ** は、クエスト185〜187に登場する新しいキャラクターです。
- クエスト **183** と **187** をクリアしたら、**ナザム村** のダムソに話しかけましょう。クエスト183は元のゲームの
  配信クエストのひとつで、Extendedではそのまま受けられます。
- **ひとり、またはふたり** で話しかけると、ダムソとココが仲間になります。ダムソは賢者Lv99（転生10回）、
  ココはバトルマスターLv99（転生5回）です。
- ふたりは **ガナン帝国城の北にある大きな墓** へ案内してくれます。
- 全滅すると、ふたりはナザム村に戻ります。もう一度話しかければ大丈夫です。

### 真ダークドレアム

- 大きな墓の前で、新しいボス **真ダークドレアム** が待っています。専用のセリフ、3つの形態、勝利のシーンがあります。

### ピンクの果実

- 勝利すると、墓の前に **ピンクの果実**（千年の果実）が現れます。
- ダムソとココは別れを告げて、パーティーを離れます。そのあと **ドミールの里** で会えます。

</details>
