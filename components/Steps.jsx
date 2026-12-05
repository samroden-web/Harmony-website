export default function Steps({ steps }) {
  return (
    <ol className="steps">
      {steps.map((s) => (
        <li key={s.title} className="step">
          <h3 className="step-title">{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
