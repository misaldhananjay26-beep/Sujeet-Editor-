import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where, addDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { Review } from "../../types";
import { motion, AnimatePresence } from "motion/react";
import { Star } from "lucide-react";
import toast from "react-hot-toast";

const defaultReviews: Review[] = [
  {
    id: "d1",
    name: "Rohan Sharma",
    text: "Sujeet is an absolute magician! He transformed my raw footage into a highly engaging and cinematic reel. My views have seriously improved since hiring him.",
    rating: 5,
    approved: true,
    createdAt: Date.now() - 86400000 * 5
  },
  {
    id: "d2",
    name: "Priya V.",
    text: "Top-notch photo editing skills. He fixed the lighting in my commercial shoot perfectly and delivered everything ahead of the deadline. Highly recommended.",
    rating: 5,
    approved: true,
    createdAt: Date.now() - 86400000 * 12
  },
  {
    id: "d3",
    name: "Karan D.",
    text: "I needed some AI concept art for my brand campaign, and Sujeet totally understood the vibe. The visuals were stunning and super professional! Will definitely work with him again.",
    rating: 5,
    approved: true,
    createdAt: Date.now() - 86400000 * 18
  },
  {
    id: "d4",
    name: "Vikram Singh",
    text: "Best editor I've worked with for short-form content. The pacing, the transitions, and the sound design are always on point. Very easy to communicate with.",
    rating: 5,
    approved: true,
    createdAt: Date.now() - 86400000 * 25
  }
];

export default function TestimonialsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    // Only fetch approved reviews for public view, sort locally to avoid composite index requirement
    const q = query(collection(db, "reviews"), where("approved", "==", true));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      let fetched = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Review));
      setReviews(fetched);
      setLoading(false);
    }, (error) => {
      console.error(error);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const displayReviews = [...defaultReviews, ...reviews].sort((a, b) => b.createdAt - a.createdAt);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      text: formData.get("text") as string,
      rating: parseInt(formData.get("rating") as string) || 5,
      approved: false, // Must be approved by admin
      createdAt: Date.now()
    };

    try {
      await addDoc(collection(db, "reviews"), data);
      toast.success("Review submitted! It will appear once approved.");
      setShowForm(false);
    } catch(err) {
      toast.error("Failed to submit review.");
    }
  };

  return (
    <section className="py-24 bg-neutral-950 relative border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Client Feedback</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Don't just take my word for it.</p>
        </motion.div>

        {loading ? (
          <div className="h-40 flex items-center justify-center">
             <div className="w-8 h-8 rounded-full border-2 border-amber-500 border-t-transparent animate-spin" />
          </div>
        ) : displayReviews.length > 0 ? (
          <div className="overflow-hidden relative pb-8 -mx-6 px-6">
            <div className="absolute top-0 left-0 bottom-0 w-24 bg-gradient-to-r from-neutral-950 to-transparent z-10"></div>
            <div className="absolute top-0 right-0 bottom-0 w-24 bg-gradient-to-l from-neutral-950 to-transparent z-10"></div>
            <div className="animate-marquee gap-6">
              {[...displayReviews, ...displayReviews, ...displayReviews].map((r, i) => (
                <div key={`${r.id}-${i}`} className="w-[300px] md:w-[400px] flex-shrink-0 bg-neutral-900 shadow-[0_0_20px_rgba(245,158,11,0.05)] border border-white/5 p-8 rounded-3xl">
                   <div className="flex text-amber-500 mb-4 drop-shadow-sm">
                     {[...Array(5)].map((_, i) => (
                       <Star key={i} size={16} fill={i < r.rating ? "currentColor" : "none"} className={i >= r.rating ? "text-gray-600" : ""} />
                     ))}
                   </div>
                   <p className="text-gray-300 italic mb-6 leading-relaxed">"{r.text}"</p>
                   <div className="flex items-center gap-3 mt-auto">
                     <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-amber-500 uppercase">{r.name.substring(0, 2)}</div>
                     <span className="font-medium text-white tracking-wide">{r.name}</span>
                   </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center text-gray-500 py-12">Be the first to leave a review!</div>
        )}

        <div className="mt-12 text-center">
          <button 
            onClick={() => setShowForm(!showForm)}
            className="text-amber-500 hover:text-amber-400 font-medium pb-1 border-b border-amber-500/30"
          >
            {showForm ? "Cancel" : "Leave a review"}
          </button>

          <AnimatePresence>
            {showForm && (
              <motion.div 
                 initial={{ opacity: 0, height: 0 }}
                 animate={{ opacity: 1, height: "auto" }}
                 exit={{ opacity: 0, height: 0 }}
                 className="overflow-hidden"
              >
                <form onSubmit={handleSubmit} className="mt-8 max-w-md mx-auto bg-black p-6 rounded-2xl border border-white/5 text-left">
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-400 mb-1">Your Name</label>
                    <input name="name" required type="text" className="w-full bg-neutral-900 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-amber-500 transition-colors" />
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-400 mb-1">Rating</label>
                    <select name="rating" defaultValue="5" className="w-full bg-neutral-900 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-amber-500 transition-colors">
                      <option value="5">5 Stars - Excellent</option>
                      <option value="4">4 Stars - Very Good</option>
                      <option value="3">3 Stars - Good</option>
                      <option value="2">2 Stars - Fair</option>
                      <option value="1">1 Star - Poor</option>
                    </select>
                  </div>
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-400 mb-1">Review</label>
                    <textarea name="text" required rows={3} maxLength={500} className="w-full bg-neutral-900 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-amber-500 transition-colors resize-none"></textarea>
                  </div>
                  <button type="submit" className="w-full bg-amber-500 text-black py-2 rounded-lg font-medium hover:bg-amber-400 transition-colors">Submit Review</button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
