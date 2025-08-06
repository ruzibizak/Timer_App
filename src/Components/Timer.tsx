import React, { useState, useEffect, useRef } from 'react';

const Timer = () => {
  const [time, setTime] = useState(0);
  const [inputTime, setInputTime] = useState('');
  const [isActive, setIsActive] = useState(false);
  const timeoutRef = useRef<number | null>(null); // store timeout ID

  useEffect(() => {
    if (isActive && time > 0) {
      timeoutRef.current = window.setTimeout(() => {
        setTime(prev => prev - 1);
      }, 1000);
    }

    if (time === 0) {
      setIsActive(false); // stop when countdown ends
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [isActive, time]);

  const startTimer = () => {
    const seconds = parseInt(inputTime);
    if (!isNaN(seconds) && seconds > 0) {
      setTime(seconds);
      setIsActive(true);
    }
  };

  const resetTimer = () => {
    setIsActive(false);
    setTime(0);
    setInputTime('');
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h2>Timer: {time}s</h2>
      <input
        type="number"
        value={inputTime}
        onChange={(e) => setInputTime(e.target.value)}
        placeholder="Enter seconds"
        disabled={isActive}
        style={{ padding: '8px', marginRight: '10px' }}
      />
      <div style={{ marginTop: '15px' }}>
        <button onClick={startTimer} disabled={isActive || !inputTime}>
          Start
        </button>
        <button onClick={resetTimer} style={{ marginLeft: '10px' }}>
          Reset
        </button>
      </div>
    </div>
  );
};

export default Timer;
