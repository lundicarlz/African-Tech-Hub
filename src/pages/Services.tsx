import { PageHeader } from '../components/PageHeader';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function Services() {
  const services = [
    {
      title: "Custom Software Development",
      description: "We build scalable, secure, and robust web applications, enterprise platforms, and SaaS products tailored to your business needs.",
      features: ["Web Applications", "Enterprise Platforms", "SaaS Solutions"]
    },
    {
      title: "Mobile App Development",
      description: "Native and cross-platform mobile experiences that engage users and drive business value across iOS and Android.",
      features: ["Android native", "iOS native", "React Native / Flutter"]
    },
    {
      title: "Artificial Intelligence",
      description: "Integrate intelligent features into your workflows. We deploy AI agents, build machine learning models, and implement generative AI.",
      features: ["AI Agents", "Machine Learning", "Generative AI"]
    },
    {
      title: "Cloud Services",
      description: "Modernize your infrastructure. We handle secure migrations, architect scalable environments, and implement robust DevOps pipelines.",
      features: ["Cloud Migration", "AWS/Azure Infrastructure", "DevOps & CI/CD"]
    },
    {
      title: "Cybersecurity",
      description: "Protect your enterprise assets with comprehensive security assessments, continuous monitoring, and threat response.",
      features: ["Security Assessments", "Continuous Monitoring", "Compliance Audits"]
    },
    {
      title: "Data Analytics",
      description: "Turn raw data into actionable intelligence with interactive dashboards, predictive modeling, and data warehousing.",
      features: ["BI Dashboards", "Data Warehousing", "Predictive Analytics"]
    }
  ];

  return (
    <div>
      <PageHeader 
        title="Enterprise Services" 
        subtitle="End-to-end technology solutions to accelerate your digital transformation journey."
      />
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="border border-white/10 rounded-3xl p-8 bg-white/5 backdrop-blur-md hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] transition-all"
            >
              <h3 className="font-heading text-2xl font-bold mb-4 text-white">{service.title}</h3>
              <p className="text-slate-400 mb-6 text-lg">{service.description}</p>
              
              <div className="space-y-3 mb-8">
                {service.features.map(feature => (
                  <div key={feature} className="flex items-center gap-3">
                    <CheckCircle2 className="text-accent w-5 h-5 flex-shrink-0" />
                    <span className="font-medium text-slate-300">{feature}</span>
                  </div>
                ))}
              </div>
              
              <Button className="w-full bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-xl">Explore Service details</Button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
