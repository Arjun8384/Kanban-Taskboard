import { useDraggable } from "@dnd-kit/core";
import PropTypes from "prop-types";
    
TaskCard.propTypes = {
  task: PropTypes.shape({
    id: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    priority: PropTypes.string.isRequired
  }).isRequired
};

function TaskCard({ task }) {
  const { attributes, listeners, setNodeRef, transform } =
    useDraggable({
      id: task.id
    });

  const style = {
    transform: transform
      ? `translate(${transform.x}px, ${transform.y}px)`
      : undefined
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`card ${task.priority.toLowerCase()}`}
    >
      {task.text}
    </div>
  );
}

export default TaskCard;