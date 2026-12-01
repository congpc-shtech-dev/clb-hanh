import { JOIN_STEPS } from "../data/siteContent";

export function HowToJoinSection() {
  return (
    <section className="block" id="cach-tham-gia">
      <h2>Cách tham gia</h2>
      <ol className="steps">
        {JOIN_STEPS.map((step) => (
          <li key={step.title}>
            <b>{step.title}</b>
            <span>{step.description}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
