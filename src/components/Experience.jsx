import "@/App.css";
import { experience } from "@/data/profile";
import Reveal from "./Reveal";
import Heading from "./Heading";

const Experience = () => {
  return (
    <section
      id="experience"
      className="wrap section experience-layout"
      data-testid="experience-section"
    >
      <Reveal>
        <Heading
          eyebrow="04 / Experience"
          title="Experience"
          // copy="Keep this section factual — update the data file with verified roles and contributions."
        />
      </Reveal>
      <div className="timeline">
        {experience.map((item, i) => (
          <Reveal delay={i * 0.1} key={i}>
            <article className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-meta">
                <span>{item.period}</span>
                <small>{item.company}</small>
              </div>
              <div>
                <h3>{item.role}</h3>
                <p>{item.description}</p>
                <div className="tags">
                  {item.tags.map((t, i) => (
                    <span key={i + 1}>{t}</span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Experience;