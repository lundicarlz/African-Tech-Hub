import { motion } from 'motion/react';
import { ArrowRight, Code, Cpu, Cloud, Shield, BarChart, Lightbulb, CheckCircle2, Building, Play, ChevronRight, Award, Users, Globe2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden min-h-[90vh] flex items-center">
        {/* Abstract Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-3/4 h-3/4 bg-secondary/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-accent/20 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4" />
          <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <motion.div 
              className="max-w-2xl"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 pb-1.5 rounded-full bg-accent/20 border border-accent/30 text-accent font-medium text-sm mb-6">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                Empowering Africa's Enterprise Sector
              </div>
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
                Building Africa's <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-blue-400">Digital Future</span> Through Innovation
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-xl font-light">
                Transforming businesses, governments, and organizations with world-class technology solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-accent text-primary h-14 px-8 text-lg rounded-xl font-bold hover:bg-accent hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all">
                  Start Your Project
                </Button>
                <Button size="lg" className="h-14 px-8 text-lg rounded-xl font-bold bg-white/5 border border-white/10 backdrop-blur-lg hover:bg-white/10 text-white transition-all">
                  View Services
                </Button>
              </div>
              
              <div className="mt-12 flex items-center gap-6 text-sm text-muted-foreground border-t border-white/10 pt-6">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map((i) => (
                    <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Client" className="w-10 h-10 rounded-full border-2 border-primary" />
                  ))}
                </div>
                <div className="flex flex-col">
                  <div className="flex text-yellow-400">
                    {[1,2,3,4,5].map(star => <svg key={star} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>)}
                  </div>
                  <span>Trusted by 500+ enterprises</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              className="relative hidden lg:block"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-primary/50 backdrop-blur-sm aspect-square max-w-lg ml-auto">
                <img 
                  src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80" 
                  alt="African tech professionals collaborating" 
                  className="object-cover w-full h-full opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent"></div>
                
                {/* Floating Cards */}
                <motion.div 
                  initial={{ y: 20, opacity: 0 }} 
                  animate={{ y: 0, opacity: 1 }} 
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-primary">
                      <Shield className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Enterprise Security</h4>
                      <p className="text-sm text-white/70">SOC2 Type II Certified</p>
                    </div>
                  </div>
                  <CheckCircle2 className="w-6 h-6 text-success" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* METRICS & LOGOS */}
      <section className="py-12 border-y border-white/10 bg-white/5 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 text-center">
            {[
              { value: "250+", label: "Projects Delivered" },
              { value: "15+", label: "Countries Served" },
              { value: "300+", label: "Clients Supported" },
              { value: "12+", label: "Years Experience" }
            ].map((metric, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="space-y-2"
              >
                <div className="font-heading text-4xl md:text-5xl font-bold text-white">{metric.value}</div>
                <div className="text-slate-400 font-medium uppercase tracking-wider text-xs">{metric.label}</div>
              </motion.div>
            ))}
          </div>

          <p className="text-center text-sm font-medium text-muted-foreground uppercase tracking-widest mb-8">Trusted by visionary organizations across Africa</p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Standard placeholders for logos */}
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="h-8 flex items-center gap-2 font-heading font-bold text-xl text-primary">
                <Globe2 className="text-accent" /> Partner {i}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="py-24 relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Enterprise Capabilities</h2>
          <p className="text-lg text-muted-foreground">Comprehensive technology solutions designed to accelerate digital transformation and drive operational excellence.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: <Code />, title: "Software Development", desc: "Custom web, mobile, and enterprise applications built with modern stacks." },
            { icon: <Cpu />, title: "Artificial Intelligence", desc: "Machine learning, AI agents, and predictive analytics to automate operations." },
            { icon: <Cloud />, title: "Cloud Solutions", desc: "Secure migrations, AWS/Azure infrastructure, and robust DevOps." },
            { icon: <Shield />, title: "Cybersecurity", desc: "End-to-end security operations, compliance, and threat monitoring." },
            { icon: <BarChart />, title: "Data Analytics", desc: "Business intelligence dashboards and enterprise data warehousing." },
            { icon: <Lightbulb />, title: "IT Consulting", desc: "Strategic technology roadmaps and digital transformation advisory." }
          ].map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col gap-2 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] hover:border-accent/50 transition-all cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/20 text-accent flex items-center justify-center mb-4 transition-colors">
                {service.icon}
              </div>
              <h3 className="font-bold text-xl">{service.title}</h3>
              <p className="text-slate-400 leading-relaxed mb-4 text-sm">{service.desc}</p>
              <div className="flex items-center text-accent font-bold text-sm transition-colors mt-auto">
                Learn More <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">Why African Tech Hub?</h2>
              <p className="text-xl text-muted-foreground font-light mb-10">We combine deep local market expertise with global engineering standards to deliver solutions that actually work.</p>
              
              <div className="space-y-6">
                {[
                  { title: "African Market Expertise", desc: "Built by teams who deeply understand infrastructure challenges, payment gateways, and local compliance." },
                  { title: "Global Engineering Standards", desc: "Following ISO standards, clean architecture, and rigorous QA processes for enterprise reliability." },
                  { title: "End-to-End Delivery", desc: "From ideation and architecture to development, deployment, and 24/7 managed support." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="mt-1 bg-accent/20 text-accent rounded-full p-1.5 h-fit">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">{item.title}</h4>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80" alt="Team working" className="rounded-2xl object-cover h-64 w-full" referrerPolicy="no-referrer" />
                <img src="https://images.unsplash.com/photo-1573164574572-cb89e39749b4?auto=format&fit=crop&w=600&q=80" alt="Meeting" className="rounded-2xl object-cover h-64 w-full mt-8" referrerPolicy="no-referrer" />
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-primary p-6 rounded-2xl shadow-xl max-w-[200px] text-center">
                <Award className="w-10 h-10 mx-auto mb-3" />
                <p className="font-bold font-heading text-xl">Top Tech Partner</p>
                <p className="text-sm">2026 Awards</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto rounded-3xl p-10 md:p-16 text-center shadow-[0_0_50px_rgba(30,64,175,0.2)] bg-gradient-to-br from-white/10 to-transparent border border-white/10 backdrop-blur-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-[80px]" />
          <div className="relative z-10">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">Ready to Transform Your Organization?</h2>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto font-light">
              Schedule a strategy session with our technical architects to discuss your challenges and blueprint a solution.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" className="bg-accent text-primary h-14 px-10 text-lg rounded-xl font-bold hover:bg-accent hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all">
                Schedule Your Strategy Session
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
