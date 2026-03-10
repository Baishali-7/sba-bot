import { motion } from "framer-motion";
import {
  FileText,
  Brain,
  Users,
  MapPin,
  Bell,
  BarChart3,
  Sparkles,
  Zap,
  Shield,
  Clock,
  CheckCircle,
  TrendingUp,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const features = [
  {
    icon: FileText,
    title: "Auto Document Generation",
    desc: "All required SBA forms and documents generated automatically from your data.",
    stat: "500+",
    statLabel: "Documents/day",
    color: "from-blue-400 to-cyan-400",
    bgLight: "bg-blue-500/10",
    iconColor: "text-blue-400",
    glowColor: "group-hover:shadow-blue-500/20",
  },
  {
    icon: Brain,
    title: "Smart Eligibility Analysis",
    desc: "AI-powered analysis matches your business to the best loan programs.",
    stat: "94%",
    statLabel: "Accuracy",
    color: "from-purple-400 to-pink-400",
    bgLight: "bg-purple-500/10",
    iconColor: "text-purple-400",
    glowColor: "group-hover:shadow-purple-500/20",
  },
  {
    icon: Users,
    title: "Lender Matching",
    desc: "Instantly matched with SBA-approved lenders most likely to fund your loan.",
    stat: "200+",
    statLabel: "Lenders",
    color: "from-green-400 to-emerald-400",
    bgLight: "bg-green-500/10",
    iconColor: "text-green-400",
    glowColor: "group-hover:shadow-green-500/20",
  },
  {
    icon: MapPin,
    title: "Application Tracking",
    desc: "Real-time tracking of your application status from submission to funding.",
    stat: "24/7",
    statLabel: "Monitoring",
    color: "from-orange-400 to-red-400",
    bgLight: "bg-orange-500/10",
    iconColor: "text-orange-400",
    glowColor: "group-hover:shadow-orange-500/20",
  },
  {
    icon: Bell,
    title: "Approval Alerts",
    desc: "Instant notifications at every stage — review, match, approval, and funding.",
    stat: "< 1min",
    statLabel: "Alert Speed",
    color: "from-red-400 to-rose-400",
    bgLight: "bg-red-500/10",
    iconColor: "text-red-400",
    glowColor: "group-hover:shadow-red-500/20",
  },
  {
    icon: BarChart3,
    title: "Financial Insights",
    desc: "Detailed analytics and recommendations to improve your approval chances.",
    stat: "15+",
    statLabel: "Data Points",
    color: "from-indigo-400 to-blue-400",
    bgLight: "bg-indigo-500/10",
    iconColor: "text-indigo-400",
    glowColor: "group-hover:shadow-indigo-500/20",
  },
];

const Counter = ({ value, suffix = "" }) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`
        text-2xl font-bold text-white
        transition-all duration-700 transform
        ${
          visible
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-50 translate-y-4"
        }
      `}
    >
      {value}
      {suffix}
    </div>
  );
};

const FeaturesSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <section
      id="features"
      className="py-24 bg-gradient-to-b from-slate-950 via-gray-900 to-black relative overflow-hidden"
    >
      {/* Animated background grid */}

      {/* Glowing orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none"></div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/10 rounded-full animate-float"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 10}s`,
            }}
          />
        ))}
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
              Powerful Features
            </span>
            <div className="w-12 h-0.5 bg-blue-300 ml-3"></div>
          </div>

          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">
            Everything you need to{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              streamline
            </span>{" "}
            your SBA loan process
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Intelligent automation that saves you time and increases your
            approval chances
          </p>

          {/* Stats bar with glass morphism */}
          <div className="flex flex-wrap justify-center gap-8 mt-12">
            {[
              { value: "$2.5B+", label: "Funds Secured" },
              { value: "10,000+", label: "Applications" },
              { value: "98%", label: "Satisfaction Rate" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="text-3xl font-bold text-white mb-1 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500 group-hover:text-gray-400 transition-colors">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 },
                }}
                whileHover={{
                  y: -8,
                  transition: { type: "spring", stiffness: 300 },
                }}
                className="group relative"
              >
                {/* Glow effect on hover */}
                <div
                  className={`
                  absolute -inset-0.5 bg-gradient-to-r ${feature.color} 
                  rounded-2xl opacity-0 group-hover:opacity-30 blur-xl 
                  transition-all duration-500 group-hover:duration-300
                `}
                ></div>

                {/* Card with glass morphism */}
                <div className="relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden">
                  {/* Animated gradient overlay */}
                  <div
                    className={`
                    absolute inset-0 bg-gradient-to-br ${feature.color} 
                    opacity-0 group-hover:opacity-5 transition-opacity duration-500
                  `}
                  ></div>

                  {/* Icon and stat section */}
                  <div className="flex items-start justify-between mb-6 relative">
                    <div
                      className={`
                      w-14 h-14 rounded-xl ${feature.bgLight}
                      flex items-center justify-center 
                      group-hover:scale-110 transition-all duration-300
                      relative overflow-hidden
                      border border-white/10 group-hover:border-white/20
                      backdrop-blur-sm
                    `}
                    >
                      <div
                        className={`
                        absolute inset-0 bg-gradient-to-br ${feature.color} 
                        opacity-0 group-hover:opacity-20 transition-opacity duration-300
                      `}
                      ></div>
                      <Icon
                        className={`${feature.iconColor} group-hover:scale-110 transition-transform duration-300 relative z-10`}
                        size={24}
                      />
                    </div>

                    <div className="text-right">
                      <Counter value={feature.stat} />
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {feature.statLabel}
                      </p>
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 group-hover:bg-clip-text transition-all duration-300">
                    {feature.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed mb-4 group-hover:text-gray-300 transition-colors">
                    {feature.desc}
                  </p>

                  {/* Hover indicator */}
                  <div className="flex items-center text-sm font-medium text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <span>Learn more</span>
                    <Zap
                      size={14}
                      className="ml-1 group-hover:translate-x-1 transition-transform text-purple-400"
                    />
                  </div>

                  {/* Decorative elements */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/5 to-transparent rounded-bl-3xl"></div>

                  {/* Animated border gradient */}
                  <div
                    className={`
                    absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full 
                    bg-gradient-to-r ${feature.color} 
                    transition-all duration-500 delay-200
                  `}
                  ></div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA with glass morphism */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-gray-800/50 backdrop-blur-sm rounded-2xl p-2 border border-white/10 shadow-2xl">
            <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-4 rounded-xl font-medium hover:from-blue-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25 w-full sm:w-auto">
              Get Started Now
            </button>
            <div className="flex items-center gap-3 px-4 py-2">
              <Shield size={18} className="text-green-400" />
              <span className="text-sm text-gray-400">
                30-day money-back guarantee
              </span>
            </div>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 mt-12 opacity-50">
            {["TrustPilot", "Google", "SBA Approved", "BBB"].map((item, i) => (
              <div key={i} className="text-gray-600 text-sm font-medium">
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Add animation styles */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        .animate-float {
          animation: float linear infinite;
        }
      `}</style>
    </section>
  );
};

export default FeaturesSection;
