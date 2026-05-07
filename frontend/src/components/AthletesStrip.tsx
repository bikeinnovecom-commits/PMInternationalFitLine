import { Trophy, Users, Globe, Star } from 'lucide-react';

const stats = [
  { icon: Trophy, value: '1,000+', label: 'Elite Athletes' },
  { icon: Users, value: '1B+', label: 'Products Sold' },
  { icon: Globe, value: '45+', label: 'Countries' },
  { icon: Star, value: '30+', label: 'Years of Excellence' },
];

export default function AthletesStrip() {
  return (
    <section className="py-12 bg-brand-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="text-center">
                <div className="flex justify-center mb-3">
                  <Icon size={28} className="text-brand-red" />
                </div>
                <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
                <div className="text-white/50 text-sm uppercase tracking-wider font-medium">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
