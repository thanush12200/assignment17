import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState("black");

  const toggleColor = () => {
    switch (color) {
      case "black":
        setColor("white");
        break;
      case "white":
        setColor("black");
        break;
      default:
        setColor("black");
    }
  };

  return (
    <button className={`togglebutton ${color}`} onClick={toggleColor}>
      Toggle Color
    </button>
  );
}

export default App;