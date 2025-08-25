import React, { useState, useEffect, useRef } from "react";

const WritingStats: React.FC = () => {
  const [text, setText] = useState("");
  const [time, setTime] = useState(0);
  const [isFocused, setIsFocused] = useState(false);

  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (isFocused) {
      intervalRef.current = window.setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isFocused]);


  const minutes = time / 60; 

  const mins = Math.floor(time / 60);
  const secs = time % 60;

const speed = minutes > 0 ? (text.length / minutes).toFixed(2) : "0";

  return (
    <div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
      <p>Pole `textarea` jest aktywne od {mins} min. {secs} sec., w tym czasie napisałeś {text.length} znaków, co daje {speed} znaków na minutę.</p>
    </div>
  );
};

export default WritingStats;
