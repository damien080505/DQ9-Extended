/* Mode faible mémoire : cœur sans interface (utilisé par faible_worker.js, et testable hors navigateur).
 * - Sha256 : empreinte SHA-256 calculée morceau par morceau (pas besoin d'avoir tout le fichier en mémoire).
 * - SourceParPages : lecture de la ROM choisie par pages de 1 Mo, avec un petit cache (la ROM n'est jamais modifiée).
 * - appliquerParBlocs : décodeur VCDIFF (RFC 3284, format des patchs .xdelta) qui produit la ROM bloc par bloc
 *   (une fenêtre du patch = 8 Mo) et confie chaque bloc terminé à une fonction d'écriture.
 */
(function (racine) {
	'use strict';

	/* ---------- SHA-256 progressif ---------- */
	var K = new Uint32Array([
		0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
		0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
		0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
		0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
		0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
		0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
		0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
		0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2]);

	function Sha256() {
		this.h = new Uint32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]);
		this.w = new Uint32Array(64);
		this.reste = new Uint8Array(64);
		this.nReste = 0;
		this.total = 0;
	}
	Sha256.prototype.blocs = function (d, pos, fin) {   // traite d[pos..fin) (multiple de 64 octets)
		var h = this.h, w = this.w;
		var h0 = h[0], h1 = h[1], h2 = h[2], h3 = h[3], h4 = h[4], h5 = h[5], h6 = h[6], h7 = h[7];
		for (; pos < fin; pos += 64) {
			var i, t1, t2, x, y;
			for (i = 0; i < 16; i++) {
				var j = pos + i * 4;
				w[i] = (d[j] << 24) | (d[j + 1] << 16) | (d[j + 2] << 8) | d[j + 3];
			}
			for (i = 16; i < 64; i++) {
				x = w[i - 15]; y = w[i - 2];
				w[i] = (((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3))
					+ w[i - 7] + (((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10)) + w[i - 16];
			}
			var a = h0, b = h1, c = h2, e = h4, f = h5, g = h6, hh = h7, dd = h3;
			for (i = 0; i < 64; i++) {
				t1 = (hh + (((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7)))
					+ ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
				t2 = ((((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10)))
					+ ((a & b) ^ (a & c) ^ (b & c))) | 0;
				hh = g; g = f; f = e; e = (dd + t1) | 0; dd = c; c = b; b = a; a = (t1 + t2) | 0;
			}
			h0 = (h0 + a) | 0; h1 = (h1 + b) | 0; h2 = (h2 + c) | 0; h3 = (h3 + dd) | 0;
			h4 = (h4 + e) | 0; h5 = (h5 + f) | 0; h6 = (h6 + g) | 0; h7 = (h7 + hh) | 0;
		}
		h[0] = h0; h[1] = h1; h[2] = h2; h[3] = h3; h[4] = h4; h[5] = h5; h[6] = h6; h[7] = h7;
	};
	Sha256.prototype.ajouter = function (d) {   // d : Uint8Array
		var pos = 0, n = d.length;
		this.total += n;
		if (this.nReste) {
			var k = Math.min(64 - this.nReste, n);
			this.reste.set(d.subarray(0, k), this.nReste); this.nReste += k; pos = k;
			if (this.nReste < 64) return;
			this.blocs(this.reste, 0, 64); this.nReste = 0;
		}
		var fin = pos + ((n - pos) & ~63);
		this.blocs(d, pos, fin);
		if (fin < n) { this.reste.set(d.subarray(fin, n), 0); this.nReste = n - fin; }
	};
	Sha256.prototype.finir = function () {
		var bits = this.total * 8, fin = new Uint8Array(this.nReste < 56 ? 64 : 128);
		fin.set(this.reste.subarray(0, this.nReste));
		fin[this.nReste] = 0x80;
		var hautBits = Math.floor(bits / 4294967296), basBits = bits >>> 0, l = fin.length;
		fin[l - 8] = hautBits >>> 24; fin[l - 7] = hautBits >>> 16; fin[l - 6] = hautBits >>> 8; fin[l - 5] = hautBits;
		fin[l - 4] = basBits >>> 24; fin[l - 3] = basBits >>> 16; fin[l - 2] = basBits >>> 8; fin[l - 1] = basBits;
		this.blocs(fin, 0, l);
		var s = '';
		for (var i = 0; i < 8; i++) s += ('0000000' + (this.h[i] >>> 0).toString(16)).slice(-8);
		return s;
	};

	/* ---------- lecture de la source par pages ---------- */
	// lire(pos, n) doit renvoyer un Uint8Array de n octets lus à la position pos (lecture synchrone).
	function SourceParPages(taille, lire, taillePage, nbPages) {
		this.taille = taille; this.lire = lire;
		this.tp = taillePage || (1 << 20); this.max = nbPages || 16;
		this.pages = new Map();   // numéro → Uint8Array ; l'ordre d'insertion sert d'ordre d'usage (LRU)
		this.lectures = 0;
	}
	SourceParPages.prototype.page = function (num) {
		var p = this.pages.get(num);
		if (p) { this.pages.delete(num); this.pages.set(num, p); return p; }
		var debut = num * this.tp, n = Math.min(this.tp, this.taille - debut);
		p = this.lire(debut, n); this.lectures++;
		if (this.pages.size >= this.max) this.pages.delete(this.pages.keys().next().value);
		this.pages.set(num, p);
		return p;
	};
	SourceParPages.prototype.copier = function (pos, n, dest, dpos) {
		while (n > 0) {
			var num = Math.floor(pos / this.tp), dans = pos - num * this.tp, p = this.page(num);
			var k = Math.min(n, p.length - dans);
			dest.set(p.subarray(dans, dans + k), dpos);
			pos += k; dpos += k; n -= k;
		}
	};

	/* ---------- VCDIFF par blocs ---------- */
	var ADD = 1, COPY = 2, RUN = 3, TABLE = null;
	function table() {
		if (TABLE) return TABLE;
		var t = [], k = 1, s, m, a, c;
		for (var i = 0; i < 256; i++) t.push([[0, 0, 0], [0, 0, 0]]);
		t[0][0] = [RUN, 0, 0];
		for (s = 0; s <= 17; s++) t[k++][0] = [ADD, s, 0];
		for (m = 0; m < 9; m++) { t[k++][0] = [COPY, 0, m]; for (s = 4; s <= 18; s++) t[k++][0] = [COPY, s, m]; }
		for (m = 0; m < 6; m++) for (a = 1; a <= 4; a++) for (c = 4; c <= 6; c++) { t[k][0] = [ADD, a, 0]; t[k++][1] = [COPY, c, m]; }
		for (m = 6; m < 9; m++) for (a = 1; a <= 4; a++) { t[k][0] = [ADD, a, 0]; t[k++][1] = [COPY, 4, m]; }
		for (m = 0; m < 9; m++) { t[k][0] = [COPY, 4, m]; t[k++][1] = [ADD, 1, 0]; }
		TABLE = t;
		return t;
	}
	function erreur(m) { var e = new Error(m); e.vcdiff = true; return e; }

	// patch : Uint8Array ; source : SourceParPages (ou null) ; ecrire(bloc Uint8Array, position) ; progres(0..100)
	// Renvoie la taille totale produite. Le bloc passé à ecrire est réutilisé ensuite : le copier si besoin.
	function appliquerParBlocs(patch, source, ecrire, progres) {
		var T = table(), p = patch, i = 0;
		function octet(lim) { if (i >= lim) throw erreur('patch incomplet'); return p[i++]; }
		function entier(lim) {
			var v = 0;
			for (var n = 0; n < 10; n++) { var c = octet(lim); v = v * 128 + (c & 0x7f); if (!(c & 0x80)) return v; }
			throw erreur('nombre invalide dans le patch');
		}
		if (p.length < 5 || p[0] !== 0xD6 || p[1] !== 0xC3 || p[2] !== 0xC4) throw erreur('ce fichier n\'est pas un patch xdelta');
		i = 4;
		var hi = octet(p.length);
		if (hi & 1) throw erreur('patch compressé (xdelta3 -S) non pris en charge');
		if (hi & 2) throw erreur('table de codes personnalisée non prise en charge');
		if (hi & 4) { var nApp = entier(p.length); i += nApp; }
		// taille totale (pour la progression)
		var total = 0, j0 = i;
		while (i < p.length) {
			var w0 = octet(p.length);
			if (w0 & 3) { entier(p.length); entier(p.length); }
			var dl0 = entier(p.length), d0 = i;
			total += entier(p.length); i = d0 + dl0;
		}
		i = j0;
		var bloc = null, sortie = 0, dernier = -1;
		while (i < p.length) {
			var wi = octet(p.length), segLen = 0, segPos = 0;
			if (wi & 2) throw erreur('patch non pris en charge (copie depuis la cible)');
			if (wi & 1) {
				segLen = entier(p.length); segPos = entier(p.length);
				if (!source || segPos + segLen > source.taille) throw erreur('ce patch ne correspond pas à cette ROM');
			}
			entier(p.length);
			var tlen = entier(p.length);
			if (octet(p.length) !== 0) throw erreur('patch compressé (xdelta3 -S) non pris en charge');
			var dl = entier(p.length), il = entier(p.length), al = entier(p.length);
			if (wi & 4) i += 4;
			var di = i, dFin = i + dl, ii = dFin, iFin = dFin + il, adi = iFin, aFin = iFin + al;
			if (aFin > p.length) throw erreur('patch incomplet');
			i = aFin;
			var suite = aFin;   // début de la fenêtre suivante (i sert aussi aux lectures ci-dessous)
			if (!bloc || bloc.length < tlen) bloc = new Uint8Array(tlen);
			var o = 0, near = [0, 0, 0, 0], same = new Float64Array(256 * 3), prochain = 0;
			while (ii < iFin) {
				var code = p[ii++];
				for (var slot = 0; slot < 2; slot++) {
					var ins = T[code][slot], type = ins[0];
					if (!type) continue;
					var n = ins[1];
					if (n === 0) { i = ii; n = entier(iFin); ii = i; }
					if (o + n > tlen) throw erreur('patch invalide');
					if (type === ADD) {
						if (di + n > dFin) throw erreur('patch incomplet');
						bloc.set(p.subarray(di, di + n), o); di += n; o += n;
					} else if (type === RUN) {
						if (di >= dFin) throw erreur('patch incomplet');
						bloc.fill(p[di++], o, o + n); o += n;
					} else {
						var ici = segLen + o, a, mode = ins[2];
						i = adi;
						if (mode === 0) a = entier(aFin);
						else if (mode === 1) a = ici - entier(aFin);
						else if (mode < 6) a = near[mode - 2] + entier(aFin);
						else a = same[(mode - 6) * 256 + octet(aFin)];
						adi = i;
						near[prochain] = a; prochain = (prochain + 1) % 4;
						same[a % (256 * 3)] = a;
						if (a < 0 || a >= ici) throw erreur('ce patch ne correspond pas à cette ROM');
						if (a + n <= segLen) { source.copier(segPos + a, n, bloc, o); o += n; }
						else {
							if (a < segLen) { var k = segLen - a; source.copier(segPos + a, k, bloc, o); o += k; n -= k; a = segLen; }
							for (var q = a - segLen; n > 0; n--) bloc[o++] = bloc[q++];   // copie depuis le bloc en cours (peut se chevaucher)
						}
					}
				}
			}
			i = suite;
			if (o !== tlen) throw erreur('patch invalide');
			ecrire(bloc.subarray(0, tlen), sortie);
			sortie += tlen;
			var pc = Math.floor(sortie * 100 / Math.max(1, total));
			if (pc !== dernier && progres) { progres(pc); dernier = pc; }
		}
		return sortie;
	}

	var api = { Sha256: Sha256, SourceParPages: SourceParPages, appliquerParBlocs: appliquerParBlocs };
	if (typeof module !== 'undefined' && module.exports) module.exports = api; else racine.FaibleMemoire = api;
})(this);
