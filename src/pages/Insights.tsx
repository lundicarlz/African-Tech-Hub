import { PageHeader } from '../components/PageHeader';

export default function Insights() {
  return (
    <div>
      <PageHeader 
        title="Insights & Blog" 
        subtitle="Expert perspectives on AI, cloud computing, cybersecurity, and digital transformation."
      />
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center min-h-[50vh] flex flex-col items-center justify-center">
        <h2 className="font-heading text-2xl font-bold text-white mb-4">Content Repository Updating</h2>
        <p className="text-slate-400 max-w-md mx-auto">We are currently migrating our latest engineering briefs and strategy articles to this new platform. Please check back soon.</p>
      </div>
    </div>
  );
}
