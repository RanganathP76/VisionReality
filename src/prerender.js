import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";

export { PAGES } from "./data/seo";
export { ERPS } from "./data/erps";
export { PROJECTS } from "./data/projects";
export { default as SITE_CONFIG } from "./data/site.json";

export const render = (url) =>
  renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
