import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const FAQItem = ({
  question,
  answer,
}) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-slate-200 dark:border-slate-800 rounded-2xl">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center p-5 text-left"
      >
        <span className="font-semibold">
          {question}
        </span>

        <FaChevronDown
          className={`transition ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="px-5 pb-5 text-slate-600 dark:text-slate-300">
          {answer}
        </div>
      )}
    </div>
  );
};

export default FAQItem;