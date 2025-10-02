import React from "react";

function ProgressBar({ level, color }) {
  return (
    <div className="progress bg-dark mb-3" style={{ height: "8px" }}>
      <div
        className={`progress-bar bg-gradient-to-r ${color}`}
        role="progressbar"
        style={{ width: `${level}%` }}
        aria-valuenow={level}
        aria-valuemin="0"
        aria-valuemax="100"
      />
    </div>
  );
}

export default ProgressBar;
