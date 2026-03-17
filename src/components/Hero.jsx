import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function Hero() {
  const roles = ["Web Developer", "Full Stack Developer", "React Developer"];
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(roles[index].slice(0, i++));
      if (i > roles[index].length) {
        clearInterval(interval);
        setTimeout(() => setIndex((prev) => (prev + 1) % roles.length), 1500);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [index]);

  return (
    <section className="hero">
      <motion.div 
        className="container text-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <img 
          src="https://media.licdn.com/dms/image/v2/D5603AQEOwcYwUpJFoA/profile-displayphoto-scale_400_400/B56ZpjBlLKI4Ag-/0/1762597950740?e=1775088000&v=beta&t=sdcrBfPoqVhmfThuve3X0uMhbcCNN1QnrcEQENIVs5M"
          className="profile-img"
        />

        <h1 className="mt-3">Jaihind Murari</h1>

        <h3 className="typing">{text}</h3>

        <p>MCA Graduate | Building Scalable Web Apps</p>

        <a href="#projects" className="btn btn-glow mt-3">View Work</a>
      </motion.div>
    </section>
  );
}

export default Hero;