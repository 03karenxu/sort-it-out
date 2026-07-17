function GameOver({ onReplay, score }) {
  return (
    <div className="game-over">
      <h2>Game Over!</h2>
      <p>Final Score: {score}</p>
      <button onClick={onReplay}>Play Again</button>
    </div>
  );
}

export default GameOver;
