function Item({ currItem, feedback }) {
  return (
    <section className="item">
      <div className="feedback">{feedback || "\u00A0"}</div>
      <span className="item-emoji">{currItem.emoji}</span>
      <p>{currItem.name}</p>
    </section>
  );
}

export default Item;
