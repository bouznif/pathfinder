import { Heart, Users, Building2 } from 'lucide-react';

function GetInvolved() {
  const actions = [
    {
      icon: Heart,
      title: 'Donate Now',
      description: 'Your contribution helps us empower the next generation of innovators and entrepreneurs.',
      cta: 'Make a Donation',
    },
    {
      icon: Users,
      title: 'Become a Mentor',
      description: 'Share your expertise and guide aspiring professionals on their journey to success.',
      cta: 'Start Mentoring',
    },
    {
      icon: Building2,
      title: 'Partner With Us',
      description: 'Join our corporate alliance and gain early access to exceptional emerging talent.',
      cta: 'Become a Partner',
    },
  ];

  return (
    <section id="get-involved" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#EA1E28]/20 via-[#1A1A1A] to-[#EDCEAE]/20 animate-gradient"></div>

      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#EA1E28] rounded-full blur-[200px] opacity-20 animate-pulse"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Get <span className="text-[#EA1E28]">Involved</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Join us in creating opportunities and shaping the future of economic growth
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {actions.map((action, index) => {
            const Icon = action.icon;
            return (
              <div
                key={index}
                className="group bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(234,30,40,0.3)]"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#EA1E28] to-[#EDCEAE] rounded-full flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300">
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold mb-4">{action.title}</h3>

                <p className="text-gray-400 mb-8 leading-relaxed">
                  {action.description}
                </p>

                <button className="w-full py-4 bg-gradient-to-r from-[#EA1E28] to-[#EDCEAE] hover:from-[#EA1E28]/90 hover:to-[#EDCEAE]/90 text-white font-bold rounded-lg transition-all duration-300 hover:shadow-[0_0_30px_rgba(234,30,40,0.5)]">
                  {action.cta}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default GetInvolved;
