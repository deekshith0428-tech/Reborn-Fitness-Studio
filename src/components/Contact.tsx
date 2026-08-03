import { useState } from 'react';
import { MapPin, Phone, Clock, Send } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

export default function Contact() {
  const ref = useReveal<HTMLDivElement>();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="relative py-28 lg:py-36">
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand-orange mb-4 block" data-reveal>
            Contact
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4" data-reveal>
            Get In Touch
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto" data-reveal>
            Ready to begin? Request a callback and we'll reach out to you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left - info */}
          <div className="space-y-6" data-reveal>
            <div className="bg-brand-card border border-brand-border rounded-2xl p-6 flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 rounded-xl bg-brand-orange/10 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-brand-orange" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Address</h3>
                <p className="text-white/50">National flag park, Ameen Abbas Nagar Park Rd, above Indiramma community hall, beside skandanshi cloud 9, Ameen Abbas Nagar, Kurnool, Andhra Pradesh 518006</p>
              </div>
            </div>

            <div className="bg-brand-card border border-brand-border rounded-2xl p-6 flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 rounded-xl bg-brand-orange/10 flex items-center justify-center">
                <Phone className="w-6 h-6 text-brand-orange" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Phone</h3>
                <p className="text-white/50">077025 50477</p>
              </div>
            </div>

            <div className="bg-brand-card border border-brand-border rounded-2xl p-6 flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 rounded-xl bg-brand-orange/10 flex items-center justify-center">
                <Clock className="w-6 h-6 text-brand-orange" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Opening Hours</h3>
                <p className="text-white/50">Mon - Sat: 5:00 AM - 11:00 PM</p>
                <p className="text-white/50">Sunday: 6:00 AM - 9:00 PM</p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-brand-border h-64">
              <iframe
                title="Gym Location"
                src="https://maps.google.com/maps?q=Kurnool%20Ameen%20Abbas%20Nagar&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right - form */}
          <div data-reveal>
            <form onSubmit={handleSubmit} className="bg-brand-card border border-brand-border rounded-3xl p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Name" name="name" type="text" placeholder="Your name" />
                <Field label="Email" name="email" type="email" placeholder="you@email.com" />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Phone" name="phone" type="tel" placeholder="+91 98765 43210" />
                <div>
                  <label className="block text-sm text-white/60 mb-2">Fitness Goal</label>
                  <select className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-white focus:border-brand-orange outline-none transition-colors">
                    <option>Weight Loss</option>
                    <option>Muscle Building</option>
                    <option>General Fitness</option>
                    <option>Personal Training</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm text-white/60 mb-2">Preferred Time</label>
                <select className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-white focus:border-brand-orange outline-none transition-colors">
                  <option>Morning (5 AM - 10 AM)</option>
                  <option>Afternoon (10 AM - 4 PM)</option>
                  <option>Evening (4 PM - 11 PM)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-white/60 mb-2">Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your goals..."
                  className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-white focus:border-brand-orange outline-none transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-brand-orange text-white font-semibold hover:bg-orange-500 transition-all duration-300 orange-glow-sm"
              >
                <Send className="w-4 h-4" />
                {submitted ? 'Request Sent!' : 'Request Callback'}
              </button>
              {submitted && (
                <p className="text-center text-brand-orange text-sm">We'll call you within 24 hours!</p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type, placeholder }: { label: string; name: string; type: string; placeholder: string }) {
  return (
    <div>
      <label className="block text-sm text-white/60 mb-2">{label}</label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-white focus:border-brand-orange outline-none transition-colors"
      />
    </div>
  );
}
