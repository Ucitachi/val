import { useState } from "react";
import "./App.css";

function App() {
  const [noStyle, setNoStyle] = useState({});

  const moveNoButton = () => {
    const x = Math.random() * 300 - 150;
    const y = Math.random() * 300 - 150;

    setNoStyle({
      transform: `translate(${x}px, ${y}px)`,
    });
  };

  const sayYes = () => {
    alert("YAYYY 💖💍 You just made me the happiest person 🥰");
  };

  return (
    <div className="container">
      <h1>Hey Love 💕</h1>
      <h2>Will you be my Valentine Aishuuuu? 🌹💘</h2>

      <div className="buttons">
        <button className="yes" onClick={sayYes}>
          Yes 😍
        </button>

        <button
          className="no"
          style={noStyle}
          onMouseEnter={moveNoButton}
        >
          No 🙈
        </button>
      </div>

      <p className="footer">Made with ❤️ just for you</p>
    </div>
  );
}

export default App;
