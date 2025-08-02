import React, { useState } from "react";
import BigFiveLanding from "./BigFiveLanding";
import BigFiveQuiz from "./BigFiveQuiz";

function Five() {
  const [started, setStarted] = useState(false);
  const [selectedTrait, setSelectedTrait] = useState(null);

  const handleStart = (trait) => {
    setSelectedTrait(trait);
    setStarted(true);
  };

  const handleFinish = (answers) => {
    console.log("Quiz finished! Answers:", answers);
    // You can navigate to a results page or show summary here
  };

  return (
    <div>
      {!started ? (
        <BigFiveLanding onStart={handleStart} />
      ) : (
        <BigFiveQuiz trait={selectedTrait} onFinish={handleFinish} />
      )}
    </div>
  );
}

export default Five;
