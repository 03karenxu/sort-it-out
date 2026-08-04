export default function Scoreboard({ score, lives }) {
  return (
    <div className="scoreboard">
      <p className="score">Score: {score}</p>
      <div className="hearts">
        {new Array(lives).fill(0).map((_, index) => (
          <span key={index}>❤️</span>
        ))}
      </div>
    </div>
  );
}
