// Textes de l'interface en français, anglais et japonais.
// Pour ajouter une phrase : une ligne par langue, avec la même clé.
using System.Collections.Generic;

namespace DQ9ExtendedPatcher
{
    public static class Textes
    {
        public static string Langue = "fr";

        static readonly Dictionary<string, string[]> T = new Dictionary<string, string[]>
        {
            // clé : { français, anglais, japonais }
            { "sous_titre", new[] { "Version {0} · installateur gratuit", "Version {0} · free installer", "バージョン {0} · 無料インストーラー" } },
            { "etape0", new[] { "Que veux-tu faire ?", "What do you want to do?", "どちらを行いますか？" } },
            { "mode_installer", new[] { "Nouvelle installation (ROM originale)", "New install (original ROM)", "新しくインストール（元のROM）" } },
            { "mode_maj", new[] { "Mettre à jour une ROM Extended v{0}", "Update an Extended v{0} ROM", "Extended v{0} のROMをアップデート" } },
            { "etape1", new[] { "1. Ta ROM originale de Dragon Quest IX", "1. Your original Dragon Quest IX ROM", "1. ドラゴンクエストIXの元のROM" } },
            { "etape1_maj", new[] { "1. Ta ROM Dragon Quest IX Extended v{0}", "1. Your Dragon Quest IX Extended v{0} ROM", "1. Dragon Quest IX Extended v{0} のROM" } },
            { "parcourir", new[] { "Parcourir…", "Browse…", "参照…" } },
            { "etape2", new[] { "2. Patch", "2. Patch", "2. パッチ" } },
            { "patch_attente", new[] { "Choisis d'abord ta ROM : le bon patch sera choisi automatiquement.", "Choose your ROM first: the right patch will be picked automatically.", "先にROMを選んでください。正しいパッチが自動で選ばれます。" } },
            { "patch_auto", new[] { "Patch intégré choisi automatiquement : {0}", "Built-in patch picked automatically: {0}", "内蔵パッチを自動で選択しました：{0}" } },
            { "patch_manuel", new[] { "Utiliser un autre fichier xdelta", "Use another xdelta file", "別のxdeltaファイルを使う" } },
            { "etape3", new[] { "3. Nom de ta sauvegarde (facultatif)", "3. Your save file name (optional)", "3. セーブデータの名前（任意）" } },
            { "aide3", new[] { "Ta sauvegarde s'appelle Damso.sav ? Écris Damso : la ROM s'appellera Damso.nds et ton émulateur retrouvera ta partie.", "Your save is called Damso.sav? Type Damso: the ROM will be named Damso.nds and your emulator will find your game.", "セーブが Damso.sav なら「Damso」と入力。ROMは Damso.nds になり、エミュレーターがセーブを見つけます。" } },
            { "etape4", new[] { "4. Dossier de destination", "4. Destination folder", "4. 保存先フォルダー" } },
            { "fichier_cree", new[] { "Fichier qui sera créé : {0}", "File that will be created: {0}", "作成されるファイル：{0}" } },
            { "convertir", new[] { "Convertir", "Convert", "変換" } },
            { "verif_rom", new[] { "Vérification de la ROM…", "Checking the ROM…", "ROMを確認中…" } },
            { "rom_ok", new[] { "ROM {0} reconnue : compatible ✔", "{0} ROM recognised: compatible ✔", "{0}版のROMを確認しました：対応しています ✔" } },
            { "rom_inconnue", new[] { "Ce fichier n'est pas une ROM de Dragon Quest IX reconnue.", "This file is not a recognised Dragon Quest IX ROM.", "このファイルは対応しているドラゴンクエストIXのROMではありません。" } },
            { "rom_differente", new[] { "ROM {0} détectée, mais ce n'est pas la ROM originale attendue (ROM modifiée, déjà patchée ou copie différente). Utilise une copie originale non modifiée ou ta ROM Extended v1.0 / v1.0.1 / v1.0.2 / v1.0.3 / v1.0.4 / v1.0.5 (JAP).", "{0} ROM detected, but it is not the expected original ROM (modified, already patched or a different copy). Use an unmodified original copy or your Extended v1.0 / v1.0.1 / v1.0.2 / v1.0.3 / v1.0.4 / v1.0.5 (JAP) ROM.", "{0}版のROMですが、必要な元のROMと一致しません（改造済み・パッチ済み・別のコピー）。改造していない元のROMか Extended v1.0 / v1.0.1 / v1.0.2 / v1.0.3 / v1.0.4 / v1.0.5 (JAP) のROMを使ってください。" } },
            { "rom_maj_ok", new[] { "ROM Extended v{1} {0} reconnue : mise à jour vers la v{2} ✔", "Extended v{1} {0} ROM recognised: update to v{2} ✔", "{0}版の Extended v{1} のROMを確認しました：v{2} にアップデートします ✔" } },
            { "err_mode_install", new[] { "Cette ROM est Dragon Quest IX Extended v{0} : choisis « Mettre à jour une ROM Extended v{0} ».", "This ROM is Dragon Quest IX Extended v{0}: choose \"Update an Extended v{0} ROM\".", "このROMは Dragon Quest IX Extended v{0} です。「Extended v{0} のROMをアップデート」を選んでください。" } },
            { "err_mode_maj", new[] { "Cette ROM n'est pas une ROM Extended v{0} non modifiée. Pour une ROM originale, choisis « Nouvelle installation ».", "This ROM is not an unmodified Extended v{0} ROM. For an original ROM, choose \"New install\".", "このROMは改造していない Extended v{0} のROMではありません。元のROMなら「新しくインストール」を選んでください。" } },
            { "err_mauvais_patch_maj", new[] { "Ce patch officiel met à jour la ROM Extended v{1} {0}. Il ne correspond pas à cette ROM. Aucun fichier n'a été créé.", "This official patch updates the {0} Extended v{1} ROM. It doesn't match this ROM. No file was created.", "この公式パッチは{0}の Extended v{1} のROM用です。このROMには使えません。ファイルは作成していません。" } },
            { "rom_deja", new[] { "Cette ROM est déjà Dragon Quest IX Extended {0}. Il n'y a rien à faire.", "This ROM is already Dragon Quest IX Extended {0}. There is nothing to do.", "このROMはすでに Dragon Quest IX Extended {0} です。何もする必要はありません。" } },
            { "region_USA", new[] { "USA (anglais, français, espagnol)", "USA (English, French, Spanish)", "北米版（英語・フランス語・スペイン語）" } },
            { "region_EUR", new[] { "Europe (anglais, français, allemand, espagnol, italien)", "Europe (English, French, German, Spanish, Italian)", "欧州版（英語・フランス語・ドイツ語・スペイン語・イタリア語）" } },
            { "region_JAP", new[] { "Japon (japonais)", "Japan (Japanese)", "日本版（日本語）" } },
            { "nom_USA", new[] { "USA", "USA", "北米版" } },
            { "nom_EUR", new[] { "européenne", "European", "欧州版" } },
            { "nom_JAP", new[] { "japonaise", "Japanese", "日本版" } },
            { "err_rom", new[] { "Choisis d'abord ta ROM originale.", "Choose your original ROM first.", "先に元のROMを選んでください。" } },
            { "err_rom_ko", new[] { "Cette ROM ne peut pas recevoir le patch intégré. Choisis une ROM originale non modifiée ou une ROM Extended v1.0 / v1.0.1 / v1.0.2 / v1.0.3 / v1.0.4 / v1.0.5 (JAP).", "This ROM can't take the built-in patch. Choose an unmodified original ROM or an Extended v1.0 / v1.0.1 / v1.0.2 / v1.0.3 / v1.0.4 / v1.0.5 (JAP) ROM.", "このROMには内蔵パッチを当てられません。改造していない元のROMか Extended v1.0 / v1.0.1 / v1.0.2 / v1.0.3 / v1.0.4 / v1.0.5 (JAP) のROMを選んでください。" } },
            { "err_patch", new[] { "Choisis un fichier xdelta.", "Choose an xdelta file.", "xdeltaファイルを選んでください。" } },
            { "err_nom", new[] { "Ce nom contient un caractère interdit : \\ / : * ? \" < > |", "This name contains a forbidden character: \\ / : * ? \" < > |", "名前に使えない文字があります：\\ / : * ? \" < > |" } },
            { "err_dossier", new[] { "Le dossier de destination n'existe pas.", "The destination folder doesn't exist.", "保存先フォルダーがありません。" } },
            { "err_existe", new[] { "Le fichier {0} existe déjà. Il n'a pas été remplacé. Choisis un autre nom ou un autre dossier.", "The file {0} already exists. It was not replaced. Choose another name or folder.", "{0} はすでにあります。上書きはしていません。別の名前かフォルダーを選んでください。" } },
            { "lecture", new[] { "Lecture des fichiers…", "Reading files…", "ファイルを読み込み中…" } },
            { "application", new[] { "Application du patch… {0} %", "Applying the patch… {0} %", "パッチを適用中… {0} %" } },
            { "verif_resultat", new[] { "Vérification du résultat…", "Checking the result…", "結果を確認中…" } },
            { "ecriture", new[] { "Écriture du fichier…", "Writing the file…", "ファイルを書き込み中…" } },
            { "succes", new[] { "Terminé ! ROM créée :\n{0}\n\nEmpreinte vérifiée : identique à la version officielle.", "Done! ROM created:\n{0}\n\nChecksum verified: identical to the official release.", "完了しました！作成したROM：\n{0}\n\nチェックサム確認済み：公式版と同じです。" } },
            { "succes_libre", new[] { "Terminé ! ROM créée :\n{0}\n\nCe résultat ne correspond à aucune version officielle connue (patch choisi à la main).", "Done! ROM created:\n{0}\n\nThis result doesn't match any known official release (manually chosen patch).", "完了しました！作成したROM：\n{0}\n\n手動で選んだパッチのため、公式版とは一致しません。" } },
            { "err_application", new[] { "Le patch n'a pas pu être appliqué : {0}\nVérifie que ce patch correspond bien à cette ROM.", "The patch could not be applied: {0}\nCheck that this patch matches this ROM.", "パッチを適用できませんでした：{0}\nパッチとROMが合っているか確認してください。" } },
            { "err_mauvais_patch", new[] { "Ce patch officiel est prévu pour la ROM originale {0}. Il ne correspond pas à cette ROM. Aucun fichier n'a été créé.", "This official patch is made for the original {0} ROM. It doesn't match this ROM. No file was created.", "この公式パッチは{0}の元のROM用です。このROMには使えません。ファイルは作成していません。" } },
            { "err_resultat", new[] { "Le résultat ne correspond pas à la version officielle. Aucun fichier n'a été créé.", "The result doesn't match the official release. No file was created.", "結果が公式版と一致しません。ファイルは作成していません。" } },
            { "err_memoire", new[] { "Pas assez de mémoire disponible. Ferme d'autres programmes et réessaie.", "Not enough memory. Close other programs and try again.", "メモリが足りません。ほかのプログラムを閉じてもう一度お試しください。" } },
            { "err_ecriture", new[] { "Impossible d'écrire le fichier : {0}", "Could not write the file: {0}", "ファイルを書き込めませんでした：{0}" } },
            { "pied", new[] { "Projet communautaire gratuit et non officiel. Tout se passe sur ton ordinateur : rien n'est envoyé sur Internet. La ROM que tu choisis et tes sauvegardes ne sont jamais modifiées.", "Free, unofficial community project. Everything happens on your computer: nothing is sent online. The ROM you choose and your saves are never modified.", "無料・非公式のファンプロジェクトです。処理はすべてお使いのPC内で行われ、インターネットには何も送信しません。選んだROMとセーブデータは変更されません。" } },
            { "choisir_rom", new[] { "Choisir la ROM", "Choose the ROM", "ROMを選ぶ" } },
            { "choisir_patch", new[] { "Choisir un patch xdelta", "Choose an xdelta patch", "xdeltaパッチを選ぶ" } },
            { "choisir_dossier", new[] { "Choisir le dossier où créer la ROM", "Choose the folder for the new ROM", "ROMを作成するフォルダーを選ぶ" } },
            { "filtre_rom", new[] { "ROM Nintendo DS (*.nds)|*.nds|Tous les fichiers|*.*", "Nintendo DS ROM (*.nds)|*.nds|All files|*.*", "ニンテンドーDS ROM (*.nds)|*.nds|すべてのファイル|*.*" } },
            { "filtre_patch", new[] { "Patch xdelta (*.xdelta;*.vcdiff)|*.xdelta;*.vcdiff|Tous les fichiers|*.*", "xdelta patch (*.xdelta;*.vcdiff)|*.xdelta;*.vcdiff|All files|*.*", "xdeltaパッチ (*.xdelta;*.vcdiff)|*.xdelta;*.vcdiff|すべてのファイル|*.*" } },
            { "titre_erreur", new[] { "Erreur", "Error", "エラー" } },
            { "titre_succes", new[] { "Réussite", "Success", "成功" } },
        };

        public static string Get(string cle)
        {
            int i = Langue == "en" ? 1 : Langue == "ja" ? 2 : 0;
            string[] v;
            return T.TryGetValue(cle, out v) ? v[i] : cle;
        }

        public static string Get(string cle, params object[] args)
        {
            return string.Format(Get(cle), args);
        }
    }
}
