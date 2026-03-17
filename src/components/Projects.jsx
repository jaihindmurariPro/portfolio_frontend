import { projects } from "../data/projects";
import { motion } from "framer-motion";

function Projects() {
  return (
    <section className="section dark">
      <h2 className="section-title">Projects</h2>

      <div className="container grid">
        {projects.map((project, i) => (
          <motion.div 
            key={i}
            className="project-card"
            whileHover={{ scale: 1.05 }}
          >
            <h4>{project.title}</h4>
            <p>{project.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;