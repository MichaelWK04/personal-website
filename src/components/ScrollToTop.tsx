import { useEffect } from "react";
import { useLocation } from "react-router";

/**
 * Client-side navigation keeps the old scroll position, so jump to the top of
 * each new page, or to the element named in the URL hash (e.g. /#projects).
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
