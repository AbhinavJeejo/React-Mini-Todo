import { useState } from "react";

const ListTask = ({ task, index, removeTask }) => {
  const [done, setDone] = useState(false);

  return (
    <div className="list-tasks">
      <span>
        {done ? <strike>{task.title}</strike> : task.title}
      </span>

      <input
      id="checkbox"
        type="checkbox"
        checked={done}
        onChange={(e) => setDone(e.target.checked)}
      />

      <button
        onClick={() => removeTask(index)}
        className="delete-btn"
      >
        DELETE
      </button>
    </div>
  );
};

export default ListTask;
