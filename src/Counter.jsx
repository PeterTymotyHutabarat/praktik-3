import React, { useState } from "react";
import "./Counter.css";

export default function Counter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(prev => prev + 1);
  }

  function decrement() {
    setCount(prev => prev - 1);
  }

  function reset() {
    setCount(0);
  }

  return (
    <div className="counter">
      <h2>Counter App</h2>
      <div className="display">{count}</div>
      <div className="controls">
        <button onClick={decrement} className="btn">-</button>
        <button onClick={reset} className="btn">Reset</button>
        <button onClick={increment} className="btn">+</button>
      </div>
    </div>
  );
}
