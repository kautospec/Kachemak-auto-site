import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { applySeo } from "../seo";

export function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    applySeo(pathname);
  }, [pathname]);

  return null;
}
