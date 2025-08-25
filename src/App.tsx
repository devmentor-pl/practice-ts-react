import './App.css';
import ThemeToggle from "../01/ThemeToggle";
import { useEffect } from "react";
import useTheme from "../01/useTheme";
import Footer from "../02/Footer"
import Journal from "../03/Journal"
import WritingStats from "../04/WritingStats"
import BBCodeEditor from "../05/BBCodeEditor"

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
      <Journal />
      <WritingStats />
      <BBCodeEditor />
    </>
  );
}

export default App;
