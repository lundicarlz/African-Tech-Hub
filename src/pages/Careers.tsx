import { PageHeader } from '../components/PageHeader';
import { Button } from '../components/ui/button';

export default function Careers() {
  return (
    <div>
      <PageHeader 
        title="Careers at African Tech Hub" 
        subtitle="Join the leading engineers, designers, and strategists shaping the continent's digital landscape."
      />
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white/5 border border-white/10 text-white rounded-3xl p-12 text-center md:text-left md:flex items-center justify-between shadow-2xl relative overflow-hidden backdrop-blur-xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-[80px]" />
          <div className="max-w-2xl relative z-10">
            <h2 className="font-heading text-3xl font-bold mb-4">Build products that matter</h2>
            <p className="text-white/80 text-lg mb-8 md:mb-0">We are always looking for exceptional talent to join our remote-first teams spanning across 10+ African countries.</p>
          </div>
          <div className="relative z-10">
            <Button size="lg" className="bg-accent text-primary font-bold hover:bg-accent hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all">View Open Positions</Button>
          </div>
        </div>

        <div className="mt-24 grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-16 h-16 bg-white/5 border border-white/10 backdrop-blur-md mx-auto rounded-2xl flex items-center justify-center text-accent text-2xl font-bold mb-4">🌍</div>
              <h3 className="font-heading font-bold text-xl mb-2 text-white">Remote-First Culture</h3>
              <p className="text-slate-400">Work from anywhere. We value output over seat time.</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-white/5 border border-white/10 backdrop-blur-md mx-auto rounded-2xl flex items-center justify-center text-accent text-2xl font-bold mb-4">🚀</div>
              <h3 className="font-heading font-bold text-xl mb-2 text-white">High-Impact Projects</h3>
              <p className="text-slate-400">Solve critical infrastructure and enterprise challenges.</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-white/5 border border-white/10 backdrop-blur-md mx-auto rounded-2xl flex items-center justify-center text-accent text-2xl font-bold mb-4">📚</div>
              <h3 className="font-heading font-bold text-xl mb-2 text-white">Continuous Learning</h3>
              <p className="text-slate-400">Annual stipends for courses, certifications, and conferences.</p>
            </div>
        </div>
      </div>
    </div>
  );
}
