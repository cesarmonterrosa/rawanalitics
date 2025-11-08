import { BarChart3, Radio, Cloud, FileText, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const { t } = useLanguage();

  const services = [
    {
      icon: BarChart3,
      title: t.home.services.business,
      color: 'text-blue-600'
    },
    {
      icon: Radio,
      title: t.home.services.monitoring,
      color: 'text-slate-700'
    },
    {
      icon: Cloud,
      title: t.home.services.cloud,
      color: 'text-blue-600'
    },
    {
      icon: FileText,
      title: t.home.services.bpo,
      color: 'text-slate-700'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="relative bg-gradient-to-br from-slate-50 to-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              {t.home.title}
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              {t.home.subtitle}
            </p>
            <button
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              {t.home.cta}
              <ArrowRight className="ml-2" size={20} />
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-slate-900 mb-12">
            {t.home.services.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer group"
                  onClick={() => onNavigate('services')}
                >
                  <div className={`${service.color} mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon size={40} />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
