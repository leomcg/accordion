import React, { useState } from "react";
import data from "./data";
import Question from "./Question";
function App() {
  return (
    <ul>
      {data.map((q) => (
        <Question {...q} />
      ))}
    </ul>
  );
}

export default App;
