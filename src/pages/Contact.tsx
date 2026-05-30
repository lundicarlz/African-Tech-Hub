import { PageHeader } from '../components/PageHeader';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Phone, Mail, MapPin, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <div>
      <PageHeader 
        title="Contact Us" 
        subtitle="Schedule a consultation with our enterprise architects or request a proposal for your project."
      />
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-12"
          >
            <div>
              <h2 className="font-heading text-3xl font-bold mb-6 text-white">Get in touch</h2>
              <p className="text-lg text-slate-400">Whether you're looking to migrate to the cloud, build a custom application, or bolster your cybersecurity, our team is ready to assist.</p>
            </div>

            <div className="space-y-6 text-slate-400">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 border border-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-accent">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold text-white">Email</div>
                  <div>hello@africantechhub.com</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 border border-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-accent">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold text-white">Phone</div>
                  <div>+254 700 000 000 (HQ)</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 border border-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-accent">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold text-white">WhatsApp</div>
                  <div>Available 24/7 for enterprise support</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 border border-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-accent">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold text-white">Headquarters</div>
                  <div>Kigali Innovation City, Rwanda</div>
                </div>
              </div>
            </div>
            
            <div className="pt-6 border-t border-white/10">
              <h3 className="font-heading font-bold text-xl mb-4 text-white">Ready for a Strategy Session?</h3>
              <Button className="w-full sm:w-auto bg-white/5 border border-white/10 text-white hover:bg-white/10 rounded-xl">
                Book via Calendly
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/5 border border-white/10 p-8 rounded-3xl shadow-xl backdrop-blur-xl hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] transition-all"
          >
            <h3 className="font-heading text-2xl font-bold mb-6 text-white">Send a Message</h3>
            <form className="space-y-6 text-white" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">First Name</label>
                  <Input placeholder="John" className="bg-white/5 border-white/10" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Last Name</label>
                  <Input placeholder="Doe" className="bg-white/5 border-white/10" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Corporate Email</label>
                <Input type="email" placeholder="john@company.com" className="bg-white/5 border-white/10" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Company Name</label>
                <Input placeholder="Organization Ltd" className="bg-white/5 border-white/10" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Service Interest</label>
                <select className="flex h-10 w-full items-center justify-between rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background">
                  <option value="">Select a service</option>
                  <option value="software">Software Development</option>
                  <option value="cloud">Cloud Migration</option>
                  <option value="cyber">Cybersecurity</option>
                  <option value="ai">AI / Data</option>
                  <option value="other">Other / General</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Project Details</label>
                <Textarea placeholder="Briefly describe your challenges and timeline..." className="min-h-[120px] bg-white/5 border-white/10" />
              </div>
              <Button className="w-full h-12 text-md bg-accent text-primary font-bold hover:bg-accent hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all rounded-xl" type="submit">Submit Request</Button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
