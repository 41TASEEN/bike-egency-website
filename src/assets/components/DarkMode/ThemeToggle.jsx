import { FaMoon, FaSun } from "react-icons/fa";
import useDarkMode from "../../hooks/useDarkMode";

const ThemeToggle = () => {
  const [darkMode, setDarkMode] = useDarkMode();

  return (
    <button
      aria-label="Toggle Theme"
      onClick={() => setDarkMode(!darkMode)}
      className="h-10 w-10 rounded-full flex items-center justify-center border border-slate-300 dark:border-slate-700 hover:scale-110 transition-all duration-300"
    >
      {darkMode ? <FaSun /> : <FaMoon />}
    </button>
  );
};

export default ThemeToggle;