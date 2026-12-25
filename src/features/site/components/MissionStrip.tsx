const goals = ['Protect forests', 'Recover coconut waste', 'Build a cleaner future'];

export function MissionStrip() {
  return (
    <ul aria-label="Our goals" className="mission-strip container">
      {goals.map((goal) => (
        <li key={goal}>{goal}</li>
      ))}
    </ul>
  );
}
