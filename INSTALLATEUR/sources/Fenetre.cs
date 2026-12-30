// Fenêtre principale de DQ9 Extended Patcher.
using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Drawing;
using System.Globalization;
using System.IO;
using System.Reflection;
using System.Security.Cryptography;
using System.Text;
using System.Windows.Forms;

namespace DQ9ExtendedPatcher
{
    public class Fenetre : Form
    {
        static readonly Color Nuit = Color.FromArgb(16, 28, 48);
        static readonly Color Or = Color.FromArgb(230, 190, 120);
        static readonly Color Parchemin = Color.FromArgb(238, 229, 199);
        static readonly Color Encre = Color.FromArgb(71, 53, 51);
        static readonly Color Ciel = Color.FromArgb(59, 129, 191);
        static readonly Color Vert = Color.FromArgb(46, 125, 50);
        static readonly Color Rouge = Color.FromArgb(183, 28, 28);

        readonly Manifeste manifeste;
        RegionRom regionRom;          // région reconnue, null sinon
        bool romOriginale;         // empreinte = ROM originale attendue
        bool romAncienne;          // empreinte = ROM Extended de la version précédente (mise à jour)
        readonly string majDepuis; // version précédente acceptée, ou null
        string cheminRom;
        bool occupe;

        Label sousTitre, etape0, etape1, etape2, etape3, etape4, etatRom, patchAuto, aide3, fichierCree, etat, pied;
        TextBox champRom, champPatch, champNom, champDossier;
        Button btnRom, btnPatch, btnDossier, btnConvertir;
        CheckBox caseManuel;
        RadioButton modeInstaller, modeMaj;
        ProgressBar barre;
        readonly List<Button> boutonsLangue = new List<Button>();

        public Fenetre()
        {
            manifeste = Manifeste.Charger();
            majDepuis = manifeste.MajDepuis();
            string ui = CultureInfo.CurrentUICulture.TwoLetterISOLanguageName;
            Textes.Langue = ui == "ja" ? "ja" : ui == "fr" ? "fr" : "en";

            Text = "DQ9 Extended Patcher";
            ClientSize = new Size(720, 716);
            FormBorderStyle = FormBorderStyle.FixedSingle;
            MaximizeBox = false;
            StartPosition = FormStartPosition.CenterScreen;
            BackColor = Parchemin;
            ForeColor = Encre;
            Stream ico = Assembly.GetExecutingAssembly().GetManifestResourceStream("icone.ico");
            if (ico != null) Icon = new Icon(ico);

            Panel entete = new Panel { Bounds = new Rectangle(0, 0, 720, 92), BackColor = Nuit };
            Controls.Add(entete);
            entete.Controls.Add(new Label
            {
                Text = "Dragon Quest IX Extended", ForeColor = Or, BackColor = Nuit, AutoSize = true,
                Font = new Font("Georgia", 20f, FontStyle.Bold), Location = new Point(22, 14)
            });
            sousTitre = new Label { ForeColor = Color.FromArgb(137, 201, 240), BackColor = Nuit, AutoSize = true, Location = new Point(25, 56) };
            entete.Controls.Add(sousTitre);
            string[] codes = { "fr", "en", "ja" }, noms = { "Français", "English", "日本語" };
            for (int i = 0; i < 3; i++)
            {
                Button b = new Button
                {
                    Text = noms[i], Tag = codes[i], FlatStyle = FlatStyle.Flat, Bounds = new Rectangle(470 + i * 78, 54, 74, 28),
                    ForeColor = Or, BackColor = Nuit, Cursor = Cursors.Hand
                };
                b.FlatAppearance.BorderColor = Or;
                b.Click += delegate(object s, EventArgs e) { Textes.Langue = (string)((Button)s).Tag; Traduire(); };
                entete.Controls.Add(b);
                boutonsLangue.Add(b);
            }

            int y = 104;
            etape0 = Titre(y); y += 24;
            modeInstaller = new RadioButton { Bounds = new Rectangle(24, y, 320, 24), Checked = true };
            modeMaj = new RadioButton { Bounds = new Rectangle(350, y, 340, 24), Enabled = majDepuis != null };
            modeInstaller.CheckedChanged += delegate { Traduire(); };
            Controls.Add(modeInstaller); Controls.Add(modeMaj); y += 34;
            etape1 = Titre(y); y += 26;
            champRom = Champ(y, 560, true); btnRom = Bouton(y, ChoisirRom); y += 30;
            etatRom = new Label { Bounds = new Rectangle(24, y, 670, 34) }; Controls.Add(etatRom); y += 40;

            etape2 = Titre(y); y += 26;
            patchAuto = new Label { Bounds = new Rectangle(24, y, 670, 20) }; Controls.Add(patchAuto); y += 22;
            caseManuel = new CheckBox { Bounds = new Rectangle(24, y, 400, 22) };
            caseManuel.CheckedChanged += delegate { champPatch.Enabled = btnPatch.Enabled = caseManuel.Checked; MajFichier(); };
            Controls.Add(caseManuel); y += 24;
            champPatch = Champ(y, 560, true); btnPatch = Bouton(y, ChoisirPatch);
            champPatch.Enabled = btnPatch.Enabled = false; y += 40;

            etape3 = Titre(y); y += 26;
            champNom = Champ(y, 300, false);
            champNom.TextChanged += delegate { MajFichier(); };
            y += 28;
            aide3 = new Label { Bounds = new Rectangle(24, y, 670, 36), ForeColor = Color.FromArgb(120, 95, 80) };
            Controls.Add(aide3); y += 40;

            etape4 = Titre(y); y += 26;
            champDossier = Champ(y, 560, true); btnDossier = Bouton(y, ChoisirDossier); y += 32;
            fichierCree = new Label { Bounds = new Rectangle(24, y, 670, 20), Font = new Font(Font, FontStyle.Bold) };
            Controls.Add(fichierCree); y += 30;

            btnConvertir = new Button
            {
                Bounds = new Rectangle(24, y, 670, 44), BackColor = Ciel, ForeColor = Color.White, FlatStyle = FlatStyle.Flat,
                Font = new Font("Segoe UI", 13f, FontStyle.Bold), Cursor = Cursors.Hand
            };
            btnConvertir.FlatAppearance.BorderSize = 0;
            btnConvertir.Click += delegate { Convertir(); };
            Controls.Add(btnConvertir); y += 52;
            barre = new ProgressBar { Bounds = new Rectangle(24, y, 670, 16), Maximum = 100 };
            Controls.Add(barre); y += 20;
            etat = new Label { Bounds = new Rectangle(24, y, 670, 20) }; Controls.Add(etat);

            pied = new Label
            {
                Bounds = new Rectangle(0, 676, 720, 40), BackColor = Nuit, ForeColor = Color.FromArgb(200, 210, 225),
                TextAlign = ContentAlignment.MiddleCenter, Padding = new Padding(16, 0, 16, 0)
            };
            Controls.Add(pied);
            Traduire();
        }

        Label Titre(int y)
        {
            Label l = new Label { Bounds = new Rectangle(22, y, 670, 24), Font = new Font("Georgia", 11.5f, FontStyle.Bold), ForeColor = Encre };
            Controls.Add(l);
            return l;
        }

        TextBox Champ(int y, int largeur, bool lecture)
        {
            TextBox t = new TextBox { Bounds = new Rectangle(24, y, largeur, 26), ReadOnly = lecture, BackColor = Color.White };
            Controls.Add(t);
            return t;
        }

        Button Bouton(int y, Action action)
        {
            Button b = new Button
            {
                Bounds = new Rectangle(594, y - 1, 100, 26), FlatStyle = FlatStyle.Flat, BackColor = Nuit, ForeColor = Or, Cursor = Cursors.Hand
            };
            b.FlatAppearance.BorderSize = 0;
            b.Click += delegate { action(); };
            Controls.Add(b);
            return b;
        }

        void Traduire()
        {
            Font = new Font(Textes.Langue == "ja" ? "Meiryo UI" : "Segoe UI", 9.5f);
            fichierCree.Font = new Font(Font, FontStyle.Bold);
            sousTitre.Text = Textes.Get("sous_titre", manifeste.VersionAffichee());
            etape0.Text = Textes.Get("etape0");
            modeInstaller.Text = Textes.Get("mode_installer");
            modeMaj.Text = Textes.Get("mode_maj", majDepuis ?? "");
            etape1.Text = modeMaj.Checked ? Textes.Get("etape1_maj", majDepuis) : Textes.Get("etape1");
            etape2.Text = Textes.Get("etape2");
            etape3.Text = Textes.Get("etape3"); etape4.Text = Textes.Get("etape4");
            btnRom.Text = btnPatch.Text = btnDossier.Text = Textes.Get("parcourir");
            caseManuel.Text = Textes.Get("patch_manuel");
            aide3.Text = Textes.Get("aide3");
            btnConvertir.Text = Textes.Get("convertir");
            pied.Text = Textes.Get("pied");
            foreach (Button b in boutonsLangue)
            {
                bool actif = (string)b.Tag == Textes.Langue;
                b.BackColor = actif ? Or : Nuit;
                b.ForeColor = actif ? Nuit : Or;
            }
            MajRom();
            MajFichier();
        }

        void MajRom()
        {
            if (cheminRom == null) { etatRom.Text = ""; patchAuto.Text = Textes.Get("patch_attente"); return; }
            if (regionRom == null)
            {
                etatRom.ForeColor = Rouge; etatRom.Text = Textes.Get("rom_inconnue");
                patchAuto.Text = Textes.Get("patch_attente");
                return;
            }
            patchAuto.Text = Textes.Get("patch_auto", Path.GetFileName(modeMaj.Checked && regionRom.MajPatch != null ? regionRom.MajPatch : regionRom.Patch));
            if (romAncienne)
            {
                etatRom.ForeColor = Vert;
                etatRom.Text = Textes.Get("rom_maj_ok", Textes.Get("nom_" + regionRom.Id), regionRom.MajDepuis, regionRom.Version) + "  —  " + Textes.Get("region_" + regionRom.Id);
            }
            else if (romOriginale)
            {
                etatRom.ForeColor = Vert;
                etatRom.Text = Textes.Get("rom_ok", Textes.Get("nom_" + regionRom.Id)) + "  —  " + Textes.Get("region_" + regionRom.Id);
            }
            else if (estDejaExtended)
            {
                etatRom.ForeColor = Rouge; etatRom.Text = Textes.Get("rom_deja", "v" + regionRom.Version);
            }
            else
            {
                etatRom.ForeColor = Rouge; etatRom.Text = Textes.Get("rom_differente", Textes.Get("nom_" + regionRom.Id));
            }
        }

        bool estDejaExtended;

        // Nom de base de la ROM à créer, ou null si le nom saisi est invalide.
        string NomSortie()
        {
            return Conversion.NomSortie(champNom.Text, regionRom != null ? regionRom.Sortie : "DQ9_Extended_v" + manifeste.Version + ".nds");
        }

        string CheminSortie()
        {
            string nom = NomSortie();
            if (nom == null || champDossier.Text.Length == 0) return null;
            return Path.Combine(champDossier.Text, nom);
        }

        void MajFichier()
        {
            string nom = NomSortie();
            if (nom == null) { fichierCree.ForeColor = Rouge; fichierCree.Text = Textes.Get("err_nom"); return; }
            fichierCree.ForeColor = Encre;
            string chemin = champDossier.Text.Length > 0 ? Path.Combine(champDossier.Text, nom) : nom;
            fichierCree.Text = Textes.Get("fichier_cree", chemin);
        }

        void ChoisirRom()
        {
            if (occupe) return;
            using (OpenFileDialog d = new OpenFileDialog { Title = Textes.Get("choisir_rom"), Filter = Textes.Get("filtre_rom") })
            {
                if (d.ShowDialog(this) != DialogResult.OK) return;
                cheminRom = d.FileName;
            }
            champRom.Text = cheminRom;
            if (champDossier.Text.Length == 0) champDossier.Text = Path.GetDirectoryName(cheminRom);
            regionRom = null; romOriginale = estDejaExtended = romAncienne = false;
            etatRom.ForeColor = Encre; etatRom.Text = Textes.Get("verif_rom");
            Occuper(true);
            string chemin = cheminRom;
            BackgroundWorker w = new BackgroundWorker();
            w.DoWork += delegate(object s, DoWorkEventArgs e)
            {
                e.Result = Conversion.Analyser(chemin);
            };
            w.RunWorkerCompleted += delegate(object s, RunWorkerCompletedEventArgs e)
            {
                Occuper(false);
                if (e.Error == null)
                {
                    regionRom = Conversion.Reconnaitre(manifeste, (string[])e.Result, out romOriginale, out estDejaExtended, out romAncienne);
                    // Le bon choix est coché automatiquement selon la ROM reconnue.
                    if (romAncienne) modeMaj.Checked = true;
                    else if (romOriginale) modeInstaller.Checked = true;
                }
                MajRom();
                MajFichier();
            };
            w.RunWorkerAsync();
        }

        void ChoisirPatch()
        {
            if (occupe) return;
            using (OpenFileDialog d = new OpenFileDialog { Title = Textes.Get("choisir_patch"), Filter = Textes.Get("filtre_patch") })
                if (d.ShowDialog(this) == DialogResult.OK) champPatch.Text = d.FileName;
        }

        void ChoisirDossier()
        {
            if (occupe) return;
            using (FolderBrowserDialog d = new FolderBrowserDialog { Description = Textes.Get("choisir_dossier") })
            {
                if (champDossier.Text.Length > 0) d.SelectedPath = champDossier.Text;
                if (d.ShowDialog(this) == DialogResult.OK) { champDossier.Text = d.SelectedPath; MajFichier(); }
            }
        }

        void Occuper(bool oui)
        {
            occupe = oui;
            btnConvertir.Enabled = btnRom.Enabled = btnDossier.Enabled = !oui;
            btnPatch.Enabled = !oui && caseManuel.Checked;
            caseManuel.Enabled = champNom.Enabled = !oui;
            foreach (Button b in boutonsLangue) b.Enabled = !oui;
            Cursor = oui ? Cursors.WaitCursor : Cursors.Default;
        }

        void Erreur(string message)
        {
            etat.ForeColor = Rouge;
            etat.Text = message.Split('\n')[0];
            MessageBox.Show(this, message, Textes.Get("titre_erreur"), MessageBoxButtons.OK, MessageBoxIcon.Error);
        }

        void Convertir()
        {
            if (occupe) return;
            if (cheminRom == null) { Erreur(Textes.Get("err_rom")); return; }
            bool manuel = caseManuel.Checked;
            if (manuel && champPatch.Text.Length == 0) { Erreur(Textes.Get("err_patch")); return; }
            bool maj = modeMaj.Checked;
            if (!manuel && maj && !romAncienne) { Erreur(Textes.Get("err_mode_maj", majDepuis)); return; }
            if (!manuel && !maj && romAncienne) { Erreur(Textes.Get("err_mode_install", regionRom.MajDepuis)); return; }
            if (!manuel && (regionRom == null || !(maj ? romAncienne : romOriginale))) { Erreur(Textes.Get("err_rom_ko")); return; }
            if (NomSortie() == null) { Erreur(Textes.Get("err_nom")); return; }
            if (!Directory.Exists(champDossier.Text)) { Erreur(Textes.Get("err_dossier")); return; }
            string sortie = CheminSortie();
            if (File.Exists(sortie)) { Erreur(Textes.Get("err_existe", sortie)); return; }

            string rom = cheminRom, patchManuel = champPatch.Text;
            RegionRom region = regionRom;
            Occuper(true);
            etat.ForeColor = Encre;
            BackgroundWorker w = new BackgroundWorker { WorkerReportsProgress = true };
            w.ProgressChanged += delegate(object s, ProgressChangedEventArgs e)
            {
                barre.Value = Math.Min(100, e.ProgressPercentage);
                etat.Text = (string)e.UserState;
            };
            w.DoWork += delegate(object s, DoWorkEventArgs e)
            {
                object r = Conversion.Executer(manifeste, rom, region, manuel ? patchManuel : null, sortie, !manuel && maj,
                    delegate(int pc, string msg) { w.ReportProgress(pc, msg); });
                e.Result = r is bool ? (object)new object[] { r } : r;
            };
            w.RunWorkerCompleted += delegate(object s, RunWorkerCompletedEventArgs e)
            {
                Occuper(false);
                if (e.Error != null)
                {
                    barre.Value = 0;
                    if (e.Error is OutOfMemoryException) Erreur(Textes.Get("err_memoire"));
                    else if (e.Error is IOException && File.Exists(sortie) && !(e.Error is FileNotFoundException)) Erreur(Textes.Get("err_existe", sortie));
                    else Erreur(Textes.Get("err_ecriture", e.Error.Message));
                    return;
                }
                if (e.Result is string) { barre.Value = 0; Erreur((string)e.Result); return; }
                bool officiel = (bool)((object[])e.Result)[0];
                etat.ForeColor = Vert;
                string msg = Textes.Get(officiel ? "succes" : "succes_libre", sortie);
                etat.Text = msg.Split('\n')[0];
                MessageBox.Show(this, msg, Textes.Get("titre_succes"), MessageBoxButtons.OK, MessageBoxIcon.Information);
            };
            w.RunWorkerAsync();
        }

    }
}
