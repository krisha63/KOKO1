import React from 'react';
import { useNavigate } from 'react-router-dom';
import StartTest from './StartTest';

function ST() {
  const navigate = useNavigate();

  const handleSelect = (type) => {
    // Navigate to the correct test route
    navigate(`/starttest/${type}`);
  };

  return <PersonalityChoice onSelect={handleSelect} />;
}

export default ST;
