/* Mode faible mémoire : tout le travail lourd, dans un fil séparé.
 * La ROM choisie est lue par morceaux (jamais entière en mémoire, jamais modifiée).
 * La ROM produite est écrite bloc par bloc dans l'espace de fichiers privé du navigateur (OPFS), sur le stockage
 * de l'appareil, puis proposée au téléchargement. Sans OPFS, les blocs sont confiés au navigateur sous forme de
 * Blob (il peut alors les garder en mémoire : le gain est moindre).
 */
importScripts('faible_coeur.js');
var FM = self.FaibleMemoire, NOM_OPFS = 'dq9x_conversion.nds', MORCEAU = 4 << 20;

function lire(fichier, pos, n) {
	return new Uint8Array(new FileReaderSync().readAsArrayBuffer(fichier.slice(pos, pos + n)));
}

function analyser(fichier) {
	var code = '', h = new FM.Sha256(), dernier = -1;
	if (fichier.size >= 16) code = String.fromCharCode.apply(null, lire(fichier, 12, 4));
	for (var pos = 0; pos < fichier.size; pos += MORCEAU) {
		h.ajouter(lire(fichier, pos, Math.min(MORCEAU, fichier.size - pos)));
		var pc = Math.floor((pos + MORCEAU) * 100 / fichier.size);
		if (pc !== dernier) { postMessage({ type: 'progres', etape: 'analyse', pc: Math.min(100, pc) }); dernier = pc; }
	}
	return { code: code, sha256: h.finir() };
}

async function sortieOPFS(taille) {
	if (!self.navigator || !navigator.storage || !navigator.storage.getDirectory) return null;
	try {
		var dossier = await navigator.storage.getDirectory();
		var fh = await dossier.getFileHandle(NOM_OPFS, { create: true });
		if (!fh.createSyncAccessHandle) return null;
		var acces = await fh.createSyncAccessHandle();
		acces.truncate(0);
		return acces;
	} catch (e) { return null; }
}

async function convertir(d) {
	var source = new FM.SourceParPages(d.fichier.size, function (pos, n) { return lire(d.fichier, pos, n); }, 1 << 20, 16);
	var patch = new Uint8Array(d.patch), h = new FM.Sha256();
	var acces = await sortieOPFS(), morceaux = acces ? null : [];
	var total = FM.appliquerParBlocs(patch, source, function (bloc, pos) {
		h.ajouter(bloc);
		if (acces) {
			var ecrit = acces.write(bloc, { at: pos });
			if (ecrit !== bloc.length) throw new Error('stockage');
		} else morceaux.push(new Blob([bloc.slice()]));
	}, function (pc) { postMessage({ type: 'progres', etape: 'application', pc: pc }); });
	patch = d.patch = null;
	var res = { type: 'fini', sha256: h.finir(), taille: total, opfs: !!acces, nom: NOM_OPFS };
	if (acces) { acces.flush(); acces.close(); }
	else res.blob = new Blob(morceaux, { type: 'application/octet-stream' });
	return res;
}

onmessage = function (e) {
	var d = e.data;
	Promise.resolve().then(function () {
		if (d.type === 'analyser') return Object.assign({ type: 'analyse' }, analyser(d.fichier));
		if (d.type === 'convertir') return convertir(d);
	}).then(function (r) { postMessage(r); }, function (err) {
		postMessage({ type: 'erreur', message: String(err && err.message || err), vcdiff: !!(err && err.vcdiff), nom: err && err.name });
	});
};
