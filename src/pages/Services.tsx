import { Check } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface TierCardProps {
  name: string;
  features: string[];
  index: number;
}

function TierCard({ name, features, index }: TierCardProps) {
  const colors = ['border-slate-300', 'border-blue-500', 'border-slate-800'];
  const bgColors = ['bg-white', 'bg-blue-50', 'bg-slate-50'];

  return (
    <div className={`${bgColors[index]} border-2 ${colors[index]} rounded-xl p-6 hover:shadow-lg transition-all`}>
      <h4 className="text-xl font-bold text-slate-900 mb-4">{name}</h4>
      <ul className="space-y-3">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start">
            <Check className="text-blue-600 mr-2 flex-shrink-0 mt-0.5" size={20} />
            <span className="text-slate-700 leading-relaxed">{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface ServiceSectionProps {
  title: string;
  description: string;
  tiers: Array<{ name: string; features: string[] }>;
}

function ServiceSection({ title, description, tiers }: ServiceSectionProps) {
  return (
    <section className="py-16 border-b border-slate-200 last:border-b-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">{title}</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">{description}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((tier, index) => (
            <TierCard key={index} name={tier.name} features={tier.features} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  const { t } = useLanguage();

  const services = [
    {
      title: t.services.business.title,
      description: t.services.business.description,
      tiers: [
        { name: t.services.business.tier1.name, features: t.services.business.tier1.features },
        { name: t.services.business.tier2.name, features: t.services.business.tier2.features },
        { name: t.services.business.tier3.name, features: t.services.business.tier3.features }
      ]
    },
    {
      title: t.services.monitoring.title,
      description: t.services.monitoring.description,
      tiers: [
        { name: t.services.monitoring.tier1.name, features: t.services.monitoring.tier1.features },
        { name: t.services.monitoring.tier2.name, features: t.services.monitoring.tier2.features },
        { name: t.services.monitoring.tier3.name, features: t.services.monitoring.tier3.features }
      ]
    },
    {
      title: t.services.cloud.title,
      description: t.services.cloud.description,
      tiers: [
        { name: t.services.cloud.tier1.name, features: t.services.cloud.tier1.features },
        { name: t.services.cloud.tier2.name, features: t.services.cloud.tier2.features },
        { name: t.services.cloud.tier3.name, features: t.services.cloud.tier3.features }
      ]
    },
    {
      title: t.services.bpo.title,
      description: t.services.bpo.description,
      tiers: [
        { name: t.services.bpo.tier1.name, features: t.services.bpo.tier1.features },
        { name: t.services.bpo.tier2.name, features: t.services.bpo.tier2.features },
        { name: t.services.bpo.tier3.name, features: t.services.bpo.tier3.features }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-slate-50 to-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">{t.services.title}</h1>
          <p className="text-xl text-slate-600">{t.services.subtitle}</p>
        </div>
      </div>

      {services.map((service, index) => (
        <ServiceSection key={index} {...service} />
      ))}

      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">{t.services.custom.title}</h2>
          <p className="text-lg text-slate-600">{t.services.custom.description}</p>
        </div>
      </section>
    </div>
  );
}
