import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy, addDoc, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebase";
import { Reel } from "../../types";
import toast from "react-hot-toast";

export default function AdminReels() {
  const [reels, setReels] = useState<Reel[]>([]);
  const [url, setUrl] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");

  useEffect(() => {
    const q = query(collection(db, "reels"), orderBy("createdAt", "desc"));
    return onSnapshot(q, (snapshot) => {
      setReels(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Reel)));
    });
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    try {
      await addDoc(collection(db, "reels"), {
        url,
        ...(thumbnailUrl && { thumbnailUrl }),
        createdAt: Date.now()
      });
      setUrl("");
      setThumbnailUrl("");
      toast.success("Reel added!");
    } catch(err) {
      toast.error("Failed to add reel");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this reel?")) {
      try {
        await deleteDoc(doc(db, "reels", id));
        toast.success("Deleted!");
      } catch(err) {
        toast.error("Failed to delete");
      }
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Manage Featured Reels</h2>
      <form onSubmit={handleAdd} className="mb-8 grid gap-4 p-4 border border-white/10 rounded-xl bg-neutral-900">
        <div>
          <label className="block text-sm text-gray-400 mb-1">Instagram URL</label>
          <input value={url} onChange={e => setUrl(e.target.value)} required placeholder="https://instagram.com/reel/..." className="w-full bg-black border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-amber-500" />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">Thumbnail URL (Optional)</label>
          <input value={thumbnailUrl} onChange={e => setThumbnailUrl(e.target.value)} placeholder="https://..." className="w-full bg-black border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-amber-500" />
        </div>
        <button type="submit" className="bg-amber-500 text-black py-2 rounded-lg font-medium justify-self-start px-6 hover:bg-amber-400">Add Reel</button>
      </form>

      <div className="space-y-4">
        {reels.map(reel => (
          <div key={reel.id} className="flex items-center justify-between p-4 border border-white/10 rounded-lg bg-neutral-900">
            <div className="truncate pr-4">
              <a href={reel.url} target="_blank" rel="noreferrer" className="text-amber-500 hover:underline">{reel.url}</a>
              <div className="text-xs text-gray-500 mt-1">{new Date(reel.createdAt).toLocaleString()}</div>
            </div>
            <button onClick={() => handleDelete(reel.id)} className="text-red-500 hover:text-red-400 text-sm font-medium">Delete</button>
          </div>
        ))}
        {reels.length === 0 && <p className="text-gray-500">No reels found.</p>}
      </div>
    </div>
  );
}
