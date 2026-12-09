import ProjectCard from "../components/ProjectCard";

function Projects() {
  return (
    <main className="page page-projects">
      <h1>Projects</h1>
      <hr />

      <ProjectCard
        title="CTU:DANAO Club/Organization Registation System"
        description="Student can browse clubs and organizations they want to join and register for a membership application."
        tech="PHP, JavaScript, HTML and CSS"
      />

      <ProjectCard
        title={
          (
            <a href="https://elemental-clash-tau.vercel.app/">
              Elemental Clash Application
            </a>
          ) as unknown as string
        }
        description="Prototype Card Video Game of UNO where bots and players draw spontaneously, competing for the highest score."
        tech="JavaScript, HTML and CSS"
      />

      <ProjectCard
        title="To-Do List Application"
        description="Student can list and manage to track what they need to do with built-in clock as their reference."
        tech="Java"
      />
    </main>
  );
}
export default Projects;
