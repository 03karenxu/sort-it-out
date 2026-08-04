function Bin({ image, text, onSelect }) {
  return (
    <div className="bin" onClick={() => onSelect(text)}>
      <img src={image} alt={text} className="bin-img" />

      <p className="bin-label">{text}</p>
    </div>
  );
}

export default Bin;
