import React from "react";
import { HelpCircle } from "lucide-react"; // built-in icon from lucide-react

const Sidebar = ({ onQuestionClick }) => {
  return (
    <div className="w-20 bg-[#1a1f2b] flex flex-col items-center py-6 gap-6 shadow-lg">
      <button
        onClick={onQuestionClick}
        className="p-3 rounded-full hover:bg-[#2a3244] transition-colors duration-300"
      >
        <HelpCircle className="w-6 h-6 text-gray-300 hover:text-blue-400 transition-colors" />
      </button>

      {/* You can add more sidebar icons here later (home, about, etc.) */}
    </div>
  );
};

export default Sidebar;
