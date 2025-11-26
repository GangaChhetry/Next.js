"use client";

interface ThemeToggleProps {
  dark: boolean;
  setDark: React.Dispatch<React.SetStateAction<boolean>>;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ dark, setDark }) => {
  return (
    <button
      onClick={() => setDark(!dark)}
      className="px-4 py-2 bg-blue-900 text-white rounded hover:bg-blue-300 transition-colors dark:text-red-50"
    >
      {dark ? "Switch to Light" : "Switch to Dark"}
    </button>
  );
};

export default ThemeToggle;
