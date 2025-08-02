const traits = [
  { label: 'Introversion (I)', value: 85 },
  { label: 'Sensing (S)', value: 78 },
  { label: 'Thinking (T)', value: 72 },
  { label: 'Judging (J)', value: 88 },
];

const PersonalityBreakdown = () => (
  <div className="breakdown">
    {traits.map((trait) => (
      <div key={trait.label} className="trait">
        <div className="trait-label">
          <strong>{trait.label}</strong> <span>{trait.value}%</span>
        </div>
        <div className="bar">
          <div className="bar-fill" style={{ width: `${trait.value}%` }}></div>
        </div>
      </div>
    ))}
  </div>
);

export default PersonalityBreakdown;
