import { useState } from "react";
import { ModalRegisterForm } from "../ModalRegisterForm/ModalRegisterForm";

import "./RegisterButton.css";

export const RegisterButton = (props) => {
  const [bool, setBool] = useState(false);
  return (
    <>
      <ModalRegisterForm open={bool} close={() => setBool(false)} />
      <p className="registerOrange" onClick={() => setBool(true)}>
        Սկսե՛լ ուսումը
      </p>
    </>
  );
};
