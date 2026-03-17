import { useEffect, useState } from "react";

function Navbar() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skills", "projects", "contact"];

      sections.forEach((section) => {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop - 100;
          const height = el.offsetHeight;

          if (window.scrollY >= top && window.scrollY < top + height) {
            setActive(section);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="navbar">
      <div className="container nav-container">
        
        {/* LOGO */}
        <h2 className="logo">Portfolio</h2>

        {/* LINKS */}
        <ul className="nav-links">
          <li><a href="#home" className={active==="home"?"active":""}>Home</a></li>
          <li><a href="#about" className={active==="about"?"active":""}>About</a></li>
          <li><a href="#skills" className={active==="skills"?"active":""}>Skills</a></li>
          <li><a href="#projects" className={active==="projects"?"active":""}>Projects</a></li>
          <li><a href="#contact" className={active==="contact"?"active":""}>Contact</a></li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;