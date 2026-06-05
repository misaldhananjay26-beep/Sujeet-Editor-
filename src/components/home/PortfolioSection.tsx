import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../../firebase";
import { PortfolioItem } from "../../types";
import { motion, AnimatePresence } from "motion/react";
import { X, Maximize2 } from "lucide-react";

const defaultPortfolio: PortfolioItem[] = [
  { id: "1", title: "Cinematic Portrait", description: "Color grading and skin retouching", category: "photo", imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop", createdAt: 6 },
  { id: "2", title: "Neon Cyberpunk City", description: "AI generative art and manipulation", category: "ai", imageUrl: "https://images.unsplash.com/photo-1515630278258-407f66498911?q=80&w=1200&auto=format&fit=crop", createdAt: 5 },
  { id: "3", title: "Commercial Product", description: "Clean background and lighting pop", category: "photo", imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop", createdAt: 4 },
  { id: "4", title: "Mystical Forest", description: "AI guided scene expansion", category: "ai", imageUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=1200&auto=format&fit=crop", createdAt: 3 },
  { id: "5", title: "Event Poster design", description: "Typography and composition", category: "photo", imageUrl: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop", createdAt: 2 },
  { id: "6", title: "Sci-Fi Concept", description: "AI creative rendering", category: "ai", imageUrl: "https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?q=80&w=1200&auto=format&fit=crop", createdAt: 1 },
];

export default function PortfolioSection() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [filter, setFilter] = useState<"all" | "photo" | "ai">("all");
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    const q = query(collection(db, "portfolio"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetched = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PortfolioItem));
      setItems(fetched.length > 0 ? fetched : defaultPortfolio);
      setLoading(false);
    }, (error) => {
      console.error(error);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const filtered = items.filter(item => filter === "all" || item.category === filter);

  return (
    <section id="portfolio" className="py-24 bg-[#050505] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Portfolio</h2>
            <p className="text-gray-400">Cinematic photo edits, posters & AI artworks.</p>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="flex gap-2 p-1.5 bg-neutral-900 rounded-full border border-white/10 mt-8 md:mt-0 shadow-lg backdrop-blur-md"
          >
            {(["all", "photo", "ai"] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${filter === tab ? "bg-amber-500 text-black shadow-md shadow-amber-500/20" : "text-gray-400 hover:text-white hover:bg-white/5"}`}
              >
                {tab === "all" ? "All Works" : tab === "photo" ? "Photo & Posters" : "AI Art"}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group cursor-pointer"
                onClick={() => setLightbox(item)}
              >
                <div className="relative aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden bg-neutral-900 border border-white/5 shadow-lg">
                  <img 
                    src={item.imageUrl} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" 
                    onError={(e) => { 
                      (e.currentTarget as HTMLImageElement).src = `/images/${item.category === 'ai' ? 'ai_edit1.jpg' : 'photo1.jpg'}`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                    <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                      <Maximize2 size={18} className="text-white" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-3 block transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{item.category}</span>
                    <h3 className="text-2xl font-bold text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">{item.title}</h3>
                    <p className="text-gray-300 text-sm mt-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 md:p-12"
            onClick={() => setLightbox(null)}
          >
            <button 
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-50"
              onClick={() => setLightbox(null)}
            >
              <X size={24} />
            </button>
            <motion.img 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={lightbox.imageUrl} 
              alt={lightbox.title}
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
              onError={(e) => { 
                (e.currentTarget as HTMLImageElement).src = `/images/${lightbox.category === 'ai' ? 'ai_edit1.jpg' : 'photo1.jpg'}`;
              }}
            />
            <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12 text-left" onClick={(e) => e.stopPropagation()}>
               <span className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-2 block drop-shadow-md">{lightbox.category}</span>
               <h3 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg">{lightbox.title}</h3>
               <p className="text-gray-300 mt-2 text-lg drop-shadow-md">{lightbox.description}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
