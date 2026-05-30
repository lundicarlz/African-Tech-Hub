import { PageHeader } from '../components/PageHeader';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Solutions() {
  const industries = [
    "Financial Services", 
    "Healthcare", 
    "Education", 
    "Government", 
    "Agriculture", 
    "Retail", 
    "Logistics"
  ];

  return (
    <div>
      <PageHeader 
        title="Industry Solutions" 
        subtitle="Purpose-built technologies for complex industry challenges."
      />
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map(industry => (
            <div key={industry} className="group flex flex-col justify-between p-8 bg-white/5 backdrop-blur-md border border-white/10 hover:border-accent/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] transition-all rounded-3xl cursor-pointer">
              <div>
                <h3 className="font-heading text-2xl font-bold mb-4 text-white group-hover:text-accent transition-colors">{industry}</h3>
                <p className="text-slate-400 mb-8">Digital transformation strategies and specialized modules designed for the unique compliance and operational needs of the {industry.toLowerCase()} sector.</p>
              </div>
              <Link to="#" className="inline-flex items-center text-accent font-semibold group-hover:text-white transition-colors">
                View Solutions <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
