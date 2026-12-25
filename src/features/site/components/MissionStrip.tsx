const goals = ['Protect forests', 'Recover coconut waste', 'Build a cleaner future'];

export function MissionStrip() {
  return (
    <div className="mission-strip">
      <ul aria-label="Our goals" className="container">
        {goals.map((goal) => (
          <li key={goal}>{goal}</li>
        ))}
      </ul>
    </div>
  );
}
