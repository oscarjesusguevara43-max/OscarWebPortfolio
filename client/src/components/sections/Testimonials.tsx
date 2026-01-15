import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    text: "Carlos me entregó el sitio en 3 días, ¡ya estoy recibiendo más llamadas! Mis clientes dicen que es muy fácil reservar mesa ahora.",
    author: "Roberto Gomez",
    role: "Dueño de Restaurante",
    stars: 5,
  },
  {
    text: "Necesitaba algo simple pero profesional para mi negocio de plomería. El resultado superó mis expectativas. Muy recomendado.",
    author: "Miguel Angel",
    role: "Plomero Independiente",
    stars: 5,
  },
  {
    text: "Excelente servicio y atención. El sitio carga rapidísimo y se ve genial en el celular. Oscar sabe lo que hace.",
    author: "Ana Martinez",
    role: "Arquitecta",
    stars: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-primary text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-white">
            Clientes Felices
          </h2>
          <p className="text-blue-100 max-w-2xl mx-auto">
            La satisfacción de mis clientes es mi mejor carta de presentación.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10 relative"
            >
              <Quote className="absolute top-6 right-6 text-white/20" size={48} />
              <div className="flex gap-1 mb-6 text-yellow-400">
                {[...Array(testimonial.stars)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="text-lg text-blue-50 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              <div>
                <h4 className="font-bold text-white">{testimonial.author}</h4>
                <p className="text-sm text-blue-200">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
