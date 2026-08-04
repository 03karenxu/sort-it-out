import { useState, useEffect } from "react";
import Scoreboard from "../components/Scoreboard";
import Bin from "../components/Bin";
import Timer from "../components/Timer";
import Item from "../components/Item";

import { items } from "../data/items";
import { bins } from "../data/bins";
import { shuffleArray } from "../utils";

export default function Game({ onGameOver }) {
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [shuffledItems, setShuffledItems] = useState(() => shuffleArray(items));
  const [currItemIdx, setCurrItemIdx] = useState(0);
  const currItem = shuffledItems[currItemIdx];
  const [initialTime, setInitialTime] = useState(10 * 1000);
  const [timeLeft, setTimeLeft] = useState(initialTime);

  function nextItem() {
    setCurrItemIdx((curr) => curr + 1);
    setFeedback("");
    const amountToDecrement = initialTime > 5000 ? 1000 : 500;
    const newTime = Math.max(initialTime - amountToDecrement, 1 * 1000);
    setInitialTime(newTime);
    setTimeLeft(newTime);
  }

  function loseLife() {
    if (lives === 1) {
      onGameOver(score);
    }
    setLives((prev) => prev - 1);
  }

  function handleBinSelect(binName) {
    if (feedback) {
      return;
    }
    if (currItem.correctBin === binName) {
      // correct bin was selected
      setFeedback("Correct!");
      setScore(score + 1);
    } else {
      // wrong bin was selected
      setFeedback("Wrong!");
      loseLife();
    }
    setTimeout(nextItem, 1000);
  }

  // timer countdown
  useEffect(() => {
    if (feedback) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => Math.max(prev - 10, 0));
    }, 10);

    return () => {
      clearInterval(interval);
    };
  }, [currItemIdx, feedback]);

  // timer done
  useEffect(() => {
    let timeout;
    if (timeLeft <= 0 && !feedback) {
      loseLife();
      setFeedback("Too Slow!");
      timeout = setTimeout(nextItem, 1000);
    }
    return () => {
      clearTimeout(timeout);
    };
  }, [timeLeft]);

  return (
    <div className="gamescreen">
      <Scoreboard score={score} lives={lives} className="top-bar" />
      <Timer timeLeft={timeLeft} initialTime={initialTime} />
      <Item currItem={currItem} feedback={feedback} />
      <div className="bins">
        {bins.map((bin) => (
          <Bin
            key={bin.text}
            image={bin.image}
            text={bin.text}
            onSelect={handleBinSelect}
          />
        ))}
      </div>
    </div>
  );
}
