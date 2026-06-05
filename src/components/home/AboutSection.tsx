import { motion } from "motion/react";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden relative group border border-white/5 shadow-[0_0_40px_rgba(245,158,11,0.05)]"
          >
            <div className="w-full h-full bg-neutral-900 border border-white/5 flex items-center justify-center relative">
              <img 
                src="https://images.unsplash.com/photo-1576404739504-89c0a6b7d6ff?q=80&w=1200&auto=format&fit=crop" 
                alt="Sujeet" 
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/images/photo1.jpg';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
            </div>
          </motion.div>
          
          <motion.div
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">About Me</h2>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                Hi, I'm Sujeet. I'm a professional freelance editor specializing in video editing, cinematic photo retouching, and AI-driven creative design.
              </p>
              <p>
                My approach is simple: I focus on clean, high-quality edits that tell a compelling story. Whether it's crafting seamless transitions for Instagram or highly stylized motion graphics for YouTube, I bring precision and a cinematic eye to every frame.
              </p>
              <p>
                From striking photo manipulations to fast-paced viral reels, I turn ordinary footage into captivating visual experiences.
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-3 gap-6">
              <div className="flex flex-col">
                <span className="text-4xl font-bold text-amber-500">200+</span>
                <span className="text-xs text-gray-500 uppercase tracking-widest mt-2 font-medium">Projects<br/>Completed</span>
              </div>
              <div className="flex flex-col border-l border-white/10 pl-6">
                <span className="text-4xl font-bold text-blue-500">150+</span>
                <span className="text-xs text-gray-500 uppercase tracking-widest mt-2 font-medium">Happy<br/>Clients</span>
              </div>
              <div className="flex flex-col border-l border-white/10 pl-6">
                <span className="text-4xl font-bold text-white">500+</span>
                <span className="text-xs text-gray-500 uppercase tracking-widest mt-2 font-medium">Reels<br/>Edited</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
