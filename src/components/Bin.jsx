function Bin({ emoji, text, onSelect }) {
  return (
    <div className="bin" onClick={() => onSelect(text)}>
      <span className="bin-emoji">{emoji}</span>
      <p>{text}</p>
    </div>
  );
}

export default Bin;
