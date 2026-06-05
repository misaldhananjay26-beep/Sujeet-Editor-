import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebase";
import { ContactMessage } from "../../types";
import toast from "react-hot-toast";

export default function AdminMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  
  useEffect(() => {
    const q = query(collection(db, "messages"), orderBy("createdAt", "desc"));
    return onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ContactMessage)));
    });
  }, []);

  const handleDelete = async (id: string) => {
    if (confirm("Delete this message?")) {
      try {
        await deleteDoc(doc(db, "messages", id));
        toast.success("Deleted!");
      } catch(err) {
        toast.error("Failed to delete");
      }
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Contact Messages</h2>

      <div className="space-y-4">
        {messages.map(msg => (
          <div key={msg.id} className="p-5 border border-white/10 rounded-xl bg-neutral-900 group">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 pb-3 border-b border-white/5">
              <div>
                <h3 className="font-bold text-white text-lg">{msg.name}</h3>
                <div className="flex items-center gap-2">
                  <a href={`mailto:${msg.email}`} className="text-amber-500 hover:text-amber-400 text-sm">{msg.email}</a>
                  {msg.service && <span className="px-2 py-0.5 rounded bg-white/10 text-xs text-gray-300">{msg.service}</span>}
                </div>
              </div>
              <div className="flex items-center gap-4 mt-2 sm:mt-0">
                <div className="text-xs text-gray-500">{new Date(msg.createdAt).toLocaleString()}</div>
                <button onClick={() => handleDelete(msg.id)} className="text-red-500 hover:text-red-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">Delete</button>
              </div>
            </div>
            <p className="text-gray-300 text-sm whitespace-pre-wrap">{msg.message}</p>
          </div>
        ))}
        {messages.length === 0 && <p className="text-gray-500">No messages found.</p>}
      </div>
    </div>
  );
}
