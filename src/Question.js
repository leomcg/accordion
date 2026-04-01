import React, { useState } from "react";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";
const Question = ({ title, info, id }) => {
  const [showAnswer, setShowAnswer] = useState(false);
  return (
    <li key={id}>
      <h3>{title}</h3>
      {showAnswer ? <p>{info}</p> : ""}
      {showAnswer ? (
        <AiOutlineMinus onClick={() => setShowAnswer(false)} />
      ) : (
        <AiOutlinePlus onClick={() => setShowAnswer(true)} />
      )}
    </li>
  );
};

export default Question;
