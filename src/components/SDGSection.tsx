import { TrendingUp, Users, Briefcase, Lightbulb } from 'lucide-react';

function SDGSection() {
  const impacts = [
    { icon: Users, label: 'Job Placement' },
    { icon: Briefcase, label: 'Career Growth' },
    { icon: Lightbulb, label: 'Innovation' },
    { icon: TrendingUp, label: 'Economic Growth' },
  ];

  return (
    <section id="sdg" className="relative py-24 bg-gradient-to-b from-[#1A1A1A] to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Aligned with <span className="text-[#EA1E28]">SDG 8</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Decent Work and Economic Growth
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-[#EA1E28] rounded-full blur-3xl opacity-20"></div>
              <img
                src="/icon-100.jpg"
                alt="SDG 8 Logo"
                className="relative w-64 h-64 object-contain"
              />
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
              Pathfinder supports SDG 8 by helping people find decent jobs, build sustainable careers,
              and create innovative startups that drive inclusive economic growth.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-6">
              {impacts.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 hover:border-[#00FFAA]/50 group"
                  >
                    <Icon className="w-8 h-8 text-[#00FFAA] mb-3 group-hover:scale-110 transition-transform" />
                    <p className="font-bold text-sm">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SDGSection;
