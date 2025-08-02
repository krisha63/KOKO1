const tabs = ['Overview', 'Strengths', 'Careers', 'Relationships', 'Growth'];

const TabNavigation = ({ activeTab, setActiveTab }) => (
  <div className="tabs">
    {tabs.map((tab) => (
      <button
        key={tab}
        className={`tab ${tab === activeTab ? 'active' : ''}`}
        onClick={() => setActiveTab(tab)}
      >
        {tab}
      </button>
    ))}
  </div>
);

export default TabNavigation;
