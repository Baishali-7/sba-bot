import React from "react";
import {
  ArrowRight,
  BarChart3,
  FileText,
  DollarSign,
  TrendingUp,
  Shield,
  Zap,
  CheckCircle,
  Clock,
} from "lucide-react";

const HeroSection = () => {
  const floatingIcons = [
    { icon: BarChart3, x: "10%", y: "20%", delay: 0 },
    { icon: FileText, x: "85%", y: "15%", delay: 1 },
    { icon: DollarSign, x: "5%", y: "70%", delay: 2 },
    { icon: TrendingUp, x: "90%", y: "65%", delay: 0.5 },
    { icon: Shield, x: "75%", y: "80%", delay: 1.5 },
  ];

  // Custom animation styles
  const animations = `
    @keyframes float {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-20px) rotate(5deg); }
    }
    @keyframes pulse-glow {
      0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.5); }
      50% { opacity: 0.8; box-shadow: 0 0 20px 5px rgba(99, 102, 241, 0.3); }
    }
    @keyframes slide-in-left {
      from { opacity: 0; transform: translateX(-40px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes slide-in-right {
      from { opacity: 0; transform: translateX(40px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes stat-float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-8px); }
    }
    .animate-float { animation: float 6s ease-in-out infinite; }
    .animate-pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
    .animate-slide-left { animation: slide-in-left 0.8s ease-out; }
    .animate-slide-right { animation: slide-in-right 0.8s ease-out; }
    .animate-stat-float { animation: stat-float 4s ease-in-out infinite; }
    .animate-stat-float-delay { animation: stat-float 5s ease-in-out 1s infinite; }
  `;

  return (
    <>
      <style>{animations}</style>
      <section className="relative min-h-screen bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900 overflow-hidden">
        {/* Animated grid background */}
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(rgba(99, 102, 241, 0.1) 1px, transparent 2px),
                              linear-gradient(90deg, rgba(99, 102, 241, 0.1) 1px, transparent 2px)`,
              backgroundSize: "50px 50px",
            }}
          />
        </div>

        {/* Ambient glow effects */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-teal-500/10 blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-blue-500/10 blur-[120px] animate-pulse delay-1000" />

        <div className="container mx-auto px-4 lg:px-8 min-h-screen flex items-center pt-24 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center w-full">
            {/* Left Content */}
            <div className="animate-slide-left">
              {/* Badge */}
              <div className="inline-flex items-center justify-center mb-4">
                <div className="w-12 h-0.5 bg-blue-300 mr-3"></div>
                <span className="text-cyan-400 font-semibold tracking-wider text-sm">
                  AI POWERED SBA LOAN AUTOMATION
                </span>
                <div className="w-12 h-0.5 bg-blue-300 ml-3"></div>
              </div>

              {/* Heading */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6">
                <span className="text-white">Automate Your SBA Loan</span>
                <br />
                <span className="bg-gradient-to-r from-teal-400 via-blue-400 to-cyan-400 text-transparent bg-clip-text">
                  Application in Minutes.
                </span>
              </h1>

              {/* Description */}
              <p className="text-lg text-gray-400 mb-8 max-w-lg leading-relaxed">
                SBA Bot prepares, validates, and submits your SBA loan
                applications automatically — connecting you with approved
                lenders for faster funding.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4">
                <button className="group relative px-8 py-4 bg-gradient-to-r from-teal-600 to-blue-600 text-white font-semibold rounded-xl hover:from-teal-700 hover:to-blue-700 transition-all duration-300 shadow-lg shadow-teal-600/25 flex items-center gap-2 text-base">
                  <span>Check Loan Eligibility</span>
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                  <div className="absolute inset-0 rounded-xl bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
                </button>
                <button className="px-8 py-4 bg-gray-800/50 backdrop-blur-sm border border-gray-700 text-gray-300 font-semibold rounded-xl hover:bg-gray-800 hover:border-gray-600 transition-all duration-300 flex items-center gap-2 text-base">
                  Start Application
                </button>
              </div>
            </div>

            {/* Right Content - Dashboard Image */}
            <div className="animate-slide-right relative">
              <div className="relative rounded-2xl overflow-hidden group">
                {/* Image container with glow effect */}
                <div className="relative rounded-2xl bg-gradient-to-r from-teal-500 to-blue-500 p-1">
                  <div className="bg-gray-900 rounded-xl overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                      alt="SBA Bot Dashboard showing loan progress analytics"
                      className="w-full h-auto object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent rounded-2xl" />

                {/* Decorative elements */}
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-teal-500/10 to-transparent pointer-events-none" />
              </div>

              {/* Floating stat card - Bottom Left */}
              <div
                className="absolute -bottom-4 -left-4 bg-gray-800/90 backdrop-blur-sm border border-gray-700 rounded-xl p-5 shadow-2xl"
                style={{ animation: "stat-float infinite" }}
              >
                <p className="text-xs text-gray-400 mb-1 font-medium">
                  Avg. Approval Time
                </p>
                <div className="flex items-end gap-1">
                  <p className="text-3xl font-bold text-teal-400">48</p>
                  <p className="text-sm text-gray-400 mb-1">hours</p>
                </div>
                <div className="w-full h-1 bg-gray-700 rounded-full mt-2">
                  <div className="w-3/4 h-1 bg-gradient-to-r from-teal-500 to-blue-500 rounded-full" />
                </div>
              </div>

              {/* Floating stat card - Top Right */}
              <div
                className="absolute -top-4 -right-4 bg-gray-800/90 backdrop-blur-sm border border-gray-700 rounded-xl p-5 shadow-2xl"
                style={{ animation: "stat-float infinite" }}
              >
                <p className="text-xs text-gray-400 mb-1 font-medium">
                  Loans Processed
                </p>
                <div className="flex items-center gap-1">
                  <p className="text-3xl font-bold text-green-400">12.5k</p>
                  <span className="text-xs text-green-400/60 bg-green-400/10 px-2 py-1 rounded-full">
                    +156%
                  </span>
                </div>
                <div className="flex items-center gap-1 mt-2 text-xs text-gray-500">
                  <TrendingUp size={12} className="text-green-400" />
                  <span>this month</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gray-900 to-transparent" />
      </section>
    </>
  );
};

export default HeroSection;
