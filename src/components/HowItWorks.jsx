import React from "react";
import {
  Building2,
  Search,
  FileCheck,
  Send,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: Building2,
      title: "Enter Business Info",
      desc: "Provide basic details about your business, revenue, and funding needs.",
      color: "from-blue-500 to-teal-500",
    },
    {
      icon: Search,
      title: "Eligibility Check",
      desc: "SBA Bot instantly analyzes your eligibility across all SBA programs and analyzes your needs.",
      color: "from-teal-500 to-blue-500",
    },
    {
      icon: FileCheck,
      title: "Auto-Prepare Docs",
      desc: "Bot automatically generates and organizes all required documentation.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Send,
      title: "Submit to Lenders",
      desc: "Application sent to SBA-approved lenders for rapid review and funding.",
      color: "from-cyan-500 to-cyan-500",
    },
  ];

  // Animation styles
  const animations = `
    @keyframes slide-up {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fade-in {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes pulse-border {
      0%, 100% { border-color: rgba(99, 102, 241, 0.2); }
      50% { border-color: rgba(99, 102, 241, 0.5); }
    }
    @keyframes glow {
      0%, 100% { box-shadow: 0 0 20px -10px rgba(99, 102, 241, 0.5); }
      50% { box-shadow: 0 0 30px -5px rgba(99, 102, 241, 0.8); }
    }
    .animate-slide-up { animation: slide-up 0.6s ease-out forwards; }
    .animate-fade-in { animation: fade-in 0.8s ease-out forwards; }
    .animate-pulse-border { animation: pulse-border 2s ease-in-out infinite; }
    .hover-glow:hover { animation: glow 2s ease-in-out infinite; }
  `;

  return (
    <>
      <style>{animations}</style>
      <section
        id="how-it-works"
        className="py-24 relative bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 overflow-hidden"
      >
        {/* Background decorations */}
        <div className="absolute inset-0 opacity-30">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(99, 102, 241, 0.1) 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        {/* Gradient orbs */}
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          {/* Header */}
          <div
            className="text-center mb-16 opacity-0 animate-fade-in"
            style={{ animationFillMode: "forwards" }}
          >
            <div className="inline-flex items-center justify-center mb-4">
              <div className="w-12 h-0.5 bg-cyan-300 mr-3"></div>
              <span className="text-cyan-400 font-semibold tracking-wider text-sm">
                SIMPLE PROCESS
              </span>
              <div className="w-12 h-0.5 bg-cyan-300 ml-3"></div>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              <span className="text-white">How </span>
              <span className="bg-gradient-to-r from-teal-400 via-blue-400 to-cyan-400 text-transparent bg-clip-text">
                SBA Bot
              </span>
              <span className="text-white"> Works</span>
            </h2>

            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Four simple steps from application to funding — fully automated.
            </p>
          </div>

          {/* Steps grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative">
            {/* Connecting line - desktop only */}
            <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-teal-500/30 to-transparent" />
              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/30 to-transparent animate-pulse"
                style={{ animationDelay: "1s" }}
              />
            </div>

            {steps.map((step, i) => {
              const IconComponent = step.icon;
              const delay = i * 0.15;

              return (
                <div
                  key={i}
                  className="group relative opacity-0"
                  style={{
                    animation: `slide-up 0.6s ease-out ${delay}s forwards`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-8px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  {/* Card with gradient border */}
                  <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 transition-all duration-300 hover:border-transparent hover-glow">
                    {/* Gradient border on hover */}

                    {/* Icon container */}
                    <div className="relative mb-5">
                      <div
                        className={`absolute inset-0 bg-gradient-to-r ${step.color} rounded-xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-300`}
                      />
                      <div className="relative w-16 h-16 rounded-xl bg-gradient-to-br from-slate-700 to-slate-800 border border-slate-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <IconComponent className="text-teal-400" size={28} />
                      </div>

                      {/* Step number badge */}
                      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-r from-teal-500 to-blue-500 flex items-center justify-center text-sm font-bold text-white border-2 border-slate-800">
                        {i + 1}
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-teal-400 transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed mb-4">
                      {step.desc}
                    </p>

                    {/* Progress indicator */}
                    <div className="flex items-center gap-2 text-xs">
                      <div className="flex-1 h-1 bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${step.color} rounded-full transition-all duration-500`}
                          style={{ width: `${(i + 1) * 25}%` }}
                        />
                      </div>
                      <span className="text-slate-500">Step {i + 1}/4</span>
                    </div>
                  </div>

                  {/* Connector arrow for mobile/tablet */}
                  {i < steps.length - 1 && (
                    <div className="flex justify-center lg:hidden my-4">
                      <ArrowRight
                        size={24}
                        className="text-teal-500/50 animate-pulse"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16">
            <div className="inline-flex items-center gap-3 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-full px-6 py-3">
              <CheckCircle2 size={20} className="text-green-400" />
              <span className="text-sm text-slate-300">
                <span className="font-semibold text-white">
                  No paperwork needed
                </span>{" "}
                — We handle everything automatically
              </span>
              <button className="ml-2 px-4 py-1.5 bg-gradient-to-r from-teal-600 to-blue-600 text-white text-sm font-medium rounded-full hover:from-teal-700 hover:to-blue-700 transition-all duration-300 shadow-lg shadow-teal-600/25">
                Start Now
              </button>
            </div>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16">
            {[
              {
                label: "Average processing time",
                value: "48 hours",
                color: "from-blue-500 to-teal-500",
              },
              {
                label: "Success rate",
                value: "94%",
                color: "from-teal-500 to-blue-500",
              },
              {
                label: "Partner lenders",
                value: "50+",
                color: "from-blue-500 to-cyan-500",
              },
              {
                label: "Documents automated",
                value: "1.2M+",
                color: "from-cyan-500 to-cyan-500",
              },
            ].map((stat, i) => (
              <div
                key={i}
                className="text-center p-4 rounded-xl bg-slate-800/30 border border-slate-700/50"
              >
                <div
                  className={`text-2xl font-bold bg-gradient-to-r ${stat.color} text-transparent bg-clip-text`}
                >
                  {stat.value}
                </div>
                <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default HowItWorks;
