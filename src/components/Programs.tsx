import { Trophy, Handshake, Rocket, Building } from 'lucide-react';

function Programs() {
  const programs = [
    {
      icon: Trophy,
      title: 'The "Future Innovators" Challenge',
      description: 'Annual convention connecting graduates with corporate partners through workshops, networking, and keynotes.',
    },
    {
      icon: Handshake,
      title: 'The Corporate Alliance Program',
      description: 'National pitch competition offering mentorship and funded incubation to winners.',
    },
    {
      icon: Building,
      title: 'The PATHFINDER Launchpad Forum',
      description: 'Partnership model giving companies early access to top talent and mentorship opportunities.',
    },
    {
      icon: Rocket,
      title: 'Start Your Business',
      description: 'Support program helping entrepreneurs create business plans and secure sponsorship to launch startups.',
    },
  ];

  return (
    <section id="programs" className="relative py-24 bg-black">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#EA1E28] rounded-full blur-[150px] opacity-10"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#EDCEAE] rounded-full blur-[150px] opacity-10"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Our <span className="text-[#EA1E28]">Programs</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Transforming dreams into reality through structured support and guidance
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {programs.map((program, index) => {
            const Icon = program.icon;
            return (
              <div
                key={index}
                className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:border-[#00FFAA] hover:shadow-[0_0_30px_rgba(0,255,170,0.3)]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#EA1E28]/5 to-[#EDCEAE]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#EA1E28] to-[#EDCEAE] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-bold mb-4 group-hover:text-[#00FFAA] transition-colors">
                    {program.title}
                  </h3>

                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {program.description}
                  </p>

                  <button className="inline-flex items-center text-[#00FFAA] font-bold hover:text-[#00FFAA]/80 transition-colors group/btn">
                    Learn More
                    <svg
                      className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Programs;
