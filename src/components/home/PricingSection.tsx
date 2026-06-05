import { motion } from "motion/react";
import { Check } from "lucide-react";

export default function PricingSection() {
  const plans = [
    {
      name: "Starter",
      price: "₹99",
      description: "Perfect for quick IG Reels & basic edits.",
      features: ["Up to 30s video", "Basic color grading", "Standard text overlays", "1 Revision"],
      highlight: false
    },
    {
      name: "Standard",
      price: "₹299",
      description: "Ideal for YouTube Shorts & high-quality content.",
      features: ["Up to 60s video", "Pro color grading", "Custom typography", "Motion graphics", "2 Revisions"],
      highlight: false
    },
    {
      name: "Premium",
      price: "₹699",
      description: "For long-form videos & cinematic storytelling.",
      features: ["Up to 10 min video", "Cinematic color grading", "Advanced VFX & transitions", "AI-based enhancements", "Premium sound design", "Unlimited Revisions"],
      highlight: true
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-[#050505] relative border-t border-white/5 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-amber-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Pricing Packages</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Affordable rates for premium quality edits.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className={`rounded-3xl p-8 relative flex flex-col ${
                plan.highlight 
                  ? "bg-gradient-to-b from-neutral-900 to-black border-2 border-amber-500/30 shadow-[0_0_40px_rgba(245,158,11,0.1)]" 
                  : "bg-neutral-900 border border-white/5"
              }`}
            >
              {plan.highlight && (
                <div className="absolute top-0 right-6 transform -translate-y-1/2">
                   <div className="bg-amber-500 text-black text-xs font-bold uppercase tracking-widest py-1.5 px-4 rounded-full shadow-lg">
                     Recommended
                   </div>
                </div>
              )}
              <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
              <p className="text-gray-400 text-sm mb-6 flex-grow">{plan.description}</p>
              <div className="mb-8">
                <span className="text-4xl font-bold text-white mb-1 block">{plan.price}</span>
                <span className="text-sm text-gray-500 uppercase tracking-widest">per project</span>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-3">
                    <Check size={18} className={plan.highlight ? "text-amber-500 shrink-0" : "text-white/40 shrink-0"} />
                    <span className="text-gray-300 text-sm">{f}</span>
                  </li>
                ))}
              </ul>
              <a 
                href={`https://wa.me/918542962865?text=I'm interested in the ${plan.name} plan.`}
                target="_blank"
                rel="noreferrer"
                className={`w-full py-4 rounded-full font-medium transition-all text-center ${
                  plan.highlight
                    ? "bg-gradient-to-r from-amber-500 to-amber-600 text-black hover:scale-105 shadow-[0_0_20px_rgba(245,158,11,0.2)]"
                    : "bg-white/5 text-white hover:bg-white/10"
                }`}
              >
                Choose {plan.name}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
