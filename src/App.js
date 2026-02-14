import { useState, useEffect } from "react";
import './App.css';

function App() {
  const [remainingTime, setRemainingTime] = useState({ hours: 0, minutes: 0, seconds: 0 });

  const targetTimestamp = new Date(2026, 1, 14, 17, 30, 0).getTime();

  useEffect(() => {
    const calculateRemainingTime = () => {
      const now = new Date().getTime();
      const diffMs = targetTimestamp - now;

      if (diffMs <= 0) {
        setRemainingTime({ hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const hours = Math.floor(diffMs / (1000 * 60 * 60));
      const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);
      setRemainingTime({ hours, minutes, seconds });
    };

    calculateRemainingTime();

    const timer = setInterval(calculateRemainingTime, 1000);

    return () => clearInterval(timer);
  }, [targetTimestamp]);

  const formatTime = (time) => String(time).padStart(2, '0');

  return (
    <div className="App">
      <h1>距离下班还有</h1>
      <div className="countdown-container">
        <div className="time-block">
          <div className="time-value">{formatTime(remainingTime.hours)}</div>
          <div className="time-label">时</div>
        </div>
        <div className="time-separator">:</div>
        <div className="time-block">
          <div className="time-value">{formatTime(remainingTime.minutes)}</div>
          <div className="time-label">分</div>
        </div>
        <div className="time-separator">:</div>
        <div className="time-block">
          <div className="time-value">{formatTime(remainingTime.seconds)}</div>
          <div className="time-label">秒</div>
        </div>
              </div>
    </div>
  );
}

export default App;