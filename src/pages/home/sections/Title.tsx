import { FaAngleDown, FaGithub, FaLinkedin } from "react-icons/fa6";
import { GITHUB_URL, LINKEDIN_URL } from "../../../constants";
import { useEffect, useState } from "react";

const ARROW_DELAY_MS = 4000;

export default function Title() {
  const [displayArrow, setDisplayArrow] = useState(false);

  useEffect(() => {
    if (window.scrollY > 0) return;

    const timer = setTimeout(() => setDisplayArrow(true), ARROW_DELAY_MS);
  
    const handleScroll = () => {
      clearTimeout(timer);
      setDisplayArrow(false);
      window.removeEventListener("scroll", handleScroll);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <h1>Michael Walker</h1>
      <p className="mb-2 text-2xl text-(--section-accent) md:text-3xl">Software Engineer</p>
      <div className="flex gap-4">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              aria-label={"GitHub"}
              className="text-muted transition-colors hover:text-(--section-accent)"
            >
              <FaGithub className="size-8" />
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              aria-label={"LinkedIn"}
              className="text-muted transition-colors hover:text-(--section-accent)"
            >
              <FaLinkedin className="size-8" />
            </a>
      </div>
      <FaAngleDown
        aria-hidden="true"
        className={`absolute bottom-4 left-1/2 size-8 -translate-x-1/2 text-muted
          transition-opacity duration-300 animate-bounce ${
          displayArrow ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}
