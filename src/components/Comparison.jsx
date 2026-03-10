import { motion } from "framer-motion";
import {
  Check,
  X,
  Zap,
  TrendingUp,
  Clock,
  DollarSign,
  Users,
  Award,
} from "lucide-react";

const rows = [
  {
    feature: "Application Time",
    manual: "2-4 weeks",
    bot: "Under 10 minutes",
    savings: "98% faster",
  },
  {
    feature: "Document Preparation",
    manual: "Manual collection",
    bot: "Auto-generated",
    savings: "Zero paperwork",
  },
  {
    feature: "Lender Matching",
    manual: "Self-research",
    bot: "AI-powered matching",
    savings: "200+ lenders",
  },
  {
    feature: "Status Tracking",
    manual: "Phone calls & emails",
    bot: "Real-time dashboard",
    savings: "24/7 visibility",
  },
  {
    feature: "Approval Rate",
    manual: "~50%",
    bot: "~94%",
    savings: "+44% better",
  },
  {
    feature: "Cost",
    manual: "$5,000 - $15,000",
    bot: "Free to apply",
    savings: "Save thousands",
  },
];

const stats = [
  {
    value: "94%",
    label: "Approval Rate",
    icon: TrendingUp,
    color: "from-green-400 to-emerald-400",
  },
  {
    value: "10min",
    label: "Avg. Application",
    icon: Clock,
    color: "from-blue-400 to-cyan-400",
  },
  {
    value: "48hrs",
    label: "Avg. Approval",
    icon: Zap,
    color: "from-purple-400 to-pink-400",
  },
  {
    value: "$2.5B+",
    label: "Loans Processed",
    icon: DollarSign,
    color: "from-orange-400 to-red-400",
  },
];

const ComparisonSection = () => {
  return (
    <section
      className="py-24 bg-gradient-to-b from-black to-slate-950 relative overflow-hidden"
      id="compare"
    >
      {/* Gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center mb-4">
            <div className="w-12 h-0.5 bg-blue-300 mr-3"></div>
            <span className="text-cyan-400 font-semibold tracking-wider text-sm">
              WHY CHOOSE US
            </span>
            <div className="w-12 h-0.5 bg-blue-300 ml-3"></div>
          </div>

          <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-white">
            See the{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              SBA Bot Difference
            </span>
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Traditional processes vs. AI-powered automation — the choice is
            clear
          </p>
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          {/* Table Header with decorative elements */}
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-xl"></div>
            <div className="relative grid grid-cols-12 bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-white/10 p-1">
              <div className="col-span-4 p-4 text-sm font-medium text-gray-400">
                Feature
              </div>
              <div className="col-span-4 p-4 text-center text-sm font-medium text-gray-400 border-x border-white/10">
                Manual Process
              </div>
              <div className="col-span-4 p-4 text-center text-sm font-medium flex items-center justify-center gap-2">
                <div className="bg-gradient-to-r from-blue-400 to-purple-400 p-1 rounded">
                  <Zap size={14} className="text-white" />
                </div>
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent font-semibold">
                  SBA Bot
                </span>
              </div>
            </div>
          </div>

          {/* Table Rows */}
          <div className="space-y-3">
            {rows.map((row, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.01, x: 5 }}
                className="group relative"
              >
                {/* Row glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300"></div>

                {/* Row content */}
                <div className="relative grid grid-cols-12 bg-gray-800/30 backdrop-blur-sm rounded-xl border border-white/5 hover:border-white/10 transition-all duration-300 overflow-hidden">
                  {/* Feature column */}
                  <div className="col-span-4 p-4 text-white font-medium flex items-center">
                    <span className="relative">{row.feature}</span>
                  </div>

                  {/* Manual column */}
                  <div className="col-span-4 p-4 text-center border-x border-white/5 bg-red-500/5 flex items-center justify-center gap-2">
                    <X size={14} className="text-red-400 flex-shrink-0" />
                    <span className="text-gray-400 text-sm">{row.manual}</span>
                  </div>

                  {/* Bot column */}
                  <div className="col-span-4 p-4 text-center bg-gradient-to-r from-blue-500/5 to-purple-500/5 flex items-center justify-center gap-2">
                    <Check size={14} className="text-green-400 flex-shrink-0" />
                    <span className="text-white text-sm font-medium">
                      {row.bot}
                    </span>
                  </div>

                  {/* Animated progress indicator for bot column */}
                  <div className="absolute bottom-0 left-2/3 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Table Footer - Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-8 p-6 bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl border border-white/10"
          >
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                  <Award size={20} className="text-green-400" />
                </div>
                <div>
                  <p className="text-white font-semibold">
                    94% Higher Approval Rate
                  </p>
                  <p className="text-sm text-gray-400">
                    With SBA Bot's AI-powered system
                  </p>
                </div>
              </div>

              <button className="group relative px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl text-white font-medium overflow-hidden">
                <span className="relative z-10">Start Your Application</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>
          </motion.div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center items-center gap-8 mt-12">
            {[
              "Trusted by 10,000+ businesses",
              "SBA Approved Partner",
              "Bank-Level Security",
              "4.9/5 Rating",
            ].map((text, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.5 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-gray-600 text-sm hover:text-gray-400 transition-colors cursor-default"
              >
                {text}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Animation styles */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </section>
  );
};

export default ComparisonSection;
