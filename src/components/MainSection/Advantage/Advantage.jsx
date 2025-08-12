import { useState } from "react";

import advantageLogo from "../../../assets/images/advantage.svg";
import { SectionTitleInfo } from "../SectionTitleInfo/SectionTitleInfo";
import { RegisterButton } from "../../RegisterButton/RegisterButton";
import { OpenCloseFunction } from "./OpenCloseFunction/OpenCloseFunction";

import "./Advantage.css";

export const Advantage = (props) => {
  const [openItemId, setOpenItemId] = useState(null);

  function handleItemClick(itemId) {
    setOpenItemId(openItemId === itemId ? null : itemId);
  }

  return (
    <section id="advantage" ref={props.advantageRef}>
      <SectionTitleInfo
        title="Ինչո՞ւ սովորել"
        titleBold="մեզ մոտ"
        desq="Մեզ մոտ ծրագրավորում սովորելը ձեռնտու է"
      />
      <div className="container">
        <div className="containerBox">
          <img src={advantageLogo} alt="advantageLogo" />
          <div className="box">
            {props.adventageData.map((item) => {
              return (
                <OpenCloseFunction
                  item={item}
                  key={item.id}
                  isOpen={openItemId === item.id}
                  onItemClick={handleItemClick}
                />
              );
            })}
          </div>
        </div>
      </div>
      <RegisterButton adventageData={props.adventageData} />
    </section>
  );
};
