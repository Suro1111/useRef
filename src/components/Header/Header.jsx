import "./Header.css";

import headerLogo from "../../assets/images/header.svg";
import { RegisterButton } from "../RegisterButton/RegisterButton";
import { WebSitePage } from "../webSitePage/WebSitePage";

export const Header = (props) => {
  
  return (
    <header>
      <div className="container">
        <div className="headerBlock">
          <div className="box">
            <h1 className="title">
              <strong>Սովորի՛ր</strong> ծրագրավորում <br />
              <strong>Դարձի՛ր</strong> պահանջված մասնագետ
            </h1>
            <p>Որակյալ ուսուցում, անվճար պրակտիկա, երաշխավորված աշխատանք։</p>
            <div className="ceil">
              <RegisterButton />
              <div className="goVideo">
                <i className="far fa-play-circle"></i>
                Տեսանյութ
              </div>
            </div>
            <WebSitePage webSitePageData={props.webSitePageData}/>
          </div>
          <img src={headerLogo} alt="headerLogo" />
        </div>
      </div>
    </header>
  );
};
