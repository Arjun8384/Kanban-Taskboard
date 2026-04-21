import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
  const { toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="navbar">
      <h2>Kanban Task Board</h2>
      <button onClick={toggleTheme}>Dark/Light</button>
    </nav>
  );
}

export default Navbar;