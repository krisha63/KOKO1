// import React, { useState } from "react";
// import "./css/ExploreTypes.css";

// const mbtiTypes = [
//   {
//     type: "INTJ",
//     desc: "Strategic, independent thinkers who love planning and efficiency.",
//     img: "https://media.giphy.com/media/26AHONQ79FdWZhAI0/giphy.gif",
//     traits: ["Strategic", "Independent", "Efficient", "Logical", "Visionary"]
//   },
//   {
//     type: "ENFP",
//     desc: "Enthusiastic, creative, and spontaneous individuals who seek connection.",
//     img: "https://media.giphy.com/media/26BRQTezZrKak4BeE/giphy.gif",
//     traits: ["Enthusiastic", "Optimistic", "Energetic", "Curious", "Empathetic"]
//   },
//   {
//     type: "INFJ",
//     desc: "Insightful, compassionate, and idealistic — often quiet visionaries.",
//     img: "https://media.giphy.com/media/3o6Zt481isNVuQI1l6/giphy.gif",
//     traits: ["Idealistic", "Compassionate", "Intuitive", "Reserved", "Purpose-driven"]
//   },
//   {
//     type: "ESTP",
//     desc: "Energetic doers who live in the moment and love exciting experiences.",
//     img: "https://media.giphy.com/media/xT1XGzRjME9U0VqUuA/giphy.gif",
//     traits: ["Bold", "Spontaneous", "Adventurous", "Observant", "Persuasive"]
//   },
//   // 👉 Add more MBTI types here with traits
// ];

// function ExploreTypes() {
//   const [selected, setSelected] = useState(null);

//   return (
//     <div className="explore-container">
//       <h2>🔍 Discover Your MBTI Personality Type</h2>
//       <p className="intro-text">
//         Click on a personality type below to learn its core traits, behavior patterns, and unique strengths.
//       </p>

//       <div className="mbti-bar">
//         {mbtiTypes.map((m) => (
//           <div key={m.type} className="mbti-card" onClick={() => setSelected(m)}>
//             {m.type}
//           </div>
//         ))}
//       </div>

//       <div className="mbti-details">
//         {selected ? (
//           <>
//             <h3>{selected.type}</h3>
//             <p>{selected.desc}</p>

//             <div className="traits-container">
//               {selected.traits.map((trait, index) => (
//                 <span key={index} className="trait-tag">
//                   {trait}
//                 </span>
//               ))}
//             </div>

//             <img src={selected.img} alt={selected.type} />
//           </>
//         ) : (
//           <p className="placeholder-text">✨ Click a type above to view more info!</p>
//         )}
//       </div>
//     </div>
//   );
// }

// export default ExploreTypes;
