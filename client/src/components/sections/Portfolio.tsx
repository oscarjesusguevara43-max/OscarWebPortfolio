import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import restaurantImg from "@assets/generated_images/restaurant_website_mockup_on_screen.png";
import plumberImg from "@assets/generated_images/plumber_website_mockup_on_screen.png";
import electricianImg from "@assets/generated_images/electrician_website_mockup_on_screen.png";

const projects = [
  {
    title: "Restaurante Sabor & Leña",
    category: "Gastronomía",
    description: "Sitio web elegante con menú digital, reservas en línea y galería de platos.",
    image: restaurantImg,
    tags: ["Reservas", "Menú Digital", "Instagram Feed"],
  },
  {
    title: "Plomería Rápida 24/7",
    category: "Servicios del Hogar",
    description: "Landing page de alta conversión para servicios de emergencia. Botones de llamada rápida.",
    image: plumberImg,
    tags: ["Lead Gen", "Click-to-Call", "SEO Local"],
  },
  {
    title: "ElectroMaster Soluciones",
    category: "Servicios Técnicos",
    description: "Sitio corporativo para empresa de electricidad industrial y residencial.",
    image: electricianImg,
    tags: ["Catálogo", "Formulario Cotización", "Blog"],
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge className="mb-4 bg-blue-100 text-primary hover:bg-blue-100 border-none px-4 py-1">Portafolio</Badge>
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-slate-900">
            Trabajos recientes
          </h2>
          <p className="text-slate-600">
            Cada proyecto es único y está diseñado para cumplir objetivos comerciales específicos.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300 group bg-white h-full flex flex-col">
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button variant="secondary" className="gap-2">
                      Ver Demo <ExternalLink size={16} />
                    </Button>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">{project.category}</span>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="pt-0 border-t border-slate-100 mt-auto p-6">
                  <Button variant="ghost" className="w-full justify-between hover:text-primary hover:bg-blue-50 group-hover:translate-x-1 transition-all p-0 h-auto">
                    Ver detalles del proyecto <ArrowUpRight size={16} />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
