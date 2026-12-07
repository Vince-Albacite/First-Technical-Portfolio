import { useState } from "react";

type ProjectCardProps = {
  title: string;
  description: string;
  tech: string;
};

function ProjectCard({ title, description, tech }: ProjectCardProps) {
  const [likes, setLikes] = useState(0);

  let likeDisplay = "";
  if (likes > 0) {
    likeDisplay = `${likes}`;
  }

  return (
    <div className="card">
      <h3>{title}</h3>
      <hr />
      <div className="spacer"></div>
      <p>{description}</p>
      <div className="spacer"></div>
      <hr />
      <div className="spacer"></div>
      <small className="card-tech">created with: {tech}</small>
      <div className="spacer"></div>
      <p>
        <button className="btn btn-primary" onClick={() => setLikes(likes + 1)}>
          &#128077; {likeDisplay}
        </button>
      </p>
    </div>
  );
}

export default ProjectCard;
