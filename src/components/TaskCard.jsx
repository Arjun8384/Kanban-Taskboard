import { useDraggable } from "@dnd-kit/core";
import { useState } from "react";
import PropTypes from "prop-types";

export default function TaskCard({ task, deleteTask, updateTask }) {
  const { attributes, listeners, setNodeRef, transform } =
    useDraggable({
      id: task.id
    });

  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(task.text);

  const style = {
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined
  };

  const handleSave = () => {
    if (value.trim() === "") return;
    updateTask(task.id, value);
    setIsEditing(false);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`card ${task.priority.toLowerCase()}`}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>

        {/* DRAG HANDLE ONLY */}
        <span
          {...listeners}
          {...attributes}
          style={{ cursor: "grab", padding: "4px" }}
        >
          ⠿
        </span>

        {/* EDIT MODE */}
        {isEditing ? (
          <input
            value={value}
            autoFocus
            onChange={(e) => setValue(e.target.value)}
            onBlur={handleSave}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave();
            }}
            onClick={(e) => e.stopPropagation()}
            style={{ flex: 1 }}
          />
        ) : (
          <button
            type="button"
            className="task-text-btn"
            onClick={(e) => e.stopPropagation()}
            onDoubleClick={(e) => {
              e.stopPropagation();
              setIsEditing(true);
            }}
            style={{ flex: 1 }}
          >
            {task.text}
          </button>
        )}

        {/* DELETE */}
        <button
          className="delete-btn"
          onClick={(e) => {
            e.stopPropagation();
            deleteTask(task.id);
          }}
        >
          ✕
        </button>

      </div>
    </div>
  );
}

TaskCard.propTypes = {
  task: PropTypes.shape({
    id: PropTypes.number.isRequired,
    text: PropTypes.string.isRequired,
    priority: PropTypes.string.isRequired
  }).isRequired,
  deleteTask: PropTypes.func.isRequired,
  updateTask: PropTypes.func.isRequired
};