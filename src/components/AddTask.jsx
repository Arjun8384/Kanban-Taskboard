import { useState } from "react";
import PropTypes from "prop-types";


function AddTask({ addTask }) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("Low");

  const handleSubmit = () => {
    if (!text.trim()) return;
    addTask(text, priority);
    setText("");
  };

  AddTask.propTypes = {
  addTask: PropTypes.func.isRequired
};

  return (
    <div className="add-task">
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Enter task..."
      />

      <select onChange={e => setPriority(e.target.value)}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default AddTask;