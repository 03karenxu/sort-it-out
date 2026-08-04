import { useEffect, useState } from "react";

import Start from "./views/Start";
import GameOver from "./views/Gameover";
import Game from "./views/Game";

import { items } from "./data/items";
import { bins } from "./data/bins";
import { preloadImages } from "./utils";

import "./App.css";

function App() {
  const [screen, setScreen] = useState("start");
  const [finalScore, setFinalScore] = useState(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  useEffect(() => {
    const images = [
      ...items.map((item) => item.image),
      ...bins.map((bin) => bin.image),
    ];
    preloadImages(images).then(() => {
      setImagesLoaded(true);
    });
  }, []);

  return (
    <div className="app">
      {screen === "start" && !imagesLoaded && <h2>Loading...</h2>}
      {screen === "start" && imagesLoaded && (
        <Start
          onStart={() => {
            setScreen("game");
          }}
        />
      )}
      {screen === "game" && (
        <Game
          onGameOver={(score) => {
            setScreen("gameover");
            setFinalScore(score);
          }}
        />
      )}
      {screen === "gameover" && (
        <GameOver
          score={finalScore}
          onReplay={() => {
            setScreen("game");
          }}
        />
      )}
    </div>
  );
}

export default App;
