import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy, addDoc, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebase";
import { PortfolioItem } from "../../types";
import toast from "react-hot-toast";

export default function AdminPortfolio() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  
  useEffect(() => {
    const q = query(collection(db, "portfolio"), orderBy("createdAt", "desc"));
    return onSnapshot(q, (snapshot) => {
      setItems(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PortfolioItem)));
    });
  }, []);

  const handleAdd = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    try {
      await addDoc(collection(db, "portfolio"), {
        title: formData.get("title") as string,
        description: formData.get("description") as string,
        category: formData.get("category") as string,
        imageUrl: formData.get("imageUrl") as string,
        createdAt: Date.now()
      });
      (e.target as HTMLFormElement).reset();
      toast.success("Item added!");
    } catch(err) {
      toast.error("Failed to add item");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this portfolio item?")) {
      try {
        await deleteDoc(doc(db, "portfolio", id));
        toast.success("Deleted!");
      } catch(err) {
        toast.error("Failed to delete");
      }
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Manage Portfolio</h2>
      <form onSubmit={handleAdd} className="mb-8 grid md:grid-cols-2 gap-4 p-4 border border-white/10 rounded-xl bg-neutral-900">
        <div>
          <label className="block text-sm text-gray-400 mb-1">Title</label>
          <input name="title" required className="w-full bg-black border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-amber-500" />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">Category</label>
          <select name="category" required className="w-full bg-black border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-amber-500">
             <option value="photo">Photo Edit</option>
             <option value="ai">AI Creative</option>
             <option value="video">Video</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm text-gray-400 mb-1">Description</label>
          <input name="description" required className="w-full bg-black border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-amber-500" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm text-gray-400 mb-1">Image URL (/images/photo1.jpg or absolute url)</label>
          <input name="imageUrl" required className="w-full bg-black border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-amber-500" />
        </div>
        <button type="submit" className="md:col-span-2 bg-amber-500 text-black py-2 rounded-lg font-medium justify-self-start px-6 hover:bg-amber-400">Add Item</button>
      </form>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map(item => (
          <div key={item.id} className="border border-white/10 rounded-lg bg-neutral-900 overflow-hidden relative group">
            <img src={item.imageUrl} alt={item.title} className="w-full h-40 object-cover opacity-80" onError={e => { e.currentTarget.style.display = 'none'; }} />
            <div className="p-4 relative z-10">
              <span className="text-xs text-amber-500 font-bold uppercase">{item.category}</span>
              <h3 className="font-bold text-white truncate">{item.title}</h3>
              <p className="text-sm text-gray-400 truncate mt-1">{item.description}</p>
            </div>
            <button onClick={() => handleDelete(item.id)} className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded shadow opacity-0 group-hover:opacity-100 transition-opacity">Delete</button>
          </div>
        ))}
        {items.length === 0 && <p className="text-gray-500 col-span-3">No portfolio items found.</p>}
      </div>
    </div>
  );
}
