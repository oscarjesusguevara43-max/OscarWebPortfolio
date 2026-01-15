import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import veganImg from "@assets/generated_images/vegan_restaurant_website_mockup_preview.png";
import plumberImg from "@assets/generated_images/plumber_service_website_mockup_preview.png";
import electricianImg from "@assets/generated_images/electrician_website_mockup_on_screen.png";

const projects = [
  {
    title: "Punto Vegano",
    category: "Gastronomy",
    description: "Modern vegan restaurant website with digital menu and reservation system.",
    image: veganImg,
    url: "https://punto-vegano.vercel.app/",
    tags: ["Reservations", "Digital Menu", "Modern Design"],
  },
  {
    title: "Plumber Services",
    category: "Home Services",
    description: "High-conversion landing page for emergency plumbing services. Quick booking features.",
    image: plumberImg,
    url: "https://servicio-plomero.vercel.app/",
    tags: ["Lead Gen", "Click-to-Call", "Local SEO"],
  },
  {
    title: "ElectroMaster Solutions",
    category: "Technical Services",
    description: "Corporate website for industrial and residential electrical solutions.",
    image: electricianImg,
    url: "#",
    tags: ["Catalog", "Quote Form", "Blog"],
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge className="mb-4 bg-blue-100 text-primary hover:bg-blue-100 border-none px-4 py-1">Portfolio</Badge>
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-slate-900">
            Recent Work
          </h2>
          <p className="text-slate-600">
            Each project is unique and designed to meet specific business goals.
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
                    <Button 
                      variant="secondary" 
                      className="gap-2"
                      onClick={() => window.open(project.url, "_blank")}
                    >
                      View Demo <ExternalLink size={16} />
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
                  <Button 
                    variant="ghost" 
                    className="w-full justify-between hover:text-primary hover:bg-blue-50 group-hover:translate-x-1 transition-all p-0 h-auto"
                    onClick={() => window.open(project.url, "_blank")}
                  >
                    View project details <ArrowUpRight size={16} />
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
