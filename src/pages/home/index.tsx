import Section from "./components/Section";
import Blog from "./sections/Blog";
import Contact from "./sections/Contact";
import Projects from "./sections/Projects";
import Title from "./sections/Title";

export default function Home() {
  return (
    <div>
      <Section id="title" accent="mauve" className="relative flex flex-col justify-center">
        <Title />
      </Section>
      <Section id="projects" accent="blue" surface>
        <Projects />
      </Section>
      <Section id="blog" accent="teal">
        <Blog />
      </Section>
      <Section id="contact" accent="maroon" surface className="flex flex-col justify-center">
        <Contact />
      </Section>
    </div>
  );
}
