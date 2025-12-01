import React, { useEffect, useState } from "react";

const CustomTimePicker = ({ defaultTime = "00:00:00", onTimeChange }) => {
  const [time, setTime] = useState(defaultTime);

  // atul add useEffect code
  useEffect(() => {
    setTime(defaultTime);
  }, [defaultTime]);

  const handleChange = (e) => {
    const newTime = e.target.value;
    setTime(newTime);
    if (onTimeChange) {
      onTimeChange(newTime);
    }
  };

  return (
    <input
      type="time"
      className="form-control"
      value={time}
      onChange={handleChange}
      step="1"
    />
  );
};

export default CustomTimePicker;
