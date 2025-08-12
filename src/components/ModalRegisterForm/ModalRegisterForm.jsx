import "./ModalRegisterForm.css";

export const ModalRegisterForm = (props) => {
  const { open } = props;
  const { close } = props;

  if (!open) return null;

  return (
    <div className="modal">
      <form action="#">
        <div className="image">
          <img src="https://smartcode.am/public/image/reg.png" alt="img" />
        </div>
        <div className="close" onClick={close}>
          X
        </div>
        <div className="boxModal">
          <h2>Գրանցվել դասընթացին</h2>
          <input type="text" placeholder="text" />
          <input type="text" placeholder="text" />
          <input type="text" placeholder="text" />
          <input type="text" placeholder="text" />
          <input type="text" placeholder="text" />
        </div>
      </form>
    </div>
  );
};
