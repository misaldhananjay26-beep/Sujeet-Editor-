import { motion } from "motion/react";
import { Video, Image, Sparkles } from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      title: "Video Editing",
      description: "Fast-paced reels, polished YouTube videos, and engaging short-form content designed to capture attention.",
      icon: <Video size={32} className="text-amber-500" />
    },
    {
      title: "Photo Editing",
      description: "Professional retouching, color grading, and manipulation to make every image stand out perfectly.",
      icon: <Image size={32} className="text-blue-500" />
    },
    {
      title: "AI Creative Work",
      description: "Leveraging cutting-edge AI tools to generate unique assets, enhance quality, and explore creative boundaries.",
      icon: <Sparkles size={32} className="text-purple-500" />
    }
  ];

  return (
    <section id="services" className="py-24 bg-neutral-950 relative border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">My Services</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Specialized creative solutions to elevate your brand's visual identity.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((svc, idx) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-black border border-white/5 p-8 rounded-3xl hover:border-white/10 transition-colors group"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                {svc.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{svc.title}</h3>
              <p className="text-gray-400 leading-relaxed">{svc.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
