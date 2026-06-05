import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../../firebase";
import { Reel } from "../../types";
import { motion } from "motion/react";
import { Play } from "lucide-react";

const defaultReels = [
  "https://www.instagram.com/reel/C7vgqIOSqhd/",
  "https://www.instagram.com/reel/DZKOuTeRRQ3/",
  "https://www.instagram.com/reel/DZHhSoZRYYZ/",
  "https://www.instagram.com/reel/DWzbWsnk3d3/",
  "https://www.instagram.com/reel/DVv-db9E43U/",
];

export default function ReelsSection() {
  const [reels, setReels] = useState<Reel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "reels"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetched = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Reel));
      setReels(fetched);
      setLoading(false);
    }, (error) => {
      console.error(error);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const displayReels = reels.length > 0 ? reels : defaultReels.map((url, i) => ({
    id: `default-${i}`,
    url,
    createdAt: Date.now() - i * 1000,
  } as Reel));

  return (
    <section id="reels" className="py-24 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Reels</h2>
            <p className="text-gray-400">High-retention, fast-paced edits optimized for engagement.</p>
          </div>
          <a href="https://instagram.com/sujeeteditor" target="_blank" rel="noreferrer" className="mt-6 md:mt-0 px-6 py-2.5 rounded-full border border-white/10 hover:bg-white/5 transition-colors font-medium flex items-center gap-2">
            Follow @sujeeteditor
          </a>
        </motion.div>

        {loading ? (
          <div className="h-64 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border-2 border-amber-500 border-t-transparent animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {displayReels.map((reel, idx) => (
              <motion.div
                key={reel.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 5) * 0.1, duration: 0.5, ease: "easeOut" }}
              >
                <a 
                  href={reel.url} 
                  target="_blank" 
                  rel="noreferrer"
                  className="block aspect-[9/16] bg-neutral-900 rounded-3xl overflow-hidden relative group border border-white/5 shadow-lg"
                >
                  {reel.thumbnailUrl ? (
                    <img src={reel.thumbnailUrl} alt="Reel thumbnail" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  ) : (
                    <div className="w-full h-full border border-white/5 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-800 to-black flex items-center justify-center">
                       {/* Placeholder dynamic background pattern */}
                       <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0id2hpdGUiLz48L3N2Zz4=')] bg-[length:24px_24px]"></div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                    <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.2)] transform scale-75 group-hover:scale-100 transition-transform duration-300">
                      <Play size={24} className="fill-white text-white ml-1" />
                    </div>
                  </div>
                </a>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
