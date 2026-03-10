import React, { useState } from "react";
import {
  Search,
  CheckCircle,
  Clock,
  Users,
  Award,
  FileText,
  DollarSign,
  TrendingUp,
  Bell,
  Download,
  RefreshCw,
  Bot,
  Sparkles,
  Zap,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
  MoreVertical,
} from "lucide-react";

const StatusTracker = () => {
  const [appId, setAppId] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState("week");
  const [notifications] = useState([
    { id: 1, text: "New lender match found", time: "5 min ago", unread: true },
    {
      id: 2,
      text: "Document verification complete",
      time: "2 hours ago",
      unread: false,
    },
    {
      id: 3,
      text: "Application under review",
      time: "1 day ago",
      unread: false,
    },
  ]);

  const stages = [
    { icon: CheckCircle, label: "Submitted", done: true, date: "Mar 15, 2024" },
    { icon: Clock, label: "Under Review", done: true, date: "Mar 16, 2024" },
    { icon: Users, label: "Lender Matched", done: true, date: "Mar 17, 2024" },
    { icon: Award, label: "Approved", done: false, date: "Pending" },
  ];

  const applications = [
    {
      id: "SBA-2024-001",
      amount: "$250,000",
      status: "In Review",
      progress: 75,
      date: "Mar 15",
    },
    {
      id: "SBA-2024-002",
      amount: "$500,000",
      status: "Approved",
      progress: 100,
      date: "Mar 12",
    },
    {
      id: "SBA-2024-003",
      amount: "$150,000",
      status: "Documents Needed",
      progress: 30,
      date: "Mar 10",
    },
  ];

  const stats = [
    {
      label: "Total Applications",
      value: "12",
      change: "+3",
      trend: "up",
      icon: FileText,
    },
    {
      label: "Approved Amount",
      value: "$2.5M",
      change: "+18%",
      trend: "up",
      icon: DollarSign,
    },
    {
      label: "Avg. Processing",
      value: "48hrs",
      change: "-12hrs",
      trend: "down",
      icon: Clock,
    },
    {
      label: "Match Rate",
      value: "94%",
      change: "+5%",
      trend: "up",
      icon: Users,
    },
  ];

  // Chart data with different values
  const chartData = [
    { day: "Mon", applications: 12, target: 15 },
    { day: "Tue", applications: 8, target: 15 },
    { day: "Wed", applications: 15, target: 15 },
    { day: "Thu", applications: 10, target: 15 },
    { day: "Fri", applications: 18, target: 15 },
    { day: "Sat", applications: 6, target: 10 },
    { day: "Sun", applications: 4, target: 8 },
  ];

  const maxValue = Math.max(
    ...chartData.map((d) => Math.max(d.applications, d.target))
  );

  // Animation styles
  const animations = `
    @keyframes slideIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes progressFill {
      from { width: 0; }
      to { width: var(--target-width); }
    }
    .animate-slide-in { animation: slideIn 0.5s ease-out forwards; }
    .progress-fill { animation: progressFill 1s ease-out forwards; }
  `;

  return (
    <>
      <style>{animations}</style>
      <section
        className="py-24 relative bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 overflow-hidden"
        id="dashboard"
      >
        {/* Background patterns */}
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, rgba(6, 182, 212, 0.1) 1px, transparent 0)`,
              backgroundSize: "50px 50px",
            }}
          />
        </div>

        {/* Gradient orbs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
            <div
              className="opacity-0 animate-slide-in"
              style={{ animationFillMode: "forwards" }}
            >
              <div className="inline-flex items-center justify-center mb-4">
                <div className="w-12 h-0.5 bg-blue-300 mr-3"></div>
                <span className="text-cyan-400 font-semibold tracking-wider text-sm">
                  Real-Time Dashboard
                </span>
                <div className="w-12 h-0.5 bg-blue-300 ml-3"></div>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold">
                <span className="text-white">Track Your </span>
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-teal-400 text-transparent bg-clip-text">
                  Application
                </span>
              </h2>
              <p className="text-slate-400 mt-2">
                Monitor progress, view insights, and get real-time updates
              </p>
            </div>

            {/* Period selector */}
            <div className="flex items-center gap-2 bg-slate-800/50 p-1 rounded-xl border border-slate-700">
              {["day", "week", "month"].map((period) => (
                <button
                  key={period}
                  onClick={() => setSelectedPeriod(period)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                    selectedPeriod === period
                      ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, i) => {
              const IconComponent = stat.icon;
              return (
                <div
                  key={i}
                  className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 opacity-0 animate-slide-in"
                  style={{
                    animationDelay: `${i * 0.1}s`,
                    animationFillMode: "forwards",
                  }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center">
                      <IconComponent size={20} className="text-cyan-400" />
                    </div>
                    <div
                      className={`flex items-center gap-1 text-xs ${
                        stat.trend === "up" ? "text-teal-400" : "text-rose-400"
                      }`}
                    >
                      {stat.trend === "up" ? (
                        <ArrowUpRight size={14} />
                      ) : (
                        <ArrowDownRight size={14} />
                      )}
                      <span>{stat.change}</span>
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-sm text-slate-400">{stat.label}</p>
                </div>
              );
            })}
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Tracker & Chart */}
            <div className="lg:col-span-2 space-y-8">
              {/* Application Tracker Card */}
              <div
                className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 animate-slide-in opacity-0"
                style={{ animationFillMode: "forwards" }}
              >
                <div className="flex flex-col sm:flex-row gap-3 mb-8">
                  <div className="flex-1 relative">
                    <Search
                      size={18}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="text"
                      placeholder="Enter Application ID (e.g. SBA-2024-001)"
                      value={appId}
                      onChange={(e) => setAppId(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-all"
                    />
                  </div>
                  <button
                    onClick={() => setShowResult(!!appId)}
                    disabled={!appId}
                    className="px-6 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-xl font-medium hover:from-cyan-700 hover:to-blue-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <Search size={18} />
                    <span>Track</span>
                  </button>
                </div>

                {showResult && (
                  <div className="animate-slide-in">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-lg border border-cyan-500/20">
                          {appId}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 text-xs border border-teal-500/30 flex items-center gap-1">
                          <Zap size={12} />
                          Active
                        </span>
                      </div>
                      <button className="text-slate-400 hover:text-cyan-400 transition-colors">
                        <RefreshCw size={16} />
                      </button>
                    </div>

                    {/* Progress Tracker */}
                    <div className="relative mb-12 px-2">
                      {/* Progress line */}
                      <div className="absolute top-7 left-[calc(12.5%+1rem)] right-[calc(12.5%+1rem)] h-0.5 bg-slate-700 z-0" />
                      <div
                        className="absolute top-7 left-[calc(12.5%+1rem)] h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 z-0"
                        style={{ width: "66%" }}
                      />

                      <div className="flex justify-between relative z-10">
                        {stages.map((stage, i) => {
                          const IconComponent = stage.icon;
                          return (
                            <div
                              key={i}
                              className="flex flex-col items-center gap-3"
                            >
                              <div
                                className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${
                                  stage.done
                                    ? "bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border-2 border-cyan-500 text-cyan-400"
                                    : "bg-slate-900/50 border-2 border-slate-700 text-slate-500"
                                }`}
                              >
                                <IconComponent size={24} />
                              </div>
                              <span
                                className={`text-xs font-medium ${
                                  stage.done ? "text-white" : "text-slate-500"
                                }`}
                              >
                                {stage.label}
                              </span>
                              <span className="text-xs text-slate-600">
                                {stage.date}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Status Message */}
                    <div className="p-5 rounded-xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
                      <p className="text-sm text-slate-300">
                        <span className="text-cyan-400 font-medium">
                          Current Status:
                        </span>{" "}
                        Your application has been matched with 3 SBA-approved
                        lenders. Estimated approval within 48 hours.
                      </p>
                      <div className="flex items-center gap-4 mt-4">
                        <button className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1">
                          <Download size={12} />
                          Download Report
                        </button>
                        <button className="text-xs text-slate-400 hover:text-white transition-colors">
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Chart / Analytics Card */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <PieChart size={20} className="text-cyan-400" />
                    <h3 className="text-lg font-semibold text-white">
                      Application Analytics
                    </h3>
                  </div>
                  <select className="bg-slate-900 border border-slate-700 text-white text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-cyan-500">
                    <option>Last 7 days</option>
                    <option>Last 30 days</option>
                    <option>Last 3 months</option>
                  </select>
                </div>

                {/* Chart with visible bars */}
                <div className="relative mt-8">
                  {/* Y-axis labels */}
                  <div className="absolute -left-8 top-0 h-full flex flex-col justify-between text-xs text-slate-500">
                    <span>20</span>
                    <span>15</span>
                    <span>10</span>
                    <span>5</span>
                    <span>0</span>
                  </div>

                  {/* Chart area */}
                  <div className="ml-4 h-64 relative">
                    {/* Grid lines */}
                    {[0, 5, 10, 15, 20].map((value, i) => {
                      const topPosition = 100 - (value / 20) * 100;
                      return (
                        <div
                          key={i}
                          className="absolute left-0 right-0 border-t border-slate-700/30"
                          style={{ top: `${topPosition}%` }}
                        >
                          <span className="absolute -left-6 -top-2 text-xs text-slate-600 hidden">
                            {value}
                          </span>
                        </div>
                      );
                    })}

                    {/* Bars container */}
                    <div className="absolute inset-0 flex items-end justify-around">
                      {chartData.map((data, i) => {
                        const appHeight = (data.applications / 20) * 100;
                        const targetHeight = (data.target / 20) * 100;

                        return (
                          <div
                            key={i}
                            className="flex-1 flex flex-col items-center group"
                          >
                            {/* Bar group */}
                            <div className="relative w-full flex justify-center gap-1">
                              {/* Applications bar */}
                              <div className="relative w-4">
                                <div
                                  className="absolute bottom-0 w-full bg-gradient-to-t from-cyan-500 to-blue-500 rounded-t-lg cursor-pointer hover:from-cyan-600 hover:to-blue-600 transition-all"
                                  style={{
                                    height: `${appHeight}%`,
                                    maxHeight: "100%",
                                    minHeight: appHeight > 0 ? "4px" : "0",
                                  }}
                                >
                                  {/* Tooltip */}
                                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-700 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                                    {data.applications} apps
                                  </div>
                                </div>
                              </div>

                              {/* Target bar */}
                              <div className="relative w-4">
                                <div
                                  className="absolute bottom-0 w-full bg-slate-600 rounded-t-lg opacity-50"
                                  style={{
                                    height: `${targetHeight}%`,
                                    maxHeight: "100%",
                                    minHeight: targetHeight > 0 ? "4px" : "0",
                                  }}
                                >
                                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-700 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                                    target {data.target}
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Day label */}
                            <span className="text-xs text-slate-500 mt-4">
                              {data.day}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Chart Legend */}
                <div className="flex items-center justify-center gap-6 mt-8 pt-4 border-t border-slate-700">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded" />
                    <span className="text-xs text-slate-400">Applications</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-slate-600 rounded" />
                    <span className="text-xs text-slate-400">Daily Target</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Notifications & Recent Apps */}
            <div className="space-y-8">
              {/* Recent Applications */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <FileText size={18} className="text-cyan-400" />
                  Recent Applications
                </h3>
                <div className="space-y-4">
                  {applications.map((app, i) => (
                    <div
                      key={i}
                      className="group p-4 rounded-xl bg-slate-900/50 border border-slate-700 hover:border-cyan-500/50 transition-all cursor-pointer"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <span className="text-sm font-mono text-cyan-400">
                            {app.id}
                          </span>
                          <p className="text-lg font-bold text-white mt-1">
                            {app.amount}
                          </p>
                        </div>
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            app.status === "Approved"
                              ? "bg-teal-500/10 text-teal-400 border border-teal-500/30"
                              : app.status === "In Review"
                              ? "bg-blue-500/10 text-blue-400 border border-blue-500/30"
                              : "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                          }`}
                        >
                          {app.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500">{app.date}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-slate-400">Progress</span>
                          <span className="text-cyan-400">{app.progress}%</span>
                        </div>
                      </div>
                      <div className="w-full h-1 bg-slate-700 rounded-full mt-2 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                          style={{ width: `${app.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-4 px-4 py-3 text-sm text-cyan-400 hover:text-white border border-cyan-500/20 hover:border-cyan-500 rounded-xl transition-all">
                  View All Applications
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default StatusTracker;
