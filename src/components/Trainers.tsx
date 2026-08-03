import { Instagram, Twitter, Linkedin } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const trainers = [
  { name: 'Abuzar', role: 'Head Strength Coach', img: 'https://images.pexels.com/photos/23414745/pexels-photo-23414745.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { name: 'Mohan', role: 'CrossFit Specialist', img: 'https://images.pexels.com/photos/21633393/pexels-photo-21633393.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { name: 'Khushi', role: 'Yoga & Wellness Coach', img: 'https://images.pexels.com/photos/6739123/pexels-photo-6739123.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
];

export default function Trainers() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="trainers" className="relative py-28 lg:py-36">
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand-orange mb-4 block" data-reveal>
            Our Trainers
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4" data-reveal>
            Meet the Experts
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto" data-reveal>
            Certified professionals dedicated to your transformation.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {trainers.map((t) => (
            <div
              key={t.name}
              data-reveal
              className="group relative rounded-3xl overflow-hidden cursor-pointer hover:-translate-y-3 transition-transform duration-500"
            >
              <div className="relative h-[440px] overflow-hidden">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-transparent" />
                <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-brand-dark/10 transition-colors duration-500" />

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="text-brand-orange text-sm font-semibold uppercase tracking-wider mb-1 block">{t.role}</span>
                  <h3 className="text-2xl font-bold mb-3">{t.name}</h3>
                  <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <a href="#" className="w-9 h-9 rounded-full bg-white/10 backdrop-blur flex items-center justify-center hover:bg-brand-orange transition-colors" aria-label={`${t.name} Instagram`}>
                      <Instagram className="w-4 h-4 text-white" />
                    </a>
                    <a href="#" className="w-9 h-9 rounded-full bg-white/10 backdrop-blur flex items-center justify-center hover:bg-brand-orange transition-colors" aria-label={`${t.name} Twitter`}>
                      <Twitter className="w-4 h-4 text-white" />
                    </a>
                    <a href="#" className="w-9 h-9 rounded-full bg-white/10 backdrop-blur flex items-center justify-center hover:bg-brand-orange transition-colors" aria-label={`${t.name} LinkedIn`}>
                      <Linkedin className="w-4 h-4 text-white" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
