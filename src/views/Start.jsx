export default function Start({ onStart }) {
  return (
    <div className="start">
      <h2>Sort it Out!</h2>
      <p>Learn how to sort your garbage the right way</p>
      <button onClick={onStart}>Play</button>
    </div>
  );
}
