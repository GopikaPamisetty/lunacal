import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ExperienceBox = ({ highlight }) => {
  return (
    <div className="relative w-[400px] h-[250px] bg-[#1f2937] rounded-2xl flex flex-col items-center justify-center text-center shadow-xl">
      <h2 className="text-xl font-semibold mb-2">Experience Recommendation</h2>
      <p className="text-gray-400 text-sm">Your latest AI-based insights</p>

      {/* Right Arrow Icon */}
      <ArrowRight
        className={`absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 transition-colors duration-300 ${
          highlight ? "text-blue-400" : "text-gray-500"
        }`}
      />

      {/* Blue Glow Animation */}
      <AnimatePresence>
        {highlight && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, scale: 1.05 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="absolute inset-0 rounded-2xl ring-4 ring-blue-400/60 shadow-[0_0_25px_5px_rgba(59,130,246,0.4)]"
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default ExperienceBox;
