import React, { useState } from "react";

const App = () => {
  const [botMove, changeBotMove] = useState("");
  const [playerMove, changePlayerMove] = useState("");
  const [playerScore, changePlayerScore] = useState(0);
  const [botScore, changeBotScore] = useState(0);

  function handleClick(p, b = "") {
    changePlayerMove(p);
    b = setBotMove();
    getWinner(p, b);
  }

  function setBotMove() {
    const randomInt = Math.floor(Math.random() * 3) + 1;

    if (randomInt === 1) {
      changeBotMove("🪨");
      return "🪨";
    } else if (randomInt === 2) {
      changeBotMove("📄");
      return "📄";
    }
    if (randomInt === 3) {
      changeBotMove("✂️");
      return "✂️";
    }
  }

  function getWinner(bMove, pMove) {
    if (
      (bMove === "🪨" && pMove === "📄") ||
      (bMove === "📄" && pMove === "✂️") ||
      (bMove === "✂️" && pMove === "🪨")
    ) {
      changePlayerScore((playerScore) => playerScore + 1);
    } else if (
      (bMove === "📄" && pMove === "🪨") ||
      (bMove === "✂️" && pMove === "📄") ||
      (bMove === "🪨" && pMove === "✂️")
    ) {
      changeBotScore((botScore) => botScore + 1);
    }
  }

  return (
    <div>
      <h1>Rock Paper Scissor</h1>
      <h2>Computer : Player</h2>
      <h2>
        {playerScore} : {botScore}
      </h2>
      <h2>
        {botMove} : {playerMove}
      </h2>
      <button
        onClick={() => {
          handleClick("🪨");
        }}
      >
        🪨
      </button>
      <button
        onClick={() => {
          handleClick("📄");
        }}
      >
        📄
      </button>
      <button
        onClick={() => {
          handleClick("✂️");
        }}
      >
        ✂️
      </button>
    </div>
  );
};

export default App;
