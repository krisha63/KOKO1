import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


import Home from './Home/Home';
import About from './components/About';
import GrowthTracker from './components/GrowthTracker';
import StartTest from './components/StartTest';
import StartTestMBTI from './components/StartTestMBTI';
import StartTestBigFive from './components/StartTestBigFive';
import Navbar from './components/Navbar';
import MBTIQuiz from './components/MBTIQuiz';
import Five from './components/Five';
import Feedback from './components/Feedback';
import Login from './components/Login';
// import PersonalityHeader from './components/PersonalityHeader';





function QuizFlow() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);

  const handleNext = (response) => {
    setAnswers([...answers, response]);
    if (current < questionsSet.length - 1) {
      setCurrent(current + 1);
    } else {
      setFinished(true);
    }
  };

 
}

function App() {
  return (
    <Router>
      <div className="app">

      <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/gt" element={<GrowthTracker />} />
          <Route path="/starttest" element={<StartTest />} />
            <Route path="/starttest/mb" element={<StartTestMBTI />} />
  <Route path="/starttest/bigfive" element={<Five />} />
<Route path="/feedback" element={<Feedback />} />

  <Route path="/navbar" element={<Navbar />} />
  <Route path="/starttest/mbti" element={<MBTIQuiz />} />
  <Route path="/login" element={<Login />} />


        </Routes>
      </div>
    </Router>
  );
}

export default App;



