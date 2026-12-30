/* Installateur en ligne, mode faible mémoire (page faible-memoire.html).
 * Même manifeste, même reconnaissance des ROM et même vérification du résultat que le mode standard,
 * mais la ROM est traitée bloc par bloc (faible_worker.js) : plus lent, beaucoup moins de mémoire.
 */
(function () {
	'use strict';

	// Une ligne par phrase : français, anglais, japonais, allemand, espagnol, italien.
	var TEXTES = {
		titre_mode: ["Mode faible mémoire", "Low-memory mode", "省メモリモード", "Modus für wenig Arbeitsspeicher", "Modo de poca memoria", "Modalità a bassa memoria"],
		sous_titre: ["Version {0} · mode faible mémoire, pour les petits appareils", "Version {0} · low-memory mode, for small devices", "バージョン {0} · 省メモリモード（小さな端末向け）", "Version {0} · Modus für wenig Arbeitsspeicher, für kleine Geräte", "Versión {0} · modo de poca memoria, para dispositivos pequeños", "Versione {0} · modalità a bassa memoria, per dispositivi piccoli"],
		explication: ["Ce mode est recommandé pour les appareils qui ont peu de mémoire (RAM). Il traite la ROM par petits blocs et écrit le résultat directement dans le stockage de l'appareil : il utilise beaucoup moins de mémoire, mais la conversion prend plus de temps (plusieurs minutes sur un téléphone). Il faut environ 600 Mo d'espace de stockage temporaire (libéré ensuite avec le bouton prévu, ou à ta prochaine visite). Le résultat est exactement la même ROM qu'avec le mode standard.", "This mode is recommended for devices with little memory (RAM). It processes the ROM in small blocks and writes the result straight to the device's storage: it uses much less memory, but the conversion takes longer (several minutes on a phone). You need about 600 MB of temporary storage space (freed afterwards with the button, or on your next visit). The result is exactly the same ROM as with the standard mode.", "メモリ（RAM）の少ない端末におすすめのモードです。ROMを小さなブロックごとに処理し、結果を端末のストレージに直接書き込みます。メモリの使用量はずっと少なくなりますが、変換に時間がかかります（スマートフォンでは数分）。一時的に約600MBの空き容量が必要です（あとでボタンを押すか、次に開いたときに解放されます）。できるROMは通常モードとまったく同じです。", "Dieser Modus wird für Geräte mit wenig Arbeitsspeicher (RAM) empfohlen. Er verarbeitet die ROM in kleinen Blöcken und schreibt das Ergebnis direkt in den Speicher des Geräts: Er braucht viel weniger Arbeitsspeicher, die Umwandlung dauert aber länger (mehrere Minuten auf einem Handy). Es werden etwa 600 MB freier, vorübergehend genutzter Speicherplatz benötigt (danach über die Schaltfläche oder beim nächsten Besuch wieder freigegeben). Das Ergebnis ist genau dieselbe ROM wie im Standardmodus.", "Este modo se recomienda para dispositivos con poca memoria (RAM). Procesa la ROM en bloques pequeños y escribe el resultado directamente en el almacenamiento del dispositivo: usa mucha menos memoria, pero la conversión tarda más (varios minutos en un teléfono). Se necesitan unos 600 MB de espacio de almacenamiento temporal (se liberan después con el botón o en tu próxima visita). El resultado es exactamente la misma ROM que con el modo estándar.", "Questa modalità è consigliata per i dispositivi con poca memoria (RAM). Elabora la ROM a piccoli blocchi e scrive il risultato direttamente nella memoria di archiviazione del dispositivo: usa molta meno RAM, ma la conversione richiede più tempo (diversi minuti su un telefono). Servono circa 600 MB di spazio di archiviazione temporaneo (liberato poi con l'apposito pulsante o alla visita successiva). Il risultato è esattamente la stessa ROM della modalità standard."],
		lien_standard: ["← Revenir au mode standard", "← Back to the standard mode", "← 通常モードに戻る", "← Zurück zum Standardmodus", "← Volver al modo estándar", "← Torna alla modalità standard"],
		etape0: ["Que veux-tu faire ?", "What do you want to do?", "どちらを行いますか？", "Was möchtest du tun?", "¿Qué quieres hacer?", "Cosa vuoi fare?"],
		mode_installer: ["Nouvelle installation (ROM originale)", "New install (original ROM)", "新しくインストール（元のROM）", "Neue Installation (Original-ROM)", "Nueva instalación (ROM original)", "Nuova installazione (ROM originale)"],
		mode_maj: ["Mettre à jour une ROM Extended v{0}", "Update an Extended v{0} ROM", "Extended v{0} のROMをアップデート", "Eine Extended-v{0}-ROM aktualisieren", "Actualizar una ROM Extended v{0}", "Aggiornare una ROM Extended v{0}"],
		etape1: ["1. Ta ROM originale de Dragon Quest IX", "1. Your original Dragon Quest IX ROM", "1. ドラゴンクエストIXの元のROM", "1. Deine Original-ROM von Dragon Quest IX", "1. Tu ROM original de Dragon Quest IX", "1. La tua ROM originale di Dragon Quest IX"],
		etape1_maj: ["1. Ta ROM Dragon Quest IX Extended v{0}", "1. Your Dragon Quest IX Extended v{0} ROM", "1. Dragon Quest IX Extended v{0} のROM", "1. Deine ROM Dragon Quest IX Extended v{0}", "1. Tu ROM Dragon Quest IX Extended v{0}", "1. La tua ROM Dragon Quest IX Extended v{0}"],
		parcourir: ["Parcourir…", "Browse…", "参照…", "Durchsuchen…", "Examinar…", "Sfoglia…"],
		etape2: ["2. Nom de ta sauvegarde (facultatif)", "2. Your save file name (optional)", "2. セーブデータの名前（任意）", "2. Name deines Spielstands (optional)", "2. Nombre de tu partida guardada (opcional)", "2. Nome del tuo salvataggio (facoltativo)"],
		aide2: ["Ta sauvegarde s'appelle Damso.sav ? Écris Damso : la ROM s'appellera Damso.nds et ton émulateur retrouvera ta partie.", "Your save is called Damso.sav? Type Damso: the ROM will be named Damso.nds and your emulator will find your game.", "セーブが Damso.sav なら「Damso」と入力。ROMは Damso.nds になり、エミュレーターがセーブを見つけます。", "Dein Spielstand heißt Damso.sav? Gib Damso ein: Die ROM heißt dann Damso.nds und dein Emulator findet deinen Spielstand.", "¿Tu partida se llama Damso.sav? Escribe Damso: la ROM se llamará Damso.nds y tu emulador encontrará tu partida.", "Il tuo salvataggio si chiama Damso.sav? Scrivi Damso: la ROM si chiamerà Damso.nds e il tuo emulatore ritroverà la partita."],
		fichier_cree: ["Fichier qui sera créé : {0}", "File that will be created: {0}", "作成されるファイル：{0}", "Datei, die erstellt wird: {0}", "Archivo que se creará: {0}", "File che verrà creato: {0}"],
		patch_auto: ["Patch choisi automatiquement : {0}", "Patch picked automatically: {0}", "自動で選んだパッチ：{0}", "Automatisch gewählter Patch: {0}", "Parche elegido automáticamente: {0}", "Patch scelta automaticamente: {0}"],
		convertir: ["Convertir", "Convert", "変換", "Umwandeln", "Convertir", "Converti"],
		verif_rom: ["Vérification de la ROM… {0} %", "Checking the ROM… {0} %", "ROMを確認中… {0} %", "ROM wird geprüft… {0} %", "Comprobando la ROM… {0} %", "Verifica della ROM… {0} %"],
		rom_ok: ["ROM {0} reconnue : compatible ✔ — {1}", "{0} ROM recognised: compatible ✔ — {1}", "{0}のROMを確認しました：対応しています ✔ — {1}", "{0}ROM erkannt: kompatibel ✔ — {1}", "ROM {0} reconocida: compatible ✔ — {1}", "ROM {0} riconosciuta: compatibile ✔ — {1}"],
		rom_maj_ok: ["ROM Extended v{1} {0} reconnue : mise à jour vers la v{2} ✔ — {3}", "Extended v{1} {0} ROM recognised: update to v{2} ✔ — {3}", "{0}の Extended v{1} のROMを確認しました：v{2} にアップデートします ✔ — {3}", "Extended-v{1}-{0}ROM erkannt: Aktualisierung auf v{2} ✔ — {3}", "ROM Extended v{1} {0} reconocida: actualización a la v{2} ✔ — {3}", "ROM Extended v{1} {0} riconosciuta: aggiornamento alla v{2} ✔ — {3}"],
		rom_inconnue: ["Ce fichier n'est pas une ROM de Dragon Quest IX reconnue.", "This file is not a recognised Dragon Quest IX ROM.", "このファイルは対応しているドラゴンクエストIXのROMではありません。", "Diese Datei ist keine erkannte ROM von Dragon Quest IX.", "Este archivo no es una ROM de Dragon Quest IX reconocida.", "Questo file non è una ROM di Dragon Quest IX riconosciuta."],
		rom_differente: ["ROM {0} détectée, mais ce n'est pas la ROM originale attendue (ROM modifiée, déjà patchée ou copie différente). Utilise une copie originale non modifiée ou ta ROM Extended v1.0 / v1.0.1 / v1.0.2 / v1.0.3 / v1.0.4 / v1.0.5 (JAP).", "{0} ROM detected, but it is not the expected original ROM (modified, already patched or a different copy). Use an unmodified original copy or your Extended v1.0 / v1.0.1 / v1.0.2 / v1.0.3 / v1.0.4 / v1.0.5 (JAP) ROM.", "{0}のROMですが、必要な元のROMと一致しません（改造済み・パッチ済み・別のコピー）。改造していない元のROMか Extended v1.0 / v1.0.1 / v1.0.2 / v1.0.3 / v1.0.4 / v1.0.5 (JAP) のROMを使ってください。", "{0}ROM erkannt, aber es ist nicht die erwartete Original-ROM (verändert, bereits gepatcht oder eine andere Kopie). Verwende eine unveränderte Originalkopie oder deine Extended-v1.0/v1.0.1/v1.0.2/v1.0.3/v1.0.4/v1.0.5 (JAP)-ROM.", "ROM {0} detectada, pero no es la ROM original esperada (modificada, ya parcheada o una copia distinta). Usa una copia original sin modificar o tu ROM Extended v1.0 / v1.0.1 / v1.0.2 / v1.0.3 / v1.0.4 / v1.0.5 (JAP).", "ROM {0} rilevata, ma non è la ROM originale prevista (modificata, già patchata o una copia diversa). Usa una copia originale non modificata o la tua ROM Extended v1.0 / v1.0.1 / v1.0.2 / v1.0.3 / v1.0.4 / v1.0.5 (JAP)."],
		rom_deja: ["Cette ROM est déjà Dragon Quest IX Extended v{0}. Il n'y a rien à faire.", "This ROM is already Dragon Quest IX Extended v{0}. There is nothing to do.", "このROMはすでに Dragon Quest IX Extended v{0} です。何もする必要はありません。", "Diese ROM ist bereits Dragon Quest IX Extended v{0}. Es ist nichts zu tun.", "Esta ROM ya es Dragon Quest IX Extended v{0}. No hay nada que hacer.", "Questa ROM è già Dragon Quest IX Extended v{0}. Non c'è niente da fare."],
		region_USA: ["USA (anglais, français, espagnol)", "USA (English, French, Spanish)", "北米版（英語・フランス語・スペイン語）", "USA (Englisch, Französisch, Spanisch)", "EE. UU. (inglés, francés, español)", "USA (inglese, francese, spagnolo)"],
		region_EUR: ["Europe (anglais, français, allemand, espagnol, italien)", "Europe (English, French, German, Spanish, Italian)", "欧州版（英語・フランス語・ドイツ語・スペイン語・イタリア語）", "Europa (Englisch, Französisch, Deutsch, Spanisch, Italienisch)", "Europa (inglés, francés, alemán, español, italiano)", "Europa (inglese, francese, tedesco, spagnolo, italiano)"],
		region_JAP: ["Japon (japonais)", "Japan (Japanese)", "日本版（日本語）", "Japan (Japanisch)", "Japón (japonés)", "Giappone (giapponese)"],
		nom_USA: ["USA", "USA", "北米版", "USA-", "de EE. UU.", "USA"],
		nom_EUR: ["européenne", "European", "欧州版", "Europa-", "europea", "europea"],
		nom_JAP: ["japonaise", "Japanese", "日本版", "Japan-", "japonesa", "giapponese"],
		err_rom: ["Choisis d'abord ta ROM.", "Choose your ROM first.", "先にROMを選んでください。", "Wähle zuerst deine ROM.", "Elige primero tu ROM.", "Scegli prima la tua ROM."],
		err_rom_ko: ["Cette ROM ne peut pas recevoir le patch automatique. Choisis une ROM originale non modifiée ou une ROM Extended v1.0 / v1.0.1 / v1.0.2 / v1.0.3 / v1.0.4 / v1.0.5 (JAP).", "This ROM can't take the automatic patch. Choose an unmodified original ROM or an Extended v1.0 / v1.0.1 / v1.0.2 / v1.0.3 / v1.0.4 / v1.0.5 (JAP) ROM.", "このROMには自動パッチを当てられません。改造していない元のROMか Extended v1.0 / v1.0.1 / v1.0.2 / v1.0.3 / v1.0.4 / v1.0.5 (JAP) のROMを選んでください。", "Auf diese ROM kann der automatische Patch nicht angewendet werden. Wähle eine unveränderte Original-ROM oder eine Extended-v1.0/v1.0.1/v1.0.2/v1.0.3/v1.0.4/v1.0.5 (JAP)-ROM.", "A esta ROM no se le puede aplicar el parche automático. Elige una ROM original sin modificar o una ROM Extended v1.0 / v1.0.1 / v1.0.2 / v1.0.3 / v1.0.4 / v1.0.5 (JAP).", "A questa ROM non si può applicare la patch automatica. Scegli una ROM originale non modificata o una ROM Extended v1.0 / v1.0.1 / v1.0.2 / v1.0.3 / v1.0.4 / v1.0.5 (JAP)."],
		err_mode_install: ["Cette ROM est Dragon Quest IX Extended v{0} : choisis « Mettre à jour une ROM Extended v{0} ».", "This ROM is Dragon Quest IX Extended v{0}: choose \"Update an Extended v{0} ROM\".", "このROMは Dragon Quest IX Extended v{0} です。「Extended v{0} のROMをアップデート」を選んでください。", "Diese ROM ist Dragon Quest IX Extended v{0}: Wähle „Eine Extended-v{0}-ROM aktualisieren“.", "Esta ROM es Dragon Quest IX Extended v{0}: elige «Actualizar una ROM Extended v{0}».", "Questa ROM è Dragon Quest IX Extended v{0}: scegli «Aggiornare una ROM Extended v{0}»."],
		err_mode_maj: ["Cette ROM n'est pas une ROM Extended v{0} non modifiée. Pour une ROM originale, choisis « Nouvelle installation ».", "This ROM is not an unmodified Extended v{0} ROM. For an original ROM, choose \"New install\".", "このROMは改造していない Extended v{0} のROMではありません。元のROMなら「新しくインストール」を選んでください。", "Diese ROM ist keine unveränderte Extended-v{0}-ROM. Für eine Original-ROM wähle „Neue Installation“.", "Esta ROM no es una ROM Extended v{0} sin modificar. Para una ROM original, elige «Nueva instalación».", "Questa ROM non è una ROM Extended v{0} non modificata. Per una ROM originale, scegli «Nuova installazione»."],
		err_nom: ["Ce nom contient un caractère interdit : \\ / : * ? \" < > |", "This name contains a forbidden character: \\ / : * ? \" < > |", "名前に使えない文字があります：\\ / : * ? \" < > |", "Dieser Name enthält ein unzulässiges Zeichen: \\ / : * ? \" < > |", "Este nombre contiene un carácter no permitido: \\ / : * ? \" < > |", "Questo nome contiene un carattere non consentito: \\ / : * ? \" < > |"],
		err_telechargement: ["Le patch n'a pas pu être téléchargé. Vérifie ta connexion et réessaie.", "The patch could not be downloaded. Check your connection and try again.", "パッチをダウンロードできませんでした。接続を確認してもう一度お試しください。", "Der Patch konnte nicht heruntergeladen werden. Prüfe deine Verbindung und versuche es erneut.", "No se pudo descargar el parche. Comprueba tu conexión e inténtalo de nuevo.", "Non è stato possibile scaricare la patch. Controlla la connessione e riprova."],
		err_patch_abime: ["Le patch téléchargé est abîmé. Recharge la page et réessaie.", "The downloaded patch is damaged. Reload the page and try again.", "ダウンロードしたパッチが壊れています。ページを再読み込みしてもう一度お試しください。", "Der heruntergeladene Patch ist beschädigt. Lade die Seite neu und versuche es erneut.", "El parche descargado está dañado. Recarga la página e inténtalo de nuevo.", "La patch scaricata è danneggiata. Ricarica la pagina e riprova."],
		err_application: ["Le patch n'a pas pu être appliqué : {0}", "The patch could not be applied: {0}", "パッチを適用できませんでした：{0}", "Der Patch konnte nicht angewendet werden: {0}", "No se pudo aplicar el parche: {0}", "Non è stato possibile applicare la patch: {0}"],
		err_resultat: ["Le résultat ne correspond pas à la version officielle. Rien n'a été téléchargé.", "The result doesn't match the official release. Nothing was downloaded.", "結果が公式版と一致しません。何もダウンロードしていません。", "Das Ergebnis stimmt nicht mit der offiziellen Version überein. Es wurde nichts heruntergeladen.", "El resultado no coincide con la versión oficial. No se ha descargado nada.", "Il risultato non corrisponde alla versione ufficiale. Non è stato scaricato nulla."],
		err_espace: ["Pas assez d'espace de stockage disponible pour ce site (il faut environ 600 Mo). Libère de la place et réessaie.", "Not enough storage space available for this site (about 600 MB needed). Free up some space and try again.", "このサイトで使えるストレージの空き容量が足りません（約600MB必要）。空きを作ってからもう一度お試しください。", "Für diese Seite ist nicht genug Speicherplatz frei (etwa 600 MB nötig). Schaffe Platz und versuche es erneut.", "No hay suficiente espacio de almacenamiento disponible para este sitio (se necesitan unos 600 MB). Libera espacio e inténtalo de nuevo.", "Non c'è abbastanza spazio di archiviazione disponibile per questo sito (servono circa 600 MB). Libera spazio e riprova."],
		err_navigateur: ["Ton navigateur ne permet pas ce mode (lecture de fichiers par morceaux impossible). Mets-le à jour ou utilise le mode standard.", "Your browser doesn't support this mode (it can't read files in pieces). Update it or use the standard mode.", "お使いのブラウザはこのモードに対応していません（ファイルを分割して読めません）。更新するか通常モードをお使いください。", "Dein Browser unterstützt diesen Modus nicht (Dateien können nicht stückweise gelesen werden). Aktualisiere ihn oder nutze den Standardmodus.", "Tu navegador no admite este modo (no puede leer archivos por partes). Actualízalo o usa el modo estándar.", "Il tuo browser non supporta questa modalità (non riesce a leggere i file a pezzi). Aggiornalo o usa la modalità standard."],
		err_memoire: ["Le navigateur a manqué de mémoire ou s'est interrompu. Ferme d'autres onglets et applications, puis réessaie.", "The browser ran out of memory or stopped. Close other tabs and apps, then try again.", "ブラウザのメモリが足りないか、処理が止まりました。ほかのタブやアプリを閉じてもう一度お試しください。", "Dem Browser ist der Speicher ausgegangen oder er wurde unterbrochen. Schließe andere Tabs und Apps und versuche es erneut.", "El navegador se quedó sin memoria o se detuvo. Cierra otras pestañas y aplicaciones e inténtalo de nuevo.", "Il browser ha esaurito la memoria o si è interrotto. Chiudi altre schede e app, poi riprova."],
		lecture: ["Préparation…", "Preparing…", "準備中…", "Vorbereitung…", "Preparando…", "Preparazione…"],
		telechargement: ["Téléchargement du patch… {0} %", "Downloading the patch… {0} %", "パッチをダウンロード中… {0} %", "Patch wird heruntergeladen… {0} %", "Descargando el parche… {0} %", "Download della patch… {0} %"],
		application: ["Application du patch, bloc par bloc… {0} % (ne ferme pas la page)", "Applying the patch, block by block… {0} % (don't close the page)", "ブロックごとにパッチを適用中… {0} %（ページを閉じないでください）", "Patch wird Block für Block angewendet… {0} % (Seite nicht schließen)", "Aplicando el parche bloque a bloque… {0} % (no cierres la página)", "Applicazione della patch blocco per blocco… {0} % (non chiudere la pagina)"],
		succes: ["Terminé ! Empreinte vérifiée : identique à la version officielle. Le téléchargement de {0} a commencé.", "Done! Checksum verified: identical to the official release. {0} is downloading.", "完了しました！チェックサム確認済み：公式版と同じです。{0} のダウンロードを開始しました。", "Fertig! Prüfsumme bestätigt: identisch mit der offiziellen Version. Der Download von {0} hat begonnen.", "¡Listo! Suma de comprobación verificada: idéntica a la versión oficial. La descarga de {0} ha comenzado.", "Fatto! Checksum verificato: identico alla versione ufficiale. Il download di {0} è iniziato."],
		succes_memoire: ["(La ROM a été gardée par le navigateur au lieu du stockage : ce navigateur ne permet pas l'écriture directe.)", "(The browser kept the ROM itself instead of using storage: this browser can't write files directly.)", "（このブラウザは直接書き込みに対応していないため、ROMはブラウザが保持しています。）", "(Der Browser hat die ROM selbst behalten statt den Speicher zu nutzen: Dieser Browser kann Dateien nicht direkt schreiben.)", "(El navegador ha guardado la ROM él mismo en lugar de usar el almacenamiento: este navegador no puede escribir archivos directamente.)", "(Il browser ha tenuto la ROM in memoria invece di usare l'archiviazione: questo browser non può scrivere file direttamente.)"],
		liberer: ["Téléchargement terminé ? Libérer les 512 Mo utilisés par le navigateur", "Download finished? Free the 512 MB used by the browser", "ダウンロードが終わったら：ブラウザが使っている512MBを解放する", "Download fertig? Die vom Browser belegten 512 MB freigeben", "¿Descarga terminada? Liberar los 512 MB que usa el navegador", "Download finito? Libera i 512 MB usati dal browser"],
		libere: ["Espace libéré. La ROM téléchargée n'est pas touchée.", "Space freed. The downloaded ROM is not affected.", "空き容量を解放しました。ダウンロードしたROMはそのままです。", "Speicher freigegeben. Die heruntergeladene ROM bleibt unberührt.", "Espacio liberado. La ROM descargada no se ve afectada.", "Spazio liberato. La ROM scaricata non viene toccata."],
		telecharger: ["Télécharger {0} à nouveau", "Download {0} again", "{0} をもう一度ダウンロード", "{0} erneut herunterladen", "Descargar {0} de nuevo", "Scarica di nuovo {0}"],
		pied: ["Projet communautaire gratuit et non officiel. Tout se passe dans ton navigateur : ta ROM et tes sauvegardes ne sont jamais envoyées sur Internet, et ta ROM n'est jamais modifiée.", "Free, unofficial community project. Everything happens in your browser: your ROM and saves are never sent online, and your ROM is never modified.", "無料・非公式のファンプロジェクトです。処理はすべてブラウザ内で行われ、ROMやセーブデータがインターネットに送られることはなく、ROMが変更されることもありません。", "Kostenloses, inoffizielles Community-Projekt. Alles passiert in deinem Browser: Deine ROM und deine Spielstände werden nie ins Internet gesendet, und deine ROM wird nie verändert.", "Proyecto comunitario gratuito y no oficial. Todo ocurre en tu navegador: tu ROM y tus partidas nunca se envían a Internet, y tu ROM nunca se modifica.", "Progetto comunitario gratuito e non ufficiale. Tutto avviene nel tuo browser: la tua ROM e i tuoi salvataggi non vengono mai inviati su Internet e la tua ROM non viene mai modificata."],
		lien_projet: ["Page du projet sur GitHub", "Project page on GitHub", "GitHubのプロジェクトページ", "Projektseite auf GitHub", "Página del proyecto en GitHub", "Pagina del progetto su GitHub"]
	};
	var LANGUES = ['fr', 'en', 'ja', 'de', 'es', 'it'], EXTENSIONS_SAUVEGARDE = ['.sav', '.dsv', '.nds', '.srm', '.dss', '.duc', '.bak', '.sv'];
	var NOM_OPFS = 'dq9x_conversion.nds', ESPACE = 600 * 1048576;
	var langue = 'fr', manifeste = null, occupe = false, lienBlob = null;
	var fichier = null, region = null, romOriginale = false, romDeja = false, romAncienne = false, romLue = false, pcRom = 0;

	function t(cle) {
		var v = TEXTES[cle] ? TEXTES[cle][LANGUES.indexOf(langue)] : cle;
		for (var i = 1; i < arguments.length; i++) v = v.split('{' + (i - 1) + '}').join(arguments[i]);
		return v;
	}
	function $(id) { return document.getElementById(id); }

	/* ---- cœur ---- */
	function reconnaitre(code, hash) {   // même règle que le mode standard
		var r = { region: null, originale: false, deja: false, ancienne: false };
		manifeste.regions.forEach(function (reg) {
			if (r.originale || r.deja || r.ancienne) return;
			var maj = listeMaj(reg).filter(function (u) { return u.source_sha256 === hash; })[0];
			if (maj) reg.mise_a_jour = maj;   // source reconnue : son patch sera utilisé
			if (reg.code === code || reg.original_sha256 === hash || reg.final_sha256 === hash || maj) {
				r.region = reg; r.originale = reg.original_sha256 === hash; r.deja = reg.final_sha256 === hash; r.ancienne = !!maj;
			}
		});
		return r;
	}
	function listeMaj(reg) {
		return reg.mises_a_jour || (reg.mise_a_jour ? [reg.mise_a_jour] : []);
	}
	function version(reg) { return (reg && reg.version) || (manifeste ? manifeste.version : ''); }   // une région peut avoir sa propre version
	function versionAffichee() {   // « 1.0.5 (JAP : 1.0.5a) »
		if (!manifeste) return '';
		var v = manifeste.regions.filter(function (r) { return version(r) !== manifeste.version; }).map(function (r) { return r.id + ' : ' + r.version; });
		return manifeste.version + (v.length ? ' (' + v.join(', ') + ')' : '');
	}
	function majDepuis() {
		// versions acceptées pour la mise à jour, forme courte : « 1.0 / v1.0.1 / … / v1.0.5 (JAP) » (le texte ajoute le premier « v » ; région indiquée si toutes n'acceptent pas cette version)
		var v = [], ids = {};
		if (manifeste) manifeste.regions.forEach(function (reg) {
			listeMaj(reg).forEach(function (u) { var c = u.depuis.split(' ')[0]; if (v.indexOf(c) < 0) { v.push(c); ids[c] = []; } ids[c].push(reg.id); });
		});
		v = v.map(function (c) { return ids[c].length < manifeste.regions.length ? c + ' (' + ids[c].join(', ') + ')' : c; });
		return v.length ? v.join(' / v') : null;
	}
	function nomSortie(saisie, defaut) {
		var nom = (saisie || '').trim();
		if (!nom) return defaut;
		if (/[\\/:*?"<>|\u0000-\u001f]/.test(nom)) return null;
		var p = nom.lastIndexOf('.');
		if (p > 0 && EXTENSIONS_SAUVEGARDE.indexOf(nom.slice(p).toLowerCase()) >= 0) nom = nom.slice(0, p);
		nom = nom.replace(/[. ]+$/, '');
		return nom ? nom + '.nds' : null;
	}
	function travail(message, transfert, progres) {   // un fil par tâche, arrêté ensuite (la mémoire est rendue)
		return new Promise(function (ok, ko) {
			var w = new Worker('patcher/faible_worker.js');
			w.onmessage = function (e) {
				var d = e.data;
				if (d.type === 'progres') { if (progres) progres(d.pc); return; }
				w.terminate();
				if (d.type === 'erreur') { var err = new Error(d.message); err.vcdiff = d.vcdiff; err.nom = d.nom; ko(err); } else ok(d);
			};
			w.onerror = function (e) { w.terminate(); ko(new Error('memoire')); };
			w.postMessage(message, transfert || []);
		});
	}
	function analyser(f, progres) { return travail({ type: 'analyser', fichier: f }, null, progres); }
	function sha256Patch(buf) {
		if (window.crypto && crypto.subtle) return crypto.subtle.digest('SHA-256', buf).then(function (h) {
			return Array.prototype.map.call(new Uint8Array(h), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
		});
		var h = new FaibleMemoire.Sha256(); h.ajouter(new Uint8Array(buf)); return Promise.resolve(h.finir());
	}
	function telechargerPatch(chemin, progres) {
		return fetch(chemin, { cache: 'no-cache' }).then(function (rep) {
			if (!rep.ok) throw new Error('telechargement');
			var total = +rep.headers.get('Content-Length') || 0;
			if (!rep.body || !rep.body.getReader || !total) return rep.arrayBuffer();
			var lecteur = rep.body.getReader(), out = new Uint8Array(total), recu = 0;
			function suite() {
				return lecteur.read().then(function (r) {
					if (r.done) return recu === total ? out.buffer : out.slice(0, recu).buffer;
					if (recu + r.value.length > out.length) { var n = new Uint8Array(recu + r.value.length); n.set(out.subarray(0, recu)); out = n; }
					out.set(r.value, recu); recu += r.value.length;
					progres(Math.min(100, Math.round(recu * 100 / total)));
					return suite();
				});
			}
			return suite();
		}, function () { throw new Error('telechargement'); });
	}
	function opfs() { return navigator.storage && navigator.storage.getDirectory ? navigator.storage.getDirectory() : Promise.reject(new Error('opfs')); }
	function nettoyer() {   // retire une ROM produite lors d'une visite précédente
		return opfs().then(function (d) { return d.removeEntry(NOM_OPFS); }).catch(function () {});
	}
	function espaceSuffisant() {
		if (!navigator.storage || !navigator.storage.estimate) return Promise.resolve(true);
		return navigator.storage.estimate().then(function (e) { return !e.quota || (e.quota - (e.usage || 0)) >= ESPACE; }, function () { return true; });
	}
	function convertirFichier(f, chemin, sha256Patch_, finalSha, progres) {
		return nettoyer().then(espaceSuffisant).then(function (ok) {
			if (!ok) throw new Error('espace');
			return telechargerPatch(chemin, function (pc) { progres('telechargement', pc); });
		}).then(function (p) {
			return sha256Patch(p).then(function (h) { if (h !== sha256Patch_) throw new Error('abime'); return p; });
		}).then(function (p) {
			return travail({ type: 'convertir', fichier: f, patch: p }, [p], function (pc) { progres('application', pc); });
		}).then(function (r) {
			if (r.sha256 !== finalSha) { nettoyer(); throw new Error('resultat'); }
			if (!r.opfs) return { blob: r.blob, opfs: false };
			return opfs().then(function (d) { return d.getFileHandle(r.nom); }).then(function (h) { return h.getFile(); })
				.then(function (file) { return { blob: file, opfs: true }; });
		});
	}
	window.DQ9X_FAIBLE = { reconnaitre: reconnaitre, analyser: analyser, convertirFichier: convertirFichier, nettoyer: nettoyer,
		charger: function (m) { manifeste = m; } };

	/* ---- interface ---- */
	function etat(id, texte, classe) { var e = $(id); e.textContent = texte; e.className = 'etat' + (classe ? ' ' + classe : ''); }
	function barre(pc) { $('barre').className = ''; $('barre').style.width = pc + '%'; }
	function traduire() {
		document.documentElement.lang = langue;
		Array.prototype.forEach.call(document.querySelectorAll('[data-t]'), function (e) {
			e.textContent = t(e.getAttribute('data-t'), versionAffichee());
		});
		Array.prototype.forEach.call(document.querySelectorAll('[data-langue]'), function (b) {
			b.className = b.getAttribute('data-langue') === langue ? 'actif' : '';
		});
		var depuis = majDepuis();
		$('mode-maj').disabled = !depuis || occupe;
		$('texte-mode-maj').textContent = t('mode_maj', depuis || '');
		$('etape1').textContent = $('mode-maj').checked ? t('etape1_maj', depuis) : t('etape1');
		majRom(); majFichier();
	}
	function majRom() {
		if (!fichier) { etat('etat-rom', ''); $('patch-auto').textContent = ''; return; }
		if (!romLue) { etat('etat-rom', t('verif_rom', pcRom)); return; }
		if (!region) { etat('etat-rom', t('rom_inconnue'), 'erreur'); $('patch-auto').textContent = ''; return; }
		$('patch-auto').textContent = t('patch_auto', ($('mode-maj').checked && region.mise_a_jour ? region.mise_a_jour.patch : region.patch).split('/').pop());
		if (romAncienne) etat('etat-rom', t('rom_maj_ok', t('nom_' + region.id), region.mise_a_jour.depuis, version(region), t('region_' + region.id)), 'ok');
		else if (romOriginale) etat('etat-rom', t('rom_ok', t('nom_' + region.id), t('region_' + region.id)), 'ok');
		else if (romDeja) etat('etat-rom', t('rom_deja', version(region)), 'erreur');
		else etat('etat-rom', t('rom_differente', t('nom_' + region.id)), 'erreur');
	}
	function nomActuel() { return nomSortie($('nom').value, region ? region.sortie : 'DQ9_Extended_v' + (manifeste ? manifeste.version : '') + '.nds'); }
	function majFichier() {
		var n = nomActuel(), e = $('fichier-cree');
		e.textContent = n ? t('fichier_cree', n) : t('err_nom');
		e.style.color = n ? '' : 'var(--rouge)';
	}
	function occuper(oui) {
		occupe = oui;
		['convertir', 'rom', 'nom', 'mode-installer'].forEach(function (id) { $(id).disabled = oui; });
		$('mode-maj').disabled = oui || !majDepuis();
	}
	function erreur(texte) { barre(0); etat('etat', texte, 'erreur'); occuper(false); }

	function choisirRom() {
		var f = $('rom').files[0];
		if (!f) return;
		if (!window.Worker || !f.slice) { etat('etat-rom', t('err_navigateur'), 'erreur'); return; }
		fichier = f; romLue = false; region = null; romOriginale = romDeja = romAncienne = false; pcRom = 0;
		$('nom-rom').textContent = f.name;
		occuper(true); majRom();
		analyser(f, function (pc) { pcRom = pc; majRom(); }).then(function (a) {
			var r = reconnaitre(a.code, a.sha256);
			romLue = true; region = r.region; romOriginale = r.originale; romDeja = r.deja; romAncienne = r.ancienne;
			if (romAncienne) $('mode-maj').checked = true; else if (romOriginale) $('mode-installer').checked = true;
			occuper(false); traduire();
		}, function () { occuper(false); fichier = null; etat('etat-rom', t('err_navigateur'), 'erreur'); });
	}

	function convertir() {
		if (occupe) return;
		var nom = nomActuel(), maj = $('mode-maj').checked;
		$('telecharger').hidden = true; $('liberer').hidden = true;
		if (!fichier || !romLue) return erreur(t('err_rom'));
		if (maj && !romAncienne) return erreur(t('err_mode_maj', majDepuis()));
		if (!maj && romAncienne) return erreur(t('err_mode_install', region.mise_a_jour.depuis));
		if (!region || !(maj ? romAncienne : romOriginale)) return erreur(t('err_rom_ko'));
		if (!nom) return erreur(t('err_nom'));
		var source = maj ? region.mise_a_jour : region;
		occuper(true); etat('etat', t('lecture')); barre(2);
		convertirFichier(fichier, source.patch, source.patch_sha256, region.final_sha256, function (etape, pc) {
			if (etape === 'telechargement') { etat('etat', t('telechargement', pc)); barre(2 + pc * 0.08); }
			else { etat('etat', t('application', pc)); barre(10 + pc * 0.9); }
		}).then(function (r) {
			if (lienBlob) URL.revokeObjectURL(lienBlob);
			lienBlob = URL.createObjectURL(r.blob);
			var a = $('telecharger');
			a.href = lienBlob; a.download = nom; a.textContent = t('telecharger', nom); a.hidden = false;
			a.click();
			barre(100);
			etat('etat', t('succes', nom) + (r.opfs ? '' : ' ' + t('succes_memoire')), 'ok');
			$('liberer').hidden = !r.opfs;
			occuper(false);
		}).catch(function (e) {
			var m = String(e && e.message || e);
			if (m === 'telechargement') erreur(t('err_telechargement'));
			else if (m === 'abime') erreur(t('err_patch_abime'));
			else if (m === 'resultat') erreur(t('err_resultat'));
			else if (m === 'espace' || m === 'stockage' || (e && e.nom === 'QuotaExceededError')) erreur(t('err_espace'));
			else if (e && e.vcdiff) erreur(t('err_application', m));
			else erreur(t('err_memoire'));
		});
	}

	function demarrer() {
		if (!$('convertir')) return;
		var nav = (navigator.language || 'fr').slice(0, 2);
		langue = LANGUES.indexOf(nav) >= 0 ? nav : 'en';
		Array.prototype.forEach.call(document.querySelectorAll('[data-langue]'), function (b) {
			b.onclick = function () { langue = b.getAttribute('data-langue'); traduire(); };
		});
		$('rom').onchange = choisirRom;
		$('nom').oninput = majFichier;
		$('mode-installer').onchange = $('mode-maj').onchange = traduire;
		$('convertir').onclick = convertir;
		$('liberer').onclick = function () {
			if (lienBlob) { URL.revokeObjectURL(lienBlob); lienBlob = null; }
			$('telecharger').hidden = true; $('liberer').hidden = true;
			nettoyer().then(function () { etat('etat', t('libere'), 'ok'); });
		};
		occuper(true);
		nettoyer();
		fetch('patcher/manifest.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (m) {
			manifeste = m; occuper(false); traduire();
		}, function () { traduire(); etat('etat', t('err_telechargement'), 'erreur'); });
		traduire();
	}
	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer); else demarrer();
})();
