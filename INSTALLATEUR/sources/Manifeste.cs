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
                if (r.ContainsKey("mise_a_jour") && r["mise_a_jour"] != null)
                {
                    Dictionary<string, object> u = (Dictionary<string, object>)r["mise_a_jour"];
                    reg.MajDepuis = (string)u["depuis"]; reg.MajSourceSha256 = (string)u["source_sha256"];
                    reg.MajPatch = (string)u["patch"]; reg.MajPatchSha256 = (string)u["patch_sha256"];
                }
                m.Regions.Add(reg);
            }
            return m;
        }

        /// <summary>Version précédente acceptée pour la mise à jour (la première trouvée), ou null.</summary>
        public string MajDepuis()
        {
            foreach (RegionRom r in Regions) if (r.MajDepuis != null) return r.MajDepuis;
            return null;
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
