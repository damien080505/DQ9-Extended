// Lecture de manifest.json (le même fichier que le patcher en ligne) et des patchs intégrés au programme.
// Pour une nouvelle version d'Extended : remplacer les patchs et manifest.json, puis relancer construire.cmd.
using System;
using System.Collections;
using System.Collections.Generic;
using System.IO;
using System.Reflection;
using System.Web.Script.Serialization;

namespace DQ9ExtendedPatcher
{
    public class RegionRom
    {
        public string Id, Code, OriginalSha256, FinalSha256, Patch, PatchSha256, Sortie;
        // Mise à jour d'une ROM Extended d'une version précédente (null si absente du manifeste).
        public string MajDepuis, MajSourceSha256, MajPatch, MajPatchSha256;
        // Toutes les sources de mise à jour (« mises_a_jour ») : { depuis, source_sha256, patch, patch_sha256 }.
        public List<string[]> Majs = new List<string[]>();

        /// <summary>Si l'empreinte est celle d'une source de mise à jour, la retient (champs Maj*) et renvoie true.</summary>
        public bool ChoisirMaj(string sha256)
        {
            foreach (string[] u in Majs)
                if (u[1] == sha256) { MajDepuis = u[0]; MajSourceSha256 = u[1]; MajPatch = u[2]; MajPatchSha256 = u[3]; return true; }
            return false;
        }
    }

    public class Manifeste
    {
        public string Version;
        public List<RegionRom> Regions = new List<RegionRom>();

        public static Manifeste Charger()
        {
            Stream s = Assembly.GetExecutingAssembly().GetManifestResourceStream("manifest.json");
            string json;
            using (StreamReader r = new StreamReader(s)) json = r.ReadToEnd();
            Dictionary<string, object> d = (Dictionary<string, object>)new JavaScriptSerializer().DeserializeObject(json);
            Manifeste m = new Manifeste { Version = (string)d["version"] };
            foreach (object o in (IEnumerable)d["regions"])
            {
                Dictionary<string, object> r = (Dictionary<string, object>)o;
                RegionRom reg = new RegionRom
                {
                    Id = (string)r["id"], Code = (string)r["code"],
                    OriginalSha256 = (string)r["original_sha256"], FinalSha256 = (string)r["final_sha256"],
                    Patch = (string)r["patch"], PatchSha256 = (string)r["patch_sha256"], Sortie = (string)r["sortie"]
                };
                List<object> liste = new List<object>();
                if (r.ContainsKey("mises_a_jour") && r["mises_a_jour"] != null) foreach (object o2 in (IEnumerable)r["mises_a_jour"]) liste.Add(o2);
                else if (r.ContainsKey("mise_a_jour") && r["mise_a_jour"] != null) liste.Add(r["mise_a_jour"]);
                foreach (object o2 in liste)
                {
                    Dictionary<string, object> u = (Dictionary<string, object>)o2;
                    reg.Majs.Add(new[] { (string)u["depuis"], (string)u["source_sha256"], (string)u["patch"], (string)u["patch_sha256"] });
                }
                if (reg.Majs.Count > 0) reg.ChoisirMaj(reg.Majs[0][1]);
                m.Regions.Add(reg);
            }
            return m;
        }

        /// <summary>Versions acceptées pour la mise à jour, forme courte « 1.0 / v1.0.1 / v1.0.2 / v1.0.3 / v1.0.4 » (le texte ajoute le premier « v »), ou null.</summary>
        public string MajDepuis()
        {
            List<string> v = new List<string>();
            foreach (RegionRom r in Regions)
                foreach (string[] u in r.Majs) { string c = u[0].Split(' ')[0]; if (!v.Contains(c)) v.Add(c); }
            return v.Count == 0 ? null : string.Join(" / v", v.ToArray());
        }

        public byte[] LirePatch(RegionRom region, bool miseAJour)
        {
            string nom = Path.GetFileName(miseAJour ? region.MajPatch : region.Patch);
            using (Stream s = Assembly.GetExecutingAssembly().GetManifestResourceStream(nom))
            {
                if (s == null) throw new FileNotFoundException(nom);
                byte[] b = new byte[s.Length];
                int lu = 0;
                while (lu < b.Length)
                {
                    int n = s.Read(b, lu, b.Length - lu);
                    if (n <= 0) throw new EndOfStreamException();
                    lu += n;
                }
                return b;
            }
        }
    }

    static class Programme
    {
        [STAThread]
        static int Main(string[] args)
        {
            if (args.Length >= 3 && args[0] == "--tester") return Conversion.Tester(args);
            System.Windows.Forms.Application.EnableVisualStyles();
            System.Windows.Forms.Application.SetCompatibleTextRenderingDefault(false);
            System.Windows.Forms.Application.Run(new Fenetre());
            return 0;
        }
    }
}
