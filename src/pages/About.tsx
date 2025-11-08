import { Target, Eye, Award, Users } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function About() {
  const { t } = useLanguage();

  const team = [
    { name: 'Team Member 1', role: 'CEO & Founder' },
    { name: 'Team Member 2', role: 'CTO' },
    { name: 'Team Member 3', role: 'Data Science Lead' },
    { name: 'Team Member 4', role: 'Client Relations' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-slate-50 to-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">{t.about.title}</h1>
          <p className="text-xl text-slate-600">{t.about.subtitle}</p>
        </div>
      </div>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">{t.about.story.title}</h2>
            <p className="text-lg text-slate-700 leading-relaxed">{t.about.story.content}</p>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
              <div className="flex items-center mb-4">
                <Target className="text-blue-600 mr-3" size={32} />
                <h2 className="text-2xl font-bold text-slate-900">{t.about.mission.title}</h2>
              </div>
              <p className="text-slate-700 leading-relaxed">{t.about.mission.content}</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
              <div className="flex items-center mb-4">
                <Eye className="text-blue-600 mr-3" size={32} />
                <h2 className="text-2xl font-bold text-slate-900">{t.about.vision.title}</h2>
              </div>
              <p className="text-slate-700 leading-relaxed">{t.about.vision.content}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
            <div className="flex items-center mb-6">
              <Award className="text-blue-600 mr-3" size={32} />
              <h2 className="text-3xl font-bold text-slate-900">{t.about.values.title}</h2>
            </div>
            <ul className="space-y-3">
              {t.about.values.items.map((value, index) => (
                <li key={index} className="flex items-center text-lg text-slate-700">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-4" />
                  {value}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Users className="text-blue-600 mr-3" size={40} />
              <h2 className="text-3xl font-bold text-slate-900">{t.about.team.title}</h2>
            </div>
            <p className="text-xl text-slate-600">{t.about.team.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white border border-slate-200 rounded-xl p-6 text-center shadow-sm hover:shadow-lg transition-all">
                <div className="w-32 h-32 bg-slate-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="text-slate-400" size={48} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">{member.name}</h3>
                <p className="text-slate-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
