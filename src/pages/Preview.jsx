import React from "react";
import { Navbar } from "../components/Navbar";
import HeroSection from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import EligibilityChecker from "../components/Checker";
import StatusTracker from "../components/Tracker";
import FeaturesSection from "../components/Features";
import ComparisonSection from "../components/Comparison";
import SBAchatbot from "../components/Chatbot";
import ContactFooter from "../components/Contact";

const Preview = () => {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <HowItWorks />
      <EligibilityChecker />
      <StatusTracker />
      <FeaturesSection />
      <ComparisonSection />
      <SBAchatbot />
      <ContactFooter />
    </div>
  );
};

export default Preview;
