import React from "react";
import "./Loader.css";

const Loader = ({
  size = 60,
  color = "#3385ff",
  blur = true,
  isList = false,
}) => {
  const ballSize = size / 6;
  const ballStyle = {
    width: `${ballSize}px`,
    height: `${ballSize}px`,
    backgroundColor: color,
  };

  return (
    <div
      className="loader-overlay"
      style={{
        backgroundColor: blur ? "rgba(40, 40, 40, 0.1)" : "",
        position: isList ? "" : "absolute",
      }}>
      <div className="ball-spin" style={{ width: size, height: size }}>
        {[...Array(8)].map((_, i) => (
          <div key={i} style={ballStyle}></div>
        ))}
      </div>
    </div>
  );
};

export default Loader;
