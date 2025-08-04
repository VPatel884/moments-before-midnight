import React, { useEffect, useState } from "react";

export default function ClockTimer({ duration, onTimeUp }) {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onTimeUp]);

  return (
    <div className="clock-timer">
      <div className="clock-face">
        <div className="hand" style={{ transform: `rotate(${(360 * (1 - timeLeft / duration))}deg)` }} />
      </div>
      <p>Time Left: {timeLeft}s</p>
    </div>
  );
}
