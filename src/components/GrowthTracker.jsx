import React, { useState } from "react";
import "./css/GrowthTracker.css";

const stats = [
  { title: "Overall Growth", value: "74%", subtitle: "+12% from last month", icon: "📈" },
  { title: "Active Goals", value: "8", subtitle: "3 completed this week", icon: "🎯" },
  { title: "Streak Days", value: "23", subtitle: "Personal best!", icon: "📅" },
  { title: "Achievements", value: "47", subtitle: "4 new this month", icon: "🏅" },
];

const growthAreas = [
  { name: "Emotional Intelligence", percent: 78, color: "#ef4444", icon: "❤️" },
  { name: "Social Skills", percent: 65, color: "#3b82f6", icon: "👥" },
  { name: "Cognitive Abilities", percent: 82, color: "#a78bfa", icon: "🧠" },
  { name: "Leadership", percent: 71, color: "#f97316", icon: "⚡" },
];

const achievements = [
  { title: "Mindfulness Streak", description: "7 days of meditation", daysAgo: "2 days ago", category: "emotional" },
  { title: "Public Speaking", description: "Completed presentation workshop", daysAgo: "1 week ago", category: "social" },
  { title: "Problem Solving", description: "Solved 50 coding challenges", daysAgo: "3 days ago", category: "cognitive" },
];

const progressData = [
  { month: "Jan", emotional: 65, social: 58, cognitive: 72, leadership: 61, avg: 64 },
  { month: "Feb", emotional: 68, social: 62, cognitive: 75, leadership: 64, avg: 67 },
  { month: "Mar", emotional: 71, social: 65, cognitive: 78, leadership: 67, avg: 70 },
  { month: "Apr", emotional: 74, social: 63, cognitive: 80, leadership: 69, avg: 72 },
  { month: "May", emotional: 77, social: 66, cognitive: 83, leadership: 71, avg: 74 },
];

const colors = {
  emotional: "#ef4444",
  social: "#3b82f6",
  cognitive: "#a855f7",
  leadership: "#f97316",
};

const tabs = ["Overview", "Progress", "Goals", "Insights"];

const GrowthTracker = () => {
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <div className="growth-tracker-container">
      <header>
        <h1>Growth Tracker</h1>
        <p>Track your personality development journey</p>
        <div className="header-buttons">
          <button className="btn settings-btn">Settings ⚙️</button>
          <button className="btn add-goal-btn">+ Add Goal</button>
        </div>
      </header>

      {/* Tabs */}
      <nav className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </nav>

      {/* Overview Tab */}
      {activeTab === "Overview" && (
        <>
          <section className="stats-grid">
            {stats.map(({ title, value, subtitle, icon }) => (
              <div
                key={title}
                className="stat-card"
                onClick={() => alert(`You clicked on ${title}`)}
              >
                <div className="stat-header">
                  <h3>{title}</h3>
                  <span className="icon">{icon}</span>
                </div>
                <div className="stat-value">{value}</div>
                <div className="stat-subtitle">{subtitle}</div>
              </div>
            ))}
          </section>

          <section className="growth-achievements">
            <div className="growth-areas">
              <h3>Growth Areas</h3>
              <p className="subtitle">Your current progress across different personality dimensions</p>
              {growthAreas.map(({ name, percent, color, icon }) => (
                <div key={name} className="growth-bar-container">
                  <div className="growth-bar-header">
                    <div className="icon" style={{ backgroundColor: color }}>
                      {icon}
                    </div>
                    <span className="growth-name">{name}</span>
                    <span className="growth-percent">{percent}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress" style={{ width: `${percent}%`, backgroundColor: color }}></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="recent-achievements">
              <h3>Recent Achievements</h3>
              <p className="subtitle">Your latest milestones and accomplishments</p>
              {achievements.map(({ title, description, daysAgo, category }) => (
                <div
                  key={title}
                  className="achievement-card"
                  onClick={() => alert(`Achievement: ${title}`)}
                >
                  <div className="achievement-icon">🏅</div>
                  <div className="achievement-content">
                    <strong>{title}</strong>
                    <p>{description}</p>
                    <small>{daysAgo}</small>
                  </div>
                  <span className={`category-tag ${category}`}>{category}</span>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* Progress Tab */}
      {activeTab === "Progress" && (
        <div className="progress-analytics">
          <div className="progress-header">
            <h2>Progress Analytics</h2>
            <div className="progress-actions">
              <button className="btn">Last 6 months</button>
              <button className="btn">Export Data</button>
            </div>
          </div>
          <p className="subtitle">Detailed view of your growth over time</p>

          {/* Legend */}
          <div className="legend">
            <span><span className="dot" style={{ background: colors.emotional }}></span> Emotional Intelligence</span>
            <span><span className="dot" style={{ background: colors.social }}></span> Social Skills</span>
            <span><span className="dot" style={{ background: colors.cognitive }}></span> Cognitive Abilities</span>
            <span><span className="dot" style={{ background: colors.leadership }}></span> Leadership</span>
          </div>




          {/* Growth Trends */}
          <div className="growth-trends">
            {progressData.map((item) => (
              <div key={item.month} className="trend-card">
                <div className="trend-header">
                  <span className="month">{item.month}</span>
                  <span className="avg">Avg: {item.avg}%</span>
                </div>
                {["emotional", "social", "cognitive", "leadership"].map((key) => (
                  <div key={key} className="trend-bar">
                    <div className="bar-bg">
                      <div className="bar-fill" style={{ width: `${item[key]}%`, background: colors[key] }}></div>
                    </div>
                    <span className="bar-value">{item[key]}%</span>
                  </div>

                  
                ))}
              </div>
              
              
            ))}
<div className="growth-highlights">
  {[
    {
      title: "Best Performer",
      metric: "Cognitive Abilities",
      growth: "+10% growth this month",
      description: "Consistent improvement in problem-solving and critical thinking",
      color: "#a020f0", // purple
      border: "#00c853", // green line
      icon: "📈"
    },
    {
      title: "Most Improved",
      metric: "Emotional Intelligence",
      growth: "+13% growth over 6 months",
      description: "Significant progress in self-awareness and empathy",
      color: "#ff1744", // red
      border: "#ff6d00", // orange line
      icon: "📈"
    },
    {
      title: "Focus Area",
      metric: "Social Skills",
      growth: "Steady progress needed",
      description: "Consider joining group activities or networking events",
      color: "#1e88e5", // blue
      border: "#2979ff", // blue line
      icon: "📈"
    }
  ].map((card, idx) => (
    <div
      key={idx}
      className="highlight-card"
      style={{ borderTop: `4px solid ${card.border}` }}
    >
      <h4 className="highlight-title">
        <span className="highlight-icon">{card.icon}</span> {card.title}
      </h4>
      <h2 className="highlight-metric" style={{ color: card.color }}>
        {card.metric}
      </h2>
      <p className="highlight-growth">{card.growth}</p>
      <p className="highlight-description">{card.description}</p>
    </div>
  ))}
</div>


          </div>
        </div>
      )}

      {activeTab === "Goals" && <div className="tab-content">🎯 Manage your goals here</div>}
      {activeTab === "Insights" && <div className="tab-content">💡 Personalized insights coming soon</div>}
    </div>
  );
};

export default GrowthTracker;
