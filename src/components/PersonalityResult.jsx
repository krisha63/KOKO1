
// import React, { useState } from 'react';
// import PersonalityHeader from './PersonalityHeader';
// import PersonalityBreakdown from './PersonalityBreakdown';
// import TabNavigation from './TabNavigation';
// import Overview from './Overview';
// import Strengths from './Strengths';
// import CareerPaths from './CareerPaths';
// import Growth from './Growth.jsx';


// const tabs = ["Overview", "Strengths", "Careers", "Relationships", "Growth"];

// function PersonalityResult() {
//   const [activeTab, setActiveTab] = useState("Overview");

//   const renderTabContent = () => {
//     switch (activeTab) {
//       case "Overview":
//         return <Overview />;
//       case "Strengths":
//         return <Strengths />;
//       case "Careers":
//         return <CareerPaths />
//       case "Growth":
//         return <Growth />;
//       default:
//         return <Overview />;
//     }
//   };

//   return (
//     <div className="personality-result-page">
//       <PersonalityHeader />
//       <PersonalityBreakdown />
//       <TabNavigation tabs={tabs} activeTab={activeTab} setActiveTab={setActiveTab} />
//       {renderTabContent()}
//     </div>
//   );
// }

// export default PersonalityResult;
