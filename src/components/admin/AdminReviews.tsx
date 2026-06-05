import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebase";
import { Review } from "../../types";
import { Star } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  
  useEffect(() => {
    const q = query(collection(db, "reviews"), orderBy("createdAt", "desc"));
    return onSnapshot(q, (snapshot) => {
      setReviews(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Review)));
    });
  }, []);

  const handleApprove = async (id: string, current: boolean) => {
    try {
      await updateDoc(doc(db, "reviews", id), { approved: !current });
      toast.success(current ? "Review hidden" : "Review approved!");
    } catch(err) {
      toast.error("Failed to update status");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this review?")) {
      try {
        await deleteDoc(doc(db, "reviews", id));
        toast.success("Deleted!");
      } catch(err) {
        toast.error("Failed to delete");
      }
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Manage Reviews</h2>

      <div className="space-y-4">
        {reviews.map(review => (
          <div key={review.id} className={`p-5 border rounded-xl ${review.approved ? 'bg-neutral-900 border-white/10' : 'bg-neutral-950 border-amber-500/30'}`}>
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="flex text-amber-500 mb-1">
                  {[...Array(5)].map((_, i) => (
                     <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} className={i >= review.rating ? "text-gray-600" : ""} />
                  ))}
                </div>
                <h3 className="font-bold text-white">{review.name}</h3>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => handleApprove(review.id, review.approved)} 
                  className={`text-sm px-3 py-1 rounded-md font-medium transition-colors ${review.approved ? 'bg-white/5 text-gray-300 hover:bg-white/10' : 'bg-amber-500 text-black hover:bg-amber-400'}`}
                >
                  {review.approved ? "Hide" : "Approve"}
                </button>
                <button onClick={() => handleDelete(review.id)} className="text-red-500 hover:text-red-400 text-sm font-medium">Delete</button>
              </div>
            </div>
            <p className="text-gray-400 text-sm italic">"{review.text}"</p>
            <div className="text-xs text-gray-500 mt-3">{new Date(review.createdAt).toLocaleString()}</div>
          </div>
        ))}
        {reviews.length === 0 && <p className="text-gray-500">No reviews found.</p>}
      </div>
    </div>
  );
}
