import styles from "./projects.module.css";
import ProjectList from "@/components/ProjectList";

export default function ProjectsPage() {
  return (
    <main>
      <section className={`section ${styles.projectsSection}`} id="projects">
        <ProjectList Heading="h1" />
      </section>
    </main>
  );
}
