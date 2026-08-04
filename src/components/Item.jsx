function Item({ currItem, feedback }) {
  return (
    <section className="item-div">
      <div className="feedback">{feedback || "\u00A0"}</div>
      <img src={currItem.image} alt={currItem.name} className="item-img"></img>
      <p className="item-name">{currItem.name}</p>
    </section>
  );
}

export default Item;
