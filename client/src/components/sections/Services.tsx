import { motion } from "framer-motion";
import { Smartphone, Layout, MessageSquare } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const services = [
  {
    icon: Layout,
    title: "Responsive Web Design",
    description: "Sites that adapt perfectly to desktops, tablets, and smartphones.",
  },
  {
    icon: Smartphone,
    title: "Mobile Optimization",
    description: "Fluid user experience designed with mobile-first thinking in mind.",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp Integration",
    description: "Direct chat buttons and contact forms to capture leads instantly.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge className="mb-4 bg-green-100 text-secondary hover:bg-green-100 border-none px-4 py-1">Services</Badge>
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-slate-900">
            Everything You Need
          </h2>
          <p className="text-slate-600">
            Integral solutions so you don't have to worry about technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-slate-50 hover:bg-white border border-transparent hover:border-slate-100 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <service.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
