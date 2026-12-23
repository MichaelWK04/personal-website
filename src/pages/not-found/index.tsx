import { Link } from "react-router";
import Section from "../home/components/Section";
import { FaAngleLeft } from "react-icons/fa6";

export default function NotFound() {
  return (
    <Section id="not-found" accent="red" className="flex flex-col justify-center">
      <title>Page not found | Michael Walker</title>
      <h1>404</h1>
      <p className="mt-4 text-xl">This page doesn't exist.</p>
      <Link
        to="/"
        className="mt-8 inline-block text-muted underline transition-colors hover:text-(--section-accent)"
      >
        &lt; Go Home
      </Link>
    </Section>
  );
}
