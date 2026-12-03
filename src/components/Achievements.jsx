import "@/App.css";
import { achievements } from "@/data/profile";
import Heading from "./Heading";
import Reveal from "./Reveal";

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="wrap section"
      data-testid="achievements-section"
    >
      <Reveal>
        <Heading
          eyebrow="05 / Achievements"
          title="Recognition and milestones."
          copy="Academic, competitive and professional achievements."
        />
      </Reveal>
      <div className="achievement-grid">
        {achievements.map((a, i) => (
          <Reveal delay={i * 0.08} key={a.title}>
            <article className="achievement-card">
              <span className="achievement-icon">{a.icon}</span>
              <div>
                <h3>{a.title}</h3>
                <p>{a.detail}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
