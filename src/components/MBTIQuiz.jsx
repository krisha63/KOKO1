import React, { useState } from "react";
import './MBTIQuiz.css';
const questions = [
  { q: "After a bad day, do you call a friend or stay alone?", options: ["Call a friend", "Stay alone"], type: "EI" },
  { q: "At parties, do you talk to many people or stick with a few?", options: ["Many people", "Stick with a few"], type: "EI" },
  { q: "Do you think better alone or with others?", options: ["Alone", "With others"], type: "EI" },
  { q: "Would you rather text or call someone?", options: ["Text", "Call"], type: "EI" },
  { q: "Do you like surprise parties or quiet celebrations?", options: ["Surprise parties", "Quiet celebrations"], type: "EI" },
  { q: "When excited, do you tell everyone or keep it private?", options: ["Tell everyone", "Keep it private"], type: "EI" },
  { q: "Do you prefer group work or working alone?", options: ["Group work", "Working alone"], type: "EI" },
  { q: "Are you comfortable speaking in front of crowds?", options: ["Yes", "No"], type: "EI" },
  { q: "Do you make friends easily or take time to open up?", options: ["Make friends easily", "Take time"], type: "EI" },
  { q: "Would you rather host a party or attend one?", options: ["Host", "Attend"], type: "EI" },
  { q: "Do you enjoy small talk or find it draining?", options: ["Enjoy", "Draining"], type: "EI" },
  { q: "When stressed, do you seek company or solitude?", options: ["Company", "Solitude"], type: "EI" },
  { q: "Do you prefer busy restaurants or quiet cafes?", options: ["Busy", "Quiet"], type: "EI" },
  { q: "Are you energized by social events or tired by them?", options: ["Energized", "Tired"], type: "EI" },
  { q: "Do you share personal stories easily?", options: ["Yes", "No"], type: "EI" },
  { q: "Would you rather work from home or in an office?", options: ["Office", "Home"], type: "EI" },
  { q: "Do you like being the center of attention?", options: ["Yes", "No"], type: "EI" },
  { q: "Are you more talkative or more of a listener?", options: ["Talkative", "Listener"], type: "EI" },
  { q: "Do you prefer phone calls or text messages?", options: ["Phone calls", "Text messages"], type: "EI" },
  { q: "Would you rather travel with friends or alone?", options: ["With friends", "Alone"], type: "EI" },
  { q: "Do you enjoy networking events?", options: ["Yes", "No"], type: "EI" },
  { q: "Are you comfortable with silence in conversations?", options: ["Yes", "No"], type: "EI" },
  { q: "Do you prefer large gatherings or intimate settings?", options: ["Large gatherings", "Intimate settings"], type: "EI" },

  { q: "Do you focus on details or the big picture?", options: ["Details", "Big picture"], type: "SN" },
  { q: "Would you rather read facts or theories?", options: ["Facts", "Theories"], type: "SN" },
  { q: "Do you prefer step-by-step instructions or figuring it out yourself?", options: ["Step-by-step", "Figure it out"], type: "SN" },
  { q: "Are you more practical or imaginative?", options: ["Practical", "Imaginative"], type: "SN" },
  { q: "Do you like routine or variety?", options: ["Routine", "Variety"], type: "SN" },
  { q: "Would you rather learn from experience or books?", options: ["Experience", "Books"], type: "SN" },
  { q: "Do you focus on what is or what could be?", options: ["What is", "What could be"], type: "SN" },
  { q: "Are you more realistic or idealistic?", options: ["Realistic", "Idealistic"], type: "SN" },
  { q: "Do you prefer concrete examples or abstract ideas?", options: ["Concrete", "Abstract"], type: "SN" },
  { q: "Would you rather solve existing problems or create new things?", options: ["Solve problems", "Create things"], type: "SN" },
  { q: "Do you trust your experience or your intuition more?", options: ["Experience", "Intuition"], type: "SN" },
  { q: "Are you more interested in facts or possibilities?", options: ["Facts", "Possibilities"], type: "SN" },
  { q: "Do you prefer proven methods or new approaches?", options: ["Proven", "New"], type: "SN" },
  { q: "Would you rather work with your hands or your mind?", options: ["Hands", "Mind"], type: "SN" },
  { q: "Do you like clear rules or flexible guidelines?", options: ["Clear rules", "Flexible"], type: "SN" },
  { q: "Are you more observant or imaginative?", options: ["Observant", "Imaginative"], type: "SN" },
  { q: "Do you prefer traditional or innovative solutions?", options: ["Traditional", "Innovative"], type: "SN" },
  { q: "Would you rather focus on present or future?", options: ["Present", "Future"], type: "SN" },
  { q: "Do you like detailed plans or general ideas?", options: ["Detailed", "General"], type: "SN" },
  { q: "Are you more practical or creative?", options: ["Practical", "Creative"], type: "SN" },
  { q: "Do you prefer familiar or new experiences?", options: ["Familiar", "New"], type: "SN" },
  { q: "Would you rather improve existing things or invent new ones?", options: ["Improve", "Invent"], type: "SN" },
  { q: "Do you trust what you see or what you feel?", options: ["See", "Feel"], type: "SN" },

  { q: "Do you make decisions with your head or heart?", options: ["Head", "Heart"], type: "TF" },
  { q: "Is it more important to be right or kind?", options: ["Right", "Kind"], type: "TF" },
  { q: "Do you prefer honest feedback or gentle encouragement?", options: ["Honest feedback", "Gentle encouragement"], type: "TF" },
  { q: "Would you rather be respected or liked?", options: ["Respected", "Liked"], type: "TF" },
  { q: "Do you focus on fairness or harmony?", options: ["Fairness", "Harmony"], type: "TF" },
  { q: "When someone's upset, do you give advice or comfort?", options: ["Advice", "Comfort"], type: "TF" },
  { q: "Do you value logic or emotions more?", options: ["Logic", "Emotions"], type: "TF" },
  { q: "Would you rather be firm or flexible with rules?", options: ["Firm", "Flexible"], type: "TF" },
  { q: "Do you criticize or praise more often?", options: ["Criticize", "Praise"], type: "TF" },
  { q: "Is it worse to be unfair or unkind?", options: ["Unfair", "Unkind"], type: "TF" },
  { q: "Do you make decisions quickly or consider feelings?", options: ["Quickly", "Consider feelings"], type: "TF" },
  { q: "Would you rather win an argument or keep peace?", options: ["Win", "Keep peace"], type: "TF" },
  { q: "Do you focus on what's efficient or what feels right?", options: ["Efficient", "Feels right"], type: "TF" },
  { q: "Are you more direct or diplomatic?", options: ["Direct", "Diplomatic"], type: "TF" },
  { q: "Do you value competence or compassion more?", options: ["Competence", "Compassion"], type: "TF" },
  { q: "Would you rather be honest or tactful?", options: ["Honest", "Tactful"], type: "TF" },
  { q: "Do you focus on problems or people's feelings?", options: ["Problems", "Feelings"], type: "TF" },
  { q: "Are you more objective or subjective?", options: ["Objective", "Subjective"], type: "TF" },
  { q: "Do you prefer clear rules or case-by-case decisions?", options: ["Clear rules", "Case-by-case"], type: "TF" },
  { q: "Would you rather be just or merciful?", options: ["Just", "Merciful"], type: "TF" },
  { q: "Do you value truth or harmony more?", options: ["Truth", "Harmony"], type: "TF" },
  { q: "Are you more analytical or empathetic?", options: ["Analytical", "Empathetic"], type: "TF" },
  { q: "Do you focus on what's logical or what's meaningful?", options: ["Logical", "Meaningful"], type: "TF" },

  { q: "Do you like to plan ahead or be spontaneous?", options: ["Plan ahead", "Spontaneous"], type: "JP" },
  { q: "Is your room organized or messy?", options: ["Organized", "Messy"], type: "JP" },
  { q: "Do you prefer schedules or flexibility?", options: ["Schedules", "Flexibility"], type: "JP" },
  { q: "Would you rather finish tasks early or at the last minute?", options: ["Early", "Last minute"], type: "JP" },
  { q: "Do you make to-do lists or go with the flow?", options: ["To-do lists", "Go with the flow"], type: "JP" },
  { q: "Are you usually on time or running late?", options: ["On time", "Late"], type: "JP" },
  { q: "Do you prefer routine or variety?", options: ["Routine", "Variety"], type: "JP" },
  { q: "Would you rather have plans or keep options open?", options: ["Have plans", "Keep options open"], type: "JP" },
  { q: "Do you like deadlines or open-ended projects?", options: ["Deadlines", "Open-ended"], type: "JP" },
  { q: "Is your workspace neat or cluttered?", options: ["Neat", "Cluttered"], type: "JP" },
  { q: "Do you prefer structure or freedom?", options: ["Structure", "Freedom"], type: "JP" },
  { q: "Would you rather commit to plans or stay flexible?", options: ["Commit", "Stay flexible"], type: "JP" },
  { q: "Do you like clear instructions or creative freedom?", options: ["Clear instructions", "Creative freedom"], type: "JP" },
  { q: "Are you more organized or adaptable?", options: ["Organized", "Adaptable"], type: "JP" },
  { q: "Do you prefer finishing one task before starting another?", options: ["One task", "Multitask"], type: "JP" },
  { q: "Would you rather have a set schedule or flexible hours?", options: ["Set schedule", "Flexible hours"], type: "JP" },
  { q: "Do you like making decisions quickly or keeping options open?", options: ["Quickly", "Keep options open"], type: "JP" },
  { q: "Are you more disciplined or spontaneous?", options: ["Disciplined", "Spontaneous"], type: "JP" },
  { q: "Do you prefer predictability or surprises?", options: ["Predictability", "Surprises"], type: "JP" },
  { q: "Would you rather plan vacations or travel spontaneously?", options: ["Plan", "Spontaneous"], type: "JP" },
  { q: "Do you like having everything decided or leaving room for change?", options: ["Decided", "Room for change"], type: "JP" },
  { q: "Are you more focused or easily distracted?", options: ["Focused", "Distracted"], type: "JP" },
  { q: "Do you prefer steady progress or bursts of activity?", options: ["Steady", "Bursts"], type: "JP" },
  { q: "Would you rather stick to plans or adapt as you go?", options: ["Stick to plans", "Adapt"], type: "JP" },
];

 function MBTIQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [showStart, setShowStart] = useState(true);

  const handleAnswer = (choice) => {
    const newAnswers = [...answers];
    newAnswers[step] = choice;
    setAnswers(newAnswers);
    if (step + 1 < questions.length) {
      setStep(step + 1);
    } else {
      calculateResult(newAnswers);
    }
  };

  const getCareerPaths = (type) => {
 const careers = {
  ISTJ: {
    description: "ISTJs thrive in structured environments where they can use their organizational skills and attention to detail.",
    personalGrowth: "ISTJs can grow by embracing flexibility, expressing emotions more openly, and adapting to unexpected changes.",
    paths: {
      "Stable & Structured": ["Accountant", "Project Manager", "Data Analyst"],
      "Leadership": ["Operations Manager", "Military Officer"],
      "Other": ["Auditor", "Supply Chain Analyst"]
    }
  },
  ISFJ: {
    description: "ISFJs are nurturing and dependable, excelling in roles that require empathy and reliability.",
    personalGrowth: "ISFJs can benefit from prioritizing self-care, setting boundaries, and embracing change more openly.",
    paths: {
      "Helping & Support": ["Nurse", "Teacher", "Social Worker"],
      "Organizational": ["Administrative Assistant", "Human Resources Coordinator"],
      "Other": ["Medical Technician", "Librarian"]
    }
  },
  INFJ: {
    description: "INFJs are insightful and value-driven, thriving in roles that allow them to help others and create meaningful change.",
    personalGrowth: "INFJs can grow by practicing assertiveness, managing stress, and balancing idealism with practical action.",
    paths: {
      "Creative & Purposeful": ["Therapist", "Writer", "Nonprofit Director"],
      "Advisory": ["Counselor", "Career Coach"],
      "Other": ["Mediator", "Research Analyst"]
    }
  },
  INTJ: {
    description: "INTJs are strategic thinkers who enjoy solving complex problems and implementing long-term solutions.",
    personalGrowth: "INTJs can grow by improving emotional intelligence, considering others’ perspectives, and practicing flexibility.",
    paths: {
      "Analytical & Strategic": ["Software Architect", "Data Scientist", "Consultant"],
      "Leadership": ["Product Manager", "Research Director"],
      "Other": ["Economist", "Policy Analyst"]
    }
  },
  ISTP: {
    description: "ISTPs are practical problem-solvers who thrive in hands-on environments and enjoy working independently.",
    personalGrowth: "ISTPs can grow by improving long-term planning skills, managing emotions constructively, and deepening communication with others.",
    paths: {
      "Technical & Hands-On": ["Engineer", "Mechanic", "Pilot"],
      "Investigative": ["Forensic Analyst", "Detective"],
      "Other": ["Emergency Medical Technician", "Software Developer"]
    }
  },
  ISFP: {
    description: "ISFPs are gentle, creative, and flexible, excelling in roles that allow artistic expression and personal freedom.",
    personalGrowth: "ISFPs can grow by setting long-term goals, asserting their needs, and handling constructive criticism effectively.",
    paths: {
      "Creative & Expressive": ["Graphic Designer", "Photographer", "Fashion Designer"],
      "Service-Oriented": ["Veterinary Technician", "Healthcare Assistant"],
      "Other": ["Landscape Designer", "Art Therapist"]
    }
  },
  INFP: {
    description: "INFPs are idealistic and empathetic, motivated by personal values and a desire to make a difference.",
    personalGrowth: "INFPs can grow by improving follow-through, setting realistic goals, and communicating their needs clearly.",
    paths: {
      "Creative & Purposeful": ["Writer", "Counselor", "Humanitarian Worker"],
      "Advisory": ["Career Coach", "Mental Health Professional"],
      "Other": ["Librarian", "Social Media Strategist"]
    }
  },
  INTP: {
    description: "INTPs are analytical and curious, thriving in roles that require deep thinking and creative problem-solving.",
    personalGrowth: "INTPs can grow by improving time management, expressing emotions more openly, and collaborating effectively with others.",
    paths: {
      "Analytical & Research": ["Research Scientist", "Software Developer", "Philosopher"],
      "Innovative": ["Inventor", "Systems Analyst"],
      "Other": ["Technical Writer", "Data Engineer"]
    }
  },
  ESTP: {
    description: "ESTPs are energetic and adaptable, excelling in fast-paced environments where they can think on their feet.",
    personalGrowth: "ESTPs can grow by practicing patience, considering long-term consequences, and improving emotional awareness.",
    paths: {
      "Dynamic & Action-Oriented": ["Entrepreneur", "Sales Executive", "Paramedic"],
      "Hands-On": ["Athletic Coach", "Event Planner"],
      "Other": ["Pilot", "Stock Trader"]
    }
  },
  ESFP: {
    description: "ESFPs are outgoing and fun-loving, thriving in roles that involve social interaction and creative expression.",
    personalGrowth: "ESFPs can grow by focusing on long-term planning, managing impulses, and developing deeper self-reflection.",
    paths: {
      "Creative & Social": ["Performer", "Event Planner", "Travel Guide"],
      "Helping Roles": ["Fitness Trainer", "Customer Service Specialist"],
      "Other": ["Interior Designer", "Hospitality Manager"]
    }
  },
  ENFP: {
    description: "ENFPs thrive in creative, people-focused environments that allow for innovation and flexibility.",
    personalGrowth: "ENFPs can grow by improving follow-through, managing time effectively, and staying grounded when pursuing new ideas.",
    paths: {
      "Creative & People-Oriented": ["Marketing Specialist", "Teacher", "Writer"],
      "Advisory": ["Career Counselor", "Life Coach"],
      "Other": ["Public Relations Specialist", "Entrepreneur"]
    }
  },
  ENTP: {
    description: "ENTPs are innovative and persuasive, excelling in dynamic roles that require creative problem-solving.",
    personalGrowth: "ENTPs can grow by improving focus, considering others’ needs, and following through on commitments.",
    paths: {
      "Innovative & Entrepreneurial": ["Entrepreneur", "Consultant", "Product Developer"],
      "Persuasive": ["Public Speaker", "Negotiator"],
      "Other": ["Advertising Executive", "Media Producer"]
    }
  },
  ESTJ: {
    description: "ESTJs are natural organizers who thrive in leadership roles requiring structure and efficiency.",
    personalGrowth: "ESTJs can grow by practicing empathy, embracing flexibility, and listening more to alternative viewpoints.",
    paths: {
      "Leadership & Management": ["Operations Manager", "Executive", "Project Manager"],
      "Organizational": ["Military Officer", "School Principal"],
      "Other": ["Financial Manager", "Government Administrator"]
    }
  },
  ESFJ: {
    description: "ESFJs are caring and dependable, excelling in roles where they can support others and foster harmony.",
    personalGrowth: "ESFJs can grow by prioritizing self-care, handling criticism constructively, and embracing change.",
    paths: {
      "Helping & Support": ["Teacher", "Healthcare Worker", "Community Organizer"],
      "Organizational": ["Event Planner", "Human Resources Specialist"],
      "Other": ["Customer Relations Manager", "Nonprofit Coordinator"]
    }
  },
  ENFJ: {
    description: "ENFJs are charismatic and empathetic leaders who inspire and guide others toward shared goals.",
    personalGrowth: "ENFJs can grow by setting boundaries, balancing self-care with helping others, and managing stress effectively.",
    paths: {
      "Advisory & Leadership": ["Life Coach", "Teacher", "HR Manager"],
      "Creative & Social": ["Public Speaker", "Community Organizer"],
      "Other": ["Marketing Manager", "Diplomat"]
    }
  },
  ENTJ: {
    description: "ENTJs are confident and strategic leaders, excelling in roles that require planning and execution.",
    personalGrowth: "ENTJs can grow by practicing patience, considering emotional factors in decision-making, and being open to feedback.",
    paths: {
      "Leadership & Strategy": ["CEO", "Business Consultant", "Project Director"],
      "Analytical": ["Financial Analyst", "Management Consultant"],
      "Other": ["Attorney", "Policy Maker"]
    }
  }
};



  return careers[type] || {
    description: "No specific career data available for this personality type.",
    paths: {}
  };
};

 const calculateResult = (answers) => {
    const counts = { EI: 0, SN: 0, TF: 0, JP: 0 };
    const totals = { EI: 0, SN: 0, TF: 0, JP: 0 };
    questions.forEach((q, i) => {
      totals[q.type]++;
      if (answers[i] === 0) counts[q.type]++;
    });
    const personality = [
      counts.EI > totals.EI / 2 ? "E" : "I",
      counts.SN > totals.SN / 2 ? "S" : "N",
      counts.TF > totals.TF / 2 ? "T" : "F",
      counts.JP > totals.JP / 2 ? "J" : "P",
    ].join("");
    setResult(personality);
  };

  if (showStart) {
    return (
      <div className="quiz-container start-view">
        <h1 className="quiz-title">Welcome to the MBTI Personality Questionnaire</h1>
        <p className="intro-text">Find out your personality type with our simple and fun quiz.</p>
        <button className="start-btn" onClick={() => setShowStart(false)}>Start Test</button>
      </div>
    );
  }

if (result) {
  const careerData = getCareerPaths(result);

  return (
          <div className="quiz-container result-page">
        <h1 className="result-title">Your MBTI Type: <span>{result}</span></h1>
        <p className="result-description">{careerData.description}</p>



     
      <div className="career-section">
          <h2>Suggested Career Paths</h2>
          <div className="career-columns">
            {Object.entries(careerData.paths).map(([category, roles]) => (
              <div key={category} className="career-column">
                <h3>{category}</h3>
                <ul>
                  {roles.map((role, idx) => <li key={idx}>{role}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>

      <button className="retake-btn" onClick={() => {
        setStep(0);
        setAnswers([]);
        setResult(null);
        setShowStart(true);
      }}>
        Retake Test
      </button>
    </div>
  );
}

  const current = questions[step];
  const progressPercent = ((step + 1) / questions.length) * 100;

  return (
    <div className="quiz-container">
      <div className="quiz-card">
        <h1 className="quiz-title">MBTI Personality Quiz</h1>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
        </div>
        <div className="progress-text">Question {step + 1} of {questions.length}</div>
        <p className="question">{current.q}</p>
        <div className="options">
          {current.options.map((opt, i) => (
            <button key={i} className="option-btn" onClick={() => handleAnswer(i)}>{opt}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MBTIQuiz;