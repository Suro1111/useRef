import "./NavLink.css";

export const NavLink = (props) => {
  console.log(props);
  
  return (
    <ul>
      <li onClick={props.lessonScroolRef}>Դասընթացներ</li>
      <li onClick={props.advantagscrolleRef}>Առավելություններ</li>
      <li>Թրեյներներ</li>
      <li>Մեր մասին</li>
    </ul>
  );
};
