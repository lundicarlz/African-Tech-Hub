import { PageHeader } from '../components/PageHeader';
import { motion } from 'motion/react';
import { Button } from '../components/ui/button';

export default function CaseStudies() {
  const cases = [
    { title: "Pan-African FinTech Cloud Migration", industry: "Financial Services", result: "99.99% Uptime Achieved", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80" },
    { title: "National Healthcare Data Platform", industry: "Government / Healthcare", result: "3M+ Patient Records Digitized", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80" },
    { title: "Retail AI Supply Chain Automation", industry: "Retail & Logistics", result: "40% Cost Reduction", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80" }
  ];

  return (
    <div>
      <PageHeader 
        title="Case Studies" 
        subtitle="Learn how we have partnered with enterprises to deliver scalable and secure digital solutions."
      />
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cases.map((cs, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl overflow-hidden group hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] hover:border-accent/50 transition-all"
            >
              <div className="h-48 overflow-hidden relative">
                <img src={cs.image} alt={cs.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 mix-blend-luminosity group-hover:mix-blend-normal" referrerPolicy="no-referrer" />
                <div className="absolute top-4 left-4 bg-primary/80 border border-white/10 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full">{cs.industry}</div>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl font-bold mb-3 text-white group-hover:text-accent transition-colors">{cs.title}</h3>
                <div className="text-accent font-semibold mb-6">Outcome: {cs.result}</div>
                <Button className="w-full bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-lg">Read Case Study</Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
