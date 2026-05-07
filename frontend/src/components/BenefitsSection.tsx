import { Shield, Truck, HeadphonesIcon, Award, Leaf, FlaskConical } from 'lucide-react';

const benefits = [
  {
    icon: Shield,
    title: 'Quality Certified',
    description: 'All products manufactured to GMP pharmaceutical standards and independently tested by ELAB Analytic GmbH.',
  },
  {
    icon: FlaskConical,
    title: 'NTC® Technology',
    description: 'Our patented Nutrient Transport Concept delivers nutrients precisely when and where your body needs them.',
  },
  {
    icon: Award,
    title: 'Cologne List®',
    description: 'All sports supplements are tested for prohibited substances and listed on the Cologne List for clean sport.',
  },
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'Enjoy free shipping on all orders over €50, delivered directly to your door across Europe.',
  },
  {
    icon: Leaf,
    title: 'Natural Ingredients',
    description: 'Formulated with natural flavors, without preservatives, and with options suitable for vegans.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Expert Support',
    description: 'Our team of nutrition experts is available to guide you on your health and wellness journey.',
  },
];

export default function BenefitsSection() {
  return (
    <section className="py-16 bg-brand-grey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="text-brand-red text-xs font-bold uppercase tracking-widest">Why FitLine</span>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark mt-2 mb-3">
            The FitLine Difference
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-base">
            Over 30 years of innovation, quality, and trust — backed by science and trusted by champions.
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="bg-white p-6 border border-brand-grey-mid shadow-xs hover:shadow-card transition-shadow duration-200"
              >
                <div className="w-12 h-12 bg-brand-red/10 flex items-center justify-center mb-4">
                  <Icon size={24} className="text-brand-red" />
                </div>
                <h3 className="text-base font-bold text-brand-dark mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
