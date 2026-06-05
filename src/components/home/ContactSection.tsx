import { useState } from "react";
import { motion } from "motion/react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../firebase";
import toast from "react-hot-toast";

export default function ContactSection() {
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      service: formData.get("service") as string,
      message: formData.get("message") as string,
      createdAt: Date.now()
    };

    try {
      await addDoc(collection(db, "messages"), data);
      toast.success("Message sent successfully!");
      (e.target as HTMLFormElement).reset();
    } catch(err) {
      toast.error("Failed to send message. Please try WhatsApp.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#0a0a0a] relative">
       <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
         <motion.div
           initial={{ opacity: 0, x: -20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
         >
           <h2 className="text-3xl md:text-5xl font-bold mb-6">Let's Work Together</h2>
           <p className="text-gray-400 mb-10 text-lg">
             Ready to turn your vision into a masterpiece? Send me a message or contact me directly via WhatsApp.
           </p>

           <div className="space-y-6">
              <div className="p-6 rounded-3xl bg-neutral-900/50 backdrop-blur-md border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-[50px] transition-all duration-500 group-hover:bg-amber-500/20" />
                <a href="mailto:sujeetguptaofficial38@gmail.com" className="flex items-center gap-4 text-white hover:text-amber-500 transition-colors relative z-10">
                   <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-amber-500/10">
                     <span className="text-xl">✉️</span>
                   </div>
                   <div className="flex flex-col">
                     <span className="text-sm text-gray-400">Email</span>
                     <span className="font-medium">sujeetguptaofficial38@gmail.com</span>
                   </div>
                </a>
              </div>

              <div className="p-6 rounded-3xl bg-neutral-900/50 backdrop-blur-md border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-[50px] transition-all duration-500 group-hover:bg-green-500/20" />
                <a href="https://wa.me/918542962865" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-white hover:text-green-500 transition-colors relative z-10">
                   <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-green-500/10">
                     <span className="text-xl">💬</span>
                   </div>
                   <div className="flex flex-col">
                     <span className="text-sm text-gray-400">WhatsApp</span>
                     <span className="font-medium">+91 8542962865</span>
                   </div>
                </a>
              </div>
           </div>
         </motion.div>

         <motion.div
           initial={{ opacity: 0, x: 20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="bg-neutral-900 border border-white/5 p-8 rounded-3xl"
         >
           <form onSubmit={handleSubmit} className="space-y-6">
             <div>
               <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
               <input name="name" required type="text" className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors" placeholder="Your name" />
             </div>
             <div>
               <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
               <input name="email" required type="email" className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors" placeholder="your@email.com" />
             </div>
             <div>
               <label className="block text-sm font-medium text-gray-400 mb-2">Service Needed</label>
               <select name="service" required className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors">
                 <option>Video Editing</option>
                 <option>Photo Editing</option>
                 <option>AI Creative Art</option>
                 <option>Other</option>
               </select>
             </div>
             <div>
               <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
               <textarea name="message" required rows={4} className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors resize-none" placeholder="Tell me about your project..."></textarea>
             </div>
             <button type="submit" disabled={sending} className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-black py-4 rounded-xl font-bold hover:scale-[1.02] transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(245,158,11,0.2)]">
               {sending ? "Sending..." : "Send Message"}
             </button>
           </form>
         </motion.div>
       </div>
    </section>
  );
}
