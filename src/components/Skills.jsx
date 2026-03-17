import { skills } from "../data/skills";
import { motion } from "framer-motion";

function Skills() {
  return (
    <section className="section">
      <h2 className="section-title">Skills</h2>

      <div className="container">
        {skills.map((skill, i) => (
          <motion.div 
            key={i}
            className="skill-card"
            whileHover={{ scale: 1.05 }}
          >
            <p>{skill.name}</p>
            <div className="progress">
              <div 
                className="progress-bar"
                style={{ width: skill.level + "%" }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;