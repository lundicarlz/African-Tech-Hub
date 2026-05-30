import { PageHeader } from '../components/PageHeader';
import { Button } from '../components/ui/button';
import { motion } from 'motion/react';

export default function About() {
  return (
    <div>
      <PageHeader 
        title="About African Tech Hub" 
        subtitle="Empowering Africa's digital transformation since 2014, with a commitment to excellence and innovation."
      />
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl font-bold mb-6 text-white">Our Mission</h2>
            <p className="text-lg text-slate-400 mb-6">
              Empower organizations with innovative technology solutions that drive growth, efficiency, and digital transformation. We believe that technology is the greatest equalizer of our time, and we are dedicated to building robust infrastructures for the continent.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="border-l-4 border-accent pl-4">
                <div className="font-heading text-3xl font-bold text-white">250+</div>
                <div className="text-sm font-medium text-white/50 uppercase tracking-wide">Projects Delivered</div>
              </div>
              <div className="border-l-4 border-accent pl-4">
                <div className="font-heading text-3xl font-bold text-white">15+</div>
                <div className="text-sm font-medium text-white/50 uppercase tracking-wide">Countries</div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
             <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" alt="Team" className="rounded-3xl border border-white/10 shadow-xl w-full opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700" referrerPolicy="no-referrer" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
