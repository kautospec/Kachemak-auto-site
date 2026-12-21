import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { seoRoutes } from "./seo";

export { autoRepairJsonLd, canonicalUrl, renderSeoHead, seoForPath, seoRoutes } from "./seo";
export { heroWebpSrcSet } from "./data/images";

export const prerenderRoutes = seoRoutes.map((route) => route.path);

export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
