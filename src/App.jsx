import { useState, useEffect } from "react";
import "./App.css";
import { items } from "./data/items";
import { bins } from "./data/bins";
import Bin from "./components/Bin";
import Scoreboard from "./components/Scoreboard";
import Item from "./components/Item";
import GameOver from "./components/Gameover";

function App() {
  const [score, setScore] = useState(0);
  const [currIdx, setCurrIdx] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const currItem = items[currIdx];

  function handleSelect(binName) {
    if (feedback !== null) return;
    if (currItem.correctBin === binName) {
      setScore(score + 1);
      setFeedback("Correct!");
    } else {
      setFeedback("Wrong bin!");
    }
  }

  function onReplay() {
    setCurrIdx(0);
    setScore(0);
  }

  useEffect(() => {
    if (feedback === null) return;
    const timer = setTimeout(() => {
      setFeedback(null);
      setCurrIdx((prev) => prev + 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [feedback]);

  return (
    <div className="app">
      {currIdx < items.length ? (
        <>
          <Scoreboard score={score} />
          <Item currItem={currItem} feedback={feedback} />
          <div className="bins">
            {bins.map((bin) => (
              <Bin
                key={bin.text}
                emoji={bin.emoji}
                text={bin.text}
                onSelect={handleSelect}
              />
            ))}
          </div>
        </>
      ) : (
        <GameOver onReplay={onReplay} score={score} />
      )}
    </div>
  );
}

export default App;
