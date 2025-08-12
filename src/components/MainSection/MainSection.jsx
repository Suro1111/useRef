import { Advantage } from "./Advantage/Advantage";
import { ProgramingLessons } from "./ProgramingLessons/PrograminLessons";

export const MainSection = (props) => {
  return (
    <main>
      <ProgramingLessons dataLessons={props.dataLessons} lessonsRef={props.lessonsRef}/>
      <Advantage adventageData={props.adventageData} advantageRef={props.advantageRef}/>
    </main>
  );
};
