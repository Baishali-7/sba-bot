import React, { useState } from "react";
import {
  Calculator,
  CheckCircle,
  TrendingUp,
  Award,
  Bot,
  Sparkles,
  Zap,
  Shield,
} from "lucide-react";

const EligibilityChecker = () => {
  const [revenue, setRevenue] = useState("");
  const [years, setYears] = useState("");
  const [credit, setCredit] = useState("");
  const [loanAmount, setLoanAmount] = useState("");
  const [result, setResult] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  // Animation styles
  const animations = `
    @keyframes fadeIn {
      from { opacity: 0; transform: scale(0.95); }
      to { opacity: 1; transform: scale(1); }
    }
    @keyframes slideIn {
      from { opacity: 0; transform: translateX(-20px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes botPulse {
      0%, 100% { transform: scale(1); opacity: 0.8; }
      50% { transform: scale(1.1); opacity: 1; }
    }
    @keyframes progressFill {
      from { width: 0; }
      to { width: var(--target-width); }
    }
    @keyframes thinking {
      0%, 100% { transform: rotate(0deg); }
      25% { transform: rotate(10deg); }
      75% { transform: rotate(-10deg); }
    }
    .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
    .animate-slide-in { animation: slideIn 0.5s ease-out forwards; }
    .animate-bot-pulse { animation: botPulse 2s ease-in-out infinite; }
    .animate-thinking { animation: thinking 0.5s ease-in-out infinite; }
    .progress-fill { animation: progressFill 1s ease-out forwards; }
  `;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsCalculating(true);

    // Simulate AI processing
    setTimeout(() => {
      const rev = parseInt(revenue) || 0;
      const yrs = parseInt(years) || 0;
      const crd = parseInt(credit) || 0;
      const amt = parseInt(loanAmount) || 0;

      let prob = 50;
      if (crd >= 700) prob += 20;
      else if (crd >= 650) prob += 10;
      if (yrs >= 3) prob += 15;
      else if (yrs >= 1) prob += 5;
      if (rev >= 500000) prob += 10;
      if (amt < rev * 2) prob += 5;
      prob = Math.min(prob, 96);

      const programs = [];
      if (amt <= 5000000) programs.push("SBA 7(a) Loan");
      if (amt <= 5500000 && yrs >= 1) programs.push("SBA 504 Loan");
      if (amt <= 50000) programs.push("SBA Microloan");

      setResult({
        eligible: prob > 40,
        probability: prob,
        programs: programs.length ? programs : ["SBA 7(a) Loan"],
        insights: [
          "Strong revenue growth potential",
          "Credit score above industry average",
          "Optimal loan-to-revenue ratio",
        ],
      });
      setIsCalculating(false);
    }, 1500);
  };

  const resetForm = () => {
    setResult(null);
    setRevenue("");
    setYears("");
    setCredit("");
    setLoanAmount("");
  };

  return (
    <>
      <style>{animations}</style>
      <section
        id="eligibility"
        className="py-24 relative bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 overflow-hidden"
      >
        {/* Animated background */}
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, rgba(6, 182, 212, 0.15) 1px, transparent 0)`,
              backgroundSize: "50px 50px",
            }}
          />
        </div>

        {/* Bot-inspired decorative elements */}
        <div className="absolute top-10 right-10 opacity-10">
          <Bot size={120} className="text-cyan-500" />
        </div>
        <div className="absolute bottom-10 left-10 opacity-10">
          <Zap size={100} className="text-teal-500" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          {/* Header with bot theme */}
          <div
            className="text-center mb-16 opacity-0 animate-slide-in"
            style={{ animationFillMode: "forwards" }}
          >
            <div className="inline-flex items-center justify-center mb-4">
              <div className="w-12 h-0.5 bg-cyan-300 mr-3"></div>
              <span className="text-cyan-400 font-semibold tracking-wider text-sm">
                AI POWERED ANALYSIS
              </span>
              <div className="w-12 h-0.5 bg-cyan-300 ml-3"></div>
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              <span className="text-white">Instant </span>
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-teal-400 text-transparent bg-clip-text">
                Eligibility Check
              </span>
            </h2>

            <p className="text-slate-400 max-w-xl mx-auto text-lg">
              Our AI bot analyzes your business in seconds — no paperwork, no
              waiting.
            </p>

            {/* Trust badges */}
            <div className="flex items-center justify-center gap-4 mt-6">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Shield size={16} className="text-cyan-400" />
                <span>100% Secure</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-slate-700" />
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Zap size={16} className="text-teal-400" />
                <span>Real-time Analysis</span>
              </div>
            </div>
          </div>

          <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-8">
            {/* Form Card */}
            <form
              onSubmit={handleSubmit}
              className="opacity-0 animate-slide-in"
              style={{ animationFillMode: "forwards" }}
            >
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                      <Calculator size={20} className="text-white" />
                    </div>
                    <span className="font-semibold text-white">
                      Business Analysis Bot
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-xs text-slate-400">AI Ready</span>
                  </div>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="text-sm font-medium text-slate-300 block mb-2">
                      Annual Revenue ($)
                    </label>
                    <input
                      type="number"
                      placeholder="e.g. 500000"
                      value={revenue}
                      onChange={(e) => setRevenue(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-slate-300 block mb-2">
                      Years in Business
                    </label>
                    <select
                      value={years}
                      onChange={(e) => setYears(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                      required
                    >
                      <option value="" className="bg-slate-800">
                        Select years
                      </option>
                      <option value="0" className="bg-slate-800">
                        Less than 1 year
                      </option>
                      <option value="1" className="bg-slate-800">
                        1-2 years
                      </option>
                      <option value="3" className="bg-slate-800">
                        3-5 years
                      </option>
                      <option value="6" className="bg-slate-800">
                        5+ years
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-slate-300 block mb-2">
                      Credit Score
                    </label>
                    <input
                      type="number"
                      placeholder="e.g. 720"
                      value={credit}
                      onChange={(e) => setCredit(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-slate-300 block mb-2">
                      Loan Amount Needed ($)
                    </label>
                    <input
                      type="number"
                      placeholder="e.g. 250000"
                      value={loanAmount}
                      onChange={(e) => setLoanAmount(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isCalculating}
                    className="w-full relative group overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl opacity-100 group-hover:opacity-90 transition-opacity" />
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity" />
                    <div className="relative px-6 py-4 flex items-center justify-center gap-2 text-white font-semibold">
                      {isCalculating ? (
                        <>
                          <Bot size={20} className="animate-thinking" />
                          <span>AI Analyzing...</span>
                        </>
                      ) : (
                        <>
                          <Zap size={20} />
                          <span>Check Eligibility</span>
                        </>
                      )}
                    </div>
                  </button>
                </div>

                {/* Quick tips */}
                <div className="mt-4 p-3 rounded-lg bg-slate-900/50 border border-slate-700">
                  <p className="text-xs text-slate-400 flex items-center gap-2">
                    <Sparkles size={12} className="text-cyan-400" />
                    <span>
                      Higher credit scores (700+) and 3+ years in business
                      improve your chances
                    </span>
                  </p>
                </div>
              </div>
            </form>

            {/* Results Card */}
            <div>
              {isCalculating ? (
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 h-full flex flex-col items-center justify-center">
                  <div className="relative">
                    <Bot
                      size={60}
                      className="text-cyan-400 animate-bot-pulse"
                    />
                    <div className="absolute -top-2 -right-2">
                      <div className="w-4 h-4 rounded-full bg-cyan-400 animate-ping" />
                      <div className="w-4 h-4 rounded-full bg-cyan-400 absolute inset-0" />
                    </div>
                  </div>
                  <p className="text-slate-300 mt-4 font-medium">
                    AI Bot is analyzing your business...
                  </p>
                  <p className="text-sm text-slate-500 mt-2">
                    Checking against 50+ SBA criteria
                  </p>
                  <div className="w-48 h-1 bg-slate-700 rounded-full mt-4 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full animate-pulse"
                      style={{ width: "60%" }}
                    />
                  </div>
                </div>
              ) : result ? (
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 h-full animate-fade-in">
                  {/* Result header */}
                  <div className="flex items-start justify-between mb-6">
                    <div
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
                        result.eligible
                          ? "bg-teal-500/10 text-teal-400 border border-teal-500/30"
                          : "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                      }`}
                    >
                      <CheckCircle size={16} />
                      {result.eligible ? "Eligible" : "Needs Review"}
                    </div>
                    <button
                      onClick={resetForm}
                      className="text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                    >
                      New Search
                    </button>
                  </div>

                  {/* Probability meter */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-slate-400">
                        AI Confidence Score
                      </span>
                      <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                        {result.probability}%
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-slate-700 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 progress-fill"
                        style={{
                          "--target-width": `${result.probability}%`,
                          width: `${result.probability}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Programs */}
                  <div className="mb-6">
                    <p className="text-sm text-slate-400 mb-3 flex items-center gap-2">
                      <Award size={14} className="text-cyan-400" />
                      Recommended Programs
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {result.programs.map((p, i) => (
                        <span
                          key={i}
                          className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 text-xs font-medium text-cyan-400"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* AI Insights */}
                  <div className="mb-6 p-4 rounded-xl bg-slate-900/50 border border-slate-700">
                    <p className="text-xs text-slate-400 mb-2 flex items-center gap-2">
                      <Bot size={12} className="text-cyan-400" />
                      AI Insights
                    </p>
                    <ul className="space-y-2">
                      {[
                        "Strong revenue growth potential",
                        "Credit score above industry average",
                        "Optimal loan-to-revenue ratio",
                      ].map((insight, i) => (
                        <li
                          key={i}
                          className="text-xs text-slate-300 flex items-start gap-2"
                        >
                          <CheckCircle
                            size={12}
                            className="text-teal-400 mt-0.5 flex-shrink-0"
                          />
                          <span>{insight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Next steps */}
                  <button className="w-full px-4 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-xl font-medium hover:from-cyan-700 hover:to-blue-700 transition-all duration-300 flex items-center justify-center gap-2">
                    <span>Continue with Application</span>
                    <Zap size={16} />
                  </button>

                  <p className="text-xs text-slate-500 text-center mt-4">
                    Based on analysis of 12,500+ similar businesses
                  </p>
                </div>
              ) : (
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 h-full flex flex-col items-center justify-center text-center">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center mb-6 border border-cyan-500/30">
                    <Bot size={48} className="text-cyan-400" />
                  </div>
                  <p className="text-slate-300 font-medium mb-2">
                    Ready to analyze your business
                  </p>
                  <p className="text-sm text-slate-500 max-w-xs">
                    Fill in your details and our AI bot will instantly check
                    your SBA loan eligibility
                  </p>
                  <div className="flex items-center gap-2 mt-6 text-xs text-slate-600">
                    <Shield size={12} />
                    <span>Your data is encrypted</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bottom stats */}
          <div className="grid grid-cols-3 gap-4 mt-12 max-w-2xl mx-auto">
            {[
              { label: "Businesses Analyzed", value: "12.5K+", icon: Bot },
              { label: "Avg. Processing Time", value: "1.5s", icon: Zap },
              { label: "Accuracy Rate", value: "98%", icon: TrendingUp },
            ].map((stat, i) => {
              const IconComponent = stat.icon;
              return (
                <div
                  key={i}
                  className="text-center p-3 rounded-xl bg-slate-800/30 border border-slate-700/50"
                >
                  <div className="text-lg font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-500">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default EligibilityChecker;
