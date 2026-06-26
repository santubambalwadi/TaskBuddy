import React from "react";

export default function TaskList({
  tasks,
  updateTask,
  deleteTask,
}) {

  const toggleComplete = (index) => {

    const updatedTask = {
      ...tasks[index],
      completed: !tasks[index].completed,
    };

    updateTask(updatedTask, index);
  };

  return (
    <ul className="task-list">

      {tasks.map((task, index) => (

        <li key={index}>

          <div>

            <span className={task.completed ? "completed" : ""}>
              {task.text}
            </span>

            <div className="badges">

              <span
                className={`priority ${task.priority.toLowerCase()}`}
              >
                {task.priority}
              </span>

              <span className="category">
                {task.category}
              </span>

            </div>

          </div>

          <div>

            <button
              className="complete-btn"
              onClick={() => toggleComplete(index)}
            >
              {task.completed ? "Undo" : "Complete"}
            </button>

            <button
              className="delete-btn"
              onClick={() => deleteTask(index)}
            >
              🗑
            </button>

          </div>

        </li>

      ))}

    </ul>
  );
}