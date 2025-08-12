import { createRoot } from "react-dom/client";
import { App } from "./App.jsx";
import {
  navLink,
  webSitePageData,
  dataLessons,
  adventageData,
} from "./db/db.js";

createRoot(document.getElementById("root")).render(
  <App
    navLink={navLink}
    dataLessons={dataLessons}
    adventageData={adventageData}
    webSitePageData={webSitePageData}
  />
);
