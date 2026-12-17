import Section from "./ui/Section";
import Card from "./ui/Card";
import Badge from "./ui/Badge";
import { research } from "../data/content";
import styles from "./Research.module.css";

function Research() {
  return (
    <Section
      id="research"
      eyebrow="Personal R&D"
      title="What I'm exploring on my own time"
      subtitle="Hands-on experiments in LLM fine-tuning, agentic AI and voice agents. Some are still in progress, and I report the results as they are, including what didn't work."
    >
      <div className={styles.grid}>
        {research.map((item) => (
          <Card
            key={item.title}
            hoverable
            className={[styles.card, item.featured ? styles.featured : ""]
              .filter(Boolean)
              .join(" ")}
          >
            <div className={styles.body}>
              <Badge variant="accent" className={styles.status}>
                {item.status}
              </Badge>
              <h3 className={styles.name}>{item.title}</h3>
              <p className={styles.desc}>{item.description}</p>
              <div className={styles.tags}>
                {item.tags.map((tag) => (
                  <Badge key={tag} variant="neutral">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
            {item.metric && (
              <div className={styles.metric}>
                <div className={styles.metricValue}>
                  {item.metric.from}
                  <span className={styles.arrow} aria-hidden="true">
                    →
                  </span>
                  {item.metric.to}
                </div>
                <div className={styles.metricLabel}>{item.metric.label}</div>
              </div>
            )}
          </Card>
        ))}
      </div>
    </Section>
  );
}

export default Research;
