import { useState } from 'react';
import { Check } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const plans = [
  {
    name: 'Monthly',
    price: { monthly: 1500, quarterly: 1500, annual: 1500 },
    features: ['Full gym access', '2 group classes/week', 'Locker room access', 'Fitness assessment'],
    highlighted: false,
  },
  {
    name: 'Quarterly',
    price: { monthly: 1200, quarterly: 3600, annual: 1200 },
    features: ['Everything in Monthly', 'Unlimited group classes', '1 personal training session', 'Nutrition consultation', 'Priority booking'],
    highlighted: true,
  },
  {
    name: 'Annual',
    price: { monthly: 999, quarterly: 2997, annual: 11988 },
    features: ['Everything in Quarterly', '4 personal training sessions', 'Custom meal plan', 'Free guest passes', 'Body composition analysis'],
    highlighted: false,
  },
];

export default function Pricing() {
  const ref = useReveal<HTMLDivElement>();
  const [billing, setBilling] = useState<'monthly' | 'quarterly' | 'annual'>('monthly');

  return (
    <section id="pricing" className="relative py-28 lg:py-36">
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand-orange mb-4 block" data-reveal>
            Pricing
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4" data-reveal>
            Choose Your Plan
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto" data-reveal>
            Flexible plans designed to fit your fitness journey and budget.
          </p>
        </div>

        {/* Toggle */}
        <div className="flex justify-center mb-14" data-reveal>
          <div className="inline-flex items-center gap-1 p-1.5 bg-brand-card border border-brand-border rounded-full">
            {(['monthly', 'quarterly', 'annual'] as const).map((b) => (
              <button
                key={b}
                onClick={() => setBilling(b)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold capitalize transition-all duration-300 ${
                  billing === b ? 'bg-brand-orange text-white orange-glow-sm' : 'text-white/60 hover:text-white'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              data-reveal
              className={`relative rounded-3xl p-8 transition-all duration-500 hover:-translate-y-2 ${
                plan.highlighted
                  ? 'bg-gradient-to-b from-brand-orange/15 to-brand-card border-2 border-brand-orange orange-glow'
                  : 'bg-brand-card border border-brand-border hover:border-brand-orange/40'
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-brand-orange text-white text-xs font-bold uppercase tracking-wider">
                  Most Popular
                </span>
              )}
              <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-black">
                  ₹{plan.price[billing].toLocaleString('en-IN')}
                </span>
                <span className="text-white/50 text-sm">/{billing === 'monthly' ? 'month' : billing === 'quarterly' ? 'quarter' : 'year'}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-white/70">
                    <Check className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`block text-center px-6 py-3.5 rounded-2xl font-semibold transition-all duration-300 ${
                  plan.highlighted
                    ? 'bg-brand-orange text-white hover:bg-orange-500 orange-glow-sm'
                    : 'bg-white/5 border border-white/15 text-white hover:bg-white/10'
                }`}
              >
                Get Started
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
