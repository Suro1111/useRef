export const OpenCloseFunction = (props) => {
  const { item, isOpen, onItemClick } = props;
  // amen item
  // boolean arjeq (false)
  // mer stexcac funkciana cnoxic
  const isThisItemOpen = isOpen;

  return (
    <div
      className={isThisItemOpen ? "item open" : "item close"}
      onClick={() => onItemClick(item.id)}
    >
      <div className="childBox">
        <i className={item.itemLogo}></i>
        <h3>
          <strong>{item.stronTitle}</strong> {item.title}
        </h3>
      </div>
      <i className={isThisItemOpen ? item.arrowUp : item.arrow}></i>
      {isThisItemOpen && <p className="textInfo">{item.text}</p>}
    </div>
  );
};
