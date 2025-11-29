import { useTheme } from "./useTheme";

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <header className="header">
      <h1 className="header__title"></h1>

      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label="Cambiar tema"
      >
        {isDark ? "🌙" : "☀️"}
      </button>
    </header>
  );
};

export default Header;
