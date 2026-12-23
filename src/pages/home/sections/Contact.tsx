import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa6";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "../../../constants";

export default function Contact() {
  return (
    <div className="flex flex-col items-center text-center">
      <h2>Contact</h2>
      <div className="mt-4 flex flex-col gap-4 md:flex-row">
        <a
          href={`mailto:${EMAIL}`}
          className="flex items-center justify-center gap-2 border-2 border-(--section-accent) px-4 py-2
          text-(--section-accent) transition-colors hover:bg-(--section-accent) hover:text-background"
        >
          <FaEnvelope /> Email
        </a>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 border-2 border-(--section-accent) px-4 py-2
          text-(--section-accent) transition-colors hover:bg-(--section-accent) hover:text-background"
        >
          <FaGithub /> GitHub
        </a>
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 border-2 border-(--section-accent) px-4 py-2
          text-(--section-accent) transition-colors hover:bg-(--section-accent) hover:text-background"
        >
          <FaLinkedin /> LinkedIn
        </a>
      </div>
    </div>
  );
}
