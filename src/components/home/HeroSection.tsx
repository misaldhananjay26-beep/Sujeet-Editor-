import { motion } from "motion/react";

export default function HeroSection() {
  return (
    <section id="top" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#050505]">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=2000&auto=format&fit=crop')] opacity-[0.03] mix-blend-overlay pointer-events-none"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center mt-20">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-xs font-medium tracking-widest uppercase text-amber-500">
            Sujeet Editor
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 text-white drop-shadow-lg">
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500">Video</span> <br className="hidden md:block" />
            &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-300 to-blue-500">Photo Editor</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto font-light">
            "Turning Moments Into Masterpieces"
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#portfolio" 
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-semibold rounded-full hover:scale-105 transition-transform shadow-[0_0_20px_rgba(245,158,11,0.3)]"
            >
              View Portfolio
            </a>
            <a 
              href="https://wa.me/918542962865" 
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-white/5 text-white font-medium rounded-full border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all backdrop-blur-sm"
            >
              Hire Me (WhatsApp)
            </a>
            <a 
              href="https://instagram.com/sujeeteditor" 
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-transparent text-gray-300 hover:text-white font-medium rounded-full transition-colors flex items-center justify-center gap-2"
            >
              View Instagram &rarr;
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
