import "./styles/About.css";
import { config } from "../config";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-photo-wrap">
        <img
          className="about-photo"
          src="/images/vince-about.jpg"
          alt="Portrait of Vince Darryl Mariano"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="about-me">
        <h3 className="title">{config.about.title}</h3>
        <p className="para">
          {config.about.description}
        </p>
      </div>
    </div>
  );
};

export default About;
