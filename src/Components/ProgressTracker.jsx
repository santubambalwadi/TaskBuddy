import React from "react";

export default function ProgressTracker({ tasks }) {

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  const progress =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  return (

    <div className="progress-section">

      <div className="stats">

        <div className="stat-card">
          <h2>{totalTasks}</h2>
          <p>Total</p>
        </div>

        <div className="stat-card completed-card">
          <h2>{completedTasks}</h2>
          <p>Completed</p>
        </div>

        <div className="stat-card pending-card">
          <h2>{pendingTasks}</h2>
          <p>Pending</p>
        </div>

      </div>

      <div className="progress-box">

        <div className="progress-info">
          <span>Overall Progress</span>
          <span>{progress}%</span>
        </div>

        <div className="progress-bar">

          <div
            className="progress"
            style={{
              width: `${progress}%`,
            }}
          ></div>

        </div>

      </div>

    </div>
  );
}