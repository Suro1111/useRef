import "./SectionTitleInfo.css";

export const SectionTitleInfo = (props) => {
  return (
    <div className="container">
      <div className="containerBlock">
        <h2>
          {props.title} <strong>{props.titleBold}</strong>
        </h2>
        <p>{props.desq}</p>
        <div className="borderOrange"></div>
      </div>
    </div>
  );
};
