import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";

function App() {
  const [buttonText, setButtonText] = useState("Click me!");
  const onButtonClick = () => {
    if (buttonText === "Click me!") {
      setButtonText("You clicked me!");
    }

    if (buttonText === "You clicked me!") {
      setButtonText("Stop clicking me!");
    }

    setTimeout(() => {
      setButtonText("Click me!");
    }, 3000);
  };

  const [counter, setCounter] = useState(0);

  const plus = () => {
    setCounter(counter + 1);
  };

  const minus = () => {
    setCounter(counter - 1);
  };

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>Welcome to react!</p>
        <button onClick={onButtonClick}>{buttonText}</button>
        <button onClick={plus}>+</button>
        <button onClick={minus}>-</button>
        <div>{counter}</div>
      </header>
    </div>
  );
}

export default App;
