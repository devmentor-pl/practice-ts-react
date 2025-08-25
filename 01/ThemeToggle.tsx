import useTheme from "./useTheme";

function ThemeToggle() {
    const { theme, setTheme } = useTheme()
  return (
   <button onClick={() => setTheme(theme === "jasny" ? "ciemny" : "jasny")}>Przełącz na {(theme === "jasny" ? "ciemny" : "jasny")}</button>
  );
}

export default ThemeToggle;
