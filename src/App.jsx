import { Nav } from "./components/Nav/Nav";
import { Header } from "./components/Header/Header";
import { MainSection } from "./components/MainSection/MainSection";
import { useRef } from "react";

export const App = (props) => {
  const lessonsRef = useRef(null);
  const advantageRef = useRef(null);

  const lessonScroolRef = () =>
    lessonsRef.current.scrollIntoView({ behavior: "smooth" });

  const advantagscrolleRef = () =>
    advantageRef.current.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <Nav
        navLink={props.navLink}
        lessonScroolRef={lessonScroolRef}
        advantagscrolleRef={advantagscrolleRef}
      />
      <Header webSitePageData={props.webSitePageData} />
      <MainSection
        dataLessons={props.dataLessons}
        adventageData={props.adventageData}
        lessonsRef={lessonsRef}
        advantageRef={advantageRef}
      />
    </>
  );
};
