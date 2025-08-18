import './App.css';
import ThemeToggle from "../01/ThemeToggle";
import { useEffect } from "react";
import useTheme from "../01/useTheme";
import Footer from "../02/Footer"

function App() {
  const { theme } = useTheme();

  useEffect(() => {
    document.body.className = theme; 
  }, [theme]);

  return (
    <>
      <ThemeToggle />
      <h1>TypeScript: React</h1>
      <Footer />
    </>
  );
}

export default App;
