import "./WebSitePage.css";

export const WebSitePage = (props) => {
  return (
    <div className="webBox">
      {props.webSitePageData.map((w, i) => {
        return (
          <a href={w.link} key={i} target="_blank">
            <i className={w.logo}></i>
          </a>
        );
      })}
    </div>
  );
};
