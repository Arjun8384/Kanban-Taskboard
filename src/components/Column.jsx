import { useDroppable } from "@dnd-kit/core";
import TaskCard from "./TaskCard";
import PropTypes from "prop-types";

function Column({ id, title, tasks, search, deleteTask, updateTask }) {
  const { setNodeRef } = useDroppable({ id });

  const filtered = (tasks || []).filter(t =>
    t.text.toLowerCase().includes(search.toLowerCase())
  );

  Column.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  tasks: PropTypes.array.isRequired,
  search: PropTypes.string,
  deleteTask: PropTypes.func.isRequired,
  updateTask: PropTypes.func.isRequired
};

  return (
    <div ref={setNodeRef} className="column">
      <h3>{title}</h3>

      {filtered.map(task => (
        <TaskCard 
        key={task.id} 
        task={task} 
        deleteTask={deleteTask} 
        updateTask={updateTask}
        />
      ))}
    </div>
  );
}

export default Column;