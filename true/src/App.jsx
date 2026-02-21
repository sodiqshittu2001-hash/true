import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [isEven, setIsEven] = useState(true);

  const increment = () => {
    const newCount = count + 1;
    setCount(newCount);
    setIsEven(newCount % 2 === 0);
  };

  return (
    <>
      <h1>{count}</h1>
      <h2>{isEven ? "Even" : "Odd"}</h2>
      <button onClick={increment}>Increment</button>
    </>
  );
}

function Toggle() {
  const [isOn, setIsOn] = useState(false);

  return (
    <>
      <h1 style={{ color: isOn ? "green" : "red" }}>
        {isOn ? "ON" : "OFF"}
      </h1>

      <button onClick={() => setIsOn(prev => !prev)}>
        Toggle
      </button>
    </>
  );
}

function App() {
  return (
    <>
      <Counter />
      <Toggle />
    </>
  );
}

export default App;