import React, { useState } from "react";

const Todolist = () => {
  const [tasks, setTasks] = useState(["Make the bed","Wash my hands","Eat","Walk the dog",]);

  const [newTask, setNewTask] = useState("");

  const insert = (e) => {
    if (e.key === "Enter" && newTask) {
      setTasks([...tasks, newTask]);
      setNewTask("");
    }
  };

  const deleteTask = (indexToDelete) => {
  const filteredTasks = tasks.filter((_, index) => index !== indexToDelete);
    setTasks(filteredTasks);
  };

  return (
    <div className="container">
      <h1 className="title">todos</h1>

      <input type="text" className="task-input" placeholder="What needs to be done?" value={newTask} onChange={(e) => setNewTask(e.target.value)} onKeyDown={insert}/>

      {tasks.length === 0 ? (
        <p className="empty">No hay tareas, añadir tareas</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task, index) => (<li key={index} className="task-item">{task}<button onClick={() => deleteTask(index)} className="delete-btn" >✕</button></li>))}
        </ul>
      )}
      {tasks.length > 0 && (
    <div className="footer">
      <span>{tasks.length} item{tasks.length !== 1 && "s"} left</span>
    </div>
)}
    </div>
  );
};

export default Todolist;