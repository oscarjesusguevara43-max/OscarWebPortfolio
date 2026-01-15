import { motion } from "framer-motion";
import { Smartphone, Layout, Search, MessageSquare, Server, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const services = [
  {
    icon: Layout,
    title: "Diseño Web Responsive",
    description: "Sitios que se adaptan perfectamente a computadoras, tablets y celulares.",
  },
  {
    icon: Smartphone,
    title: "Optimización Móvil",
    description: "Experiencia de usuario fluida diseñada pensando primero en dispositivos móviles.",
  },
  {
    icon: MessageSquare,
    title: "Integración WhatsApp",
    description: "Botones de chat directo y formularios de contacto para captar leads al instante.",
  },
  {
    icon: Search,
    title: "SEO Local Básico",
    description: "Configuración para que tu negocio aparezca en las búsquedas de tu zona.",
  },
  {
    icon: Server,
    title: "Hosting y Dominio",
    description: "Me encargo de toda la configuración técnica. Tu sitio siempre en línea.",
  },
  {
    icon: Wrench,
    title: "Mantenimiento",
    description: "Actualizaciones mensuales y copias de seguridad para tu tranquilidad.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge className="mb-4 bg-green-100 text-secondary hover:bg-green-100 border-none px-4 py-1">Servicios</Badge>
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-slate-900">
            Todo lo que necesitas
          </h2>
          <p className="text-slate-600">
            Soluciones integrales para que no tengas que preocuparte por la tecnología.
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
