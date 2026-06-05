import { Link } from "react-router-dom";
import { Instagram, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 pb-24 md:pb-12 text-gray-400 text-sm">
      <div className="max-w-7xl mx-auto px-6 grid gap-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link to="/" className="text-xl font-medium tracking-tight text-white mb-4 block">
           Sujeet <span className="text-amber-500">Editor</span>
          </Link>
          <p className="max-w-sm mb-6">
            Turning moments into clean, engaging edits. Professional video editing, photo retouching, and AI creative solutions.
          </p>
          <div className="flex items-center gap-4">
             <a href="https://instagram.com/sujeeteditor" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-amber-500 hover:text-white transition-colors">
               <Instagram size={18} />
             </a>
             <a href="mailto:contact@sujeeteditor.com" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-amber-500 hover:text-white transition-colors">
               <Mail size={18} />
             </a>
             <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-amber-500 hover:text-white transition-colors">
               <Phone size={18} />
             </a>
          </div>
        </div>
        
        <div>
          <h3 className="text-white font-medium mb-4">Links</h3>
          <ul className="space-y-2">
            <li><a href="/#about" className="hover:text-amber-500 transition-colors">About</a></li>
            <li><a href="/#services" className="hover:text-amber-500 transition-colors">Services</a></li>
            <li><a href="/#portfolio" className="hover:text-amber-500 transition-colors">Portfolio</a></li>
            <li><a href="/#pricing" className="hover:text-amber-500 transition-colors">Pricing</a></li>
          </ul>
        </div>
        
        <div>
           <h3 className="text-white font-medium mb-4">Admin</h3>
           <ul className="space-y-2">
             <li><Link to="/admin" className="hover:text-amber-500 transition-colors">Admin Login</Link></li>
           </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between">
        <p>© {new Date().getFullYear()} Sujeet Editor. All rights reserved.</p>
      </div>
    </footer>
  );
}
