import React, { useEffect, useState } from "react";

function SLACountdown({ slaEndTime }) {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    if (!slaEndTime) {
      setTimeLeft("Breached");
      return;
    }

    let end = new Date(slaEndTime);
    if (isNaN(end.getTime())) {
      setTimeLeft("Invalid Date");
      return;
    }

    const interval = setInterval(() => {
      const now = new Date();
      const diff = end - now;

      if (diff <= 0) {
        setTimeLeft("Expired");
        clearInterval(interval);
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
    }, 1000);

    return () => clearInterval(interval);
  }, [slaEndTime]);

  return <span>{timeLeft}</span>;
}

export default SLACountdown;
