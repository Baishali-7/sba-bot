import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  FileText,
  Clock,
  CheckCircle,
  HelpCircle,
  ArrowRight,
} from "lucide-react";

const SBAchatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "bot",
      text: "Hello, I'm your SBA Loan Assistant. How may I help you today?",
      options: [
        "Check eligibility",
        "Application status",
        "Document assistance",
        "Speak with specialist",
      ],
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const quickReplies = [
    { text: "Eligibility", icon: CheckCircle },
    { text: "Loan Programs", icon: FileText },
    { text: "Processing Time", icon: Clock },
    { text: "Support", icon: HelpCircle },
  ];

  const handleSendMessage = (e) => {
    e?.preventDefault();
    if (!inputText.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      type: "user",
      text: inputText,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = generateResponse(inputText);
      setMessages((prev) => [
        ...prev,
        {
          id: prev.length + 1,
          type: "bot",
          text: botResponse.text,
          options: botResponse.options,
        },
      ]);
      setIsTyping(false);
    }, 1000);
  };

  const generateResponse = (input) => {
    const lowercaseInput = input.toLowerCase();

    if (
      lowercaseInput.includes("eligibility") ||
      lowercaseInput.includes("qualify")
    ) {
      return {
        text: "To determine eligibility, we typically evaluate:\n\n• Minimum 2 years in operation\n• Annual revenue exceeding $100,000\n• Credit score of 650 or higher\n\nWould you like to proceed with an eligibility assessment?",
        options: [
          "Start assessment",
          "View requirements",
          "Contact specialist",
        ],
      };
    } else if (
      lowercaseInput.includes("document") ||
      lowercaseInput.includes("paperwork")
    ) {
      return {
        text: "Our system automates all required SBA documentation:\n\n• SBA Form 1919 (Statement of Personal History)\n• SBA Form 1920 (Statement of Business History)\n• Financial statements\n• Business plan template\n\nWould you like to generate these documents?",
        options: ["Generate documents", "View samples", "Get assistance"],
      };
    } else if (
      lowercaseInput.includes("status") ||
      lowercaseInput.includes("application")
    ) {
      return {
        text: "You can track your application status in real-time. Please provide your application ID or registered email address to retrieve your current status.",
        options: ["Check status", "New application", "Need help"],
      };
    } else if (
      lowercaseInput.includes("time") ||
      lowercaseInput.includes("how long")
    ) {
      return {
        text: "Our automated process significantly reduces waiting times:\n\n• Application completion: 10-15 minutes\n• Document generation: Instant\n• Initial review: 24-48 hours\n• Average funding: 7-10 days",
        options: ["Start application", "Learn more", "Calculate timeline"],
      };
    } else if (
      lowercaseInput.includes("cost") ||
      lowercaseInput.includes("fee")
    ) {
      return {
        text: "Our pricing structure is transparent:\n\n• Basic: Free (Application & document generation)\n• Pro: $49/month (Priority support & analytics)\n• Enterprise: Custom (Dedicated specialist)\n\nWhich option interests you?",
        options: ["Basic plan", "Pro plan", "Enterprise"],
      };
    } else {
      return {
        text: "I can assist you with the following:\n\n• Eligibility requirements\n• Document preparation\n• Application status\n• Loan programs\n• Processing timelines\n\nHow may I help you?",
        options: [
          "Check eligibility",
          "Document help",
          "Application status",
          "Loan programs",
        ],
      };
    }
  };

  const handleQuickReply = (text) => {
    setInputText(text);
    setTimeout(() => handleSendMessage(), 100);
  };

  const handleOptionClick = (option) => {
    const userMessage = {
      id: messages.length + 1,
      type: "user",
      text: option,
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = generateResponse(option);
      setMessages((prev) => [
        ...prev,
        {
          id: prev.length + 1,
          type: "bot",
          text: botResponse.text,
          options: botResponse.options,
        },
      ]);
      setIsTyping(false);
    }, 800);
  };

  // Professional opening transition variants
  const chatButtonVariants = {
    initial: { scale: 0, opacity: 0 },
    animate: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 20,
      },
    },
    hover: {
      scale: 1.05,
      transition: { duration: 0.2 },
    },
    tap: { scale: 0.95 },
  };

  const chatWindowVariants = {
    initial: {
      opacity: 0,
      y: 20,
      scale: 0.95,
    },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 25,
        mass: 1,
      },
    },
    exit: {
      opacity: 0,
      y: 20,
      scale: 0.95,
      transition: {
        duration: 0.2,
        ease: "easeOut",
      },
    },
  };

  const messageVariants = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        variants={chatButtonVariants}
        initial="initial"
        animate="animate"
        whileHover="hover"
        whileTap="tap"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 rounded-full shadow-lg flex items-center justify-center text-white hover:bg-blue-700 transition-colors z-50"
      >
        <MessageCircle size={24} />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></span>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div
            key="chat-window"
            variants={chatWindowVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed bottom-24 right-6 w-96 h-[600px] bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-50 flex flex-col"
          >
            {/* Header */}
            <div className="bg-gray-900 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center">
                  <Bot size={18} className="text-gray-300" />
                </div>
                <div>
                  <h3 className="font-medium text-sm">SBA Loan Assistant</h3>
                  <p className="text-xs text-gray-400">
                    Online · Instant replies
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors"
                aria-label="Close chat"
              >
                <X size={16} className="text-gray-400" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-250">
              <AnimatePresence initial={false}>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    variants={messageVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className={`flex ${
                      message.type === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {message.type === "bot" && (
                      <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0 mr-2 mt-1">
                        <Bot size={12} className="text-gray-600" />
                      </div>
                    )}

                    <div
                      className={`max-w-[80%] ${
                        message.type === "user" ? "order-1" : ""
                      }`}
                    >
                      {message.type === "bot" ? (
                        <div className="bg-white rounded-lg rounded-tl-none p-3 border border-gray-200 shadow-sm">
                          <p className="text-gray-700 text-sm whitespace-pre-line">
                            {message.text}
                          </p>

                          {/* Options */}
                          {message.options && (
                            <div className="mt-3 space-y-1.5">
                              {message.options.map((option, idx) => (
                                <button
                                  key={idx}
                                  onClick={() => handleOptionClick(option)}
                                  className="w-full text-left text-xs bg-gray-50 hover:bg-gray-100 text-gray-600 rounded px-2 py-1.5 transition-colors flex items-center justify-between group border border-gray-200"
                                >
                                  <span>{option}</span>
                                  <ArrowRight
                                    size={12}
                                    className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400"
                                  />
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="bg-blue-600 rounded-lg rounded-tr-none p-3">
                          <p className="text-white text-sm">{message.text}</p>
                        </div>
                      )}
                    </div>

                    {message.type === "user" && (
                      <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 ml-2 mt-1">
                        <User size={12} className="text-blue-600" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center mr-2">
                    <Bot size={12} className="text-gray-600" />
                  </div>
                  <div className="bg-white rounded-lg rounded-tl-none p-4 border border-gray-200">
                    <div className="flex gap-1">
                      <span
                        className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0s" }}
                      ></span>
                      <span
                        className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></span>
                      <span
                        className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.4s" }}
                      ></span>
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            <div className="p-3 border-t border-gray-200 bg-white">
              <div className="flex gap-2 mb-3 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-gray-300">
                {quickReplies.map((reply, idx) => {
                  const Icon = reply.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleQuickReply(reply.text)}
                      className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-full text-xs text-gray-600 whitespace-nowrap transition-colors border border-gray-200"
                    >
                      <Icon size={10} className="text-gray-500" />
                      {reply.text}
                    </button>
                  );
                })}
              </div>

              {/* Input */}
              <form onSubmit={handleSendMessage} className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-gray-700 text-sm placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                />
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
                  aria-label="Send message"
                >
                  <Send size={14} />
                </button>
              </form>

              {/* Footer */}
              <p className="text-center text-xs text-gray-400 mt-3">
                SBA Bot Assistant ·
                <button className="text-gray-500 hover:text-gray-600 ml-1">
                  Privacy Policy
                </button>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SBAchatbot;
