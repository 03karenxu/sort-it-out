function Timer({ timeLeft, initialTime }) {
  const percentage = (timeLeft / initialTime) * 100;

  return (
    <div className="timer">
      <div className="timer-bar" style={{ width: `${percentage}%` }} />
    </div>
  );
}

export default Timer;
