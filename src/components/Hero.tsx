import { ArrowRight } from 'lucide-react';

function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#EA1E28] rounded-full blur-[120px] opacity-30 animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-[#EDCEAE] rounded-full blur-[120px] opacity-20 animate-pulse delay-1000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 z-10">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
                Empowering graduates to find their{' '}
                <span className="text-[#EA1E28]">path</span> and shape the{' '}
                <span className="text-[#EDCEAE]">future</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-300 font-light max-w-2xl">
                We connect talent with opportunity through innovation, mentorship, and collaboration.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#get-involved"
                className="inline-flex items-center justify-center px-8 py-4 bg-[#EA1E28] hover:bg-[#EA1E28]/90 text-white font-bold rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(234,30,40,0.5)] group"
              >
                Get Involved
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </a>
              <a
                href="#programs"
                className="inline-flex items-center justify-center px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-bold rounded-lg transition-all duration-300 border border-white/20"
              >
                Explore Programs
              </a>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="relative w-80 h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-[#EA1E28] to-[#EDCEAE] rounded-full blur-3xl opacity-30 animate-pulse"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-full border-2 border-[#00FFAA]/30 animate-spin-slow"></div>
                <div className="absolute w-48 h-48 lg:w-60 lg:h-60 rounded-full border-2 border-[#EA1E28]/40 animate-spin-reverse"></div>
                <div className="absolute w-32 h-32 lg:w-40 lg:h-40 bg-gradient-to-br from-[#EA1E28]/20 to-[#EDCEAE]/20 backdrop-blur-xl rounded-full border border-white/20 shadow-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
