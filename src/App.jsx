import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Column from "./components/Column";
import AddTask from "./components/AddTask";
import Footer from "./components/Footer";
import SearchBar from "./components/SearchBar";

import {
  DndContext,
  closestCorners
} from "@dnd-kit/core";

const initialData = {
  todo: [],
  inProgress: [],
  done: []
};

function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || initialData
  );

  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const findContainer = (id) => {
    if (tasks[id]) return id;

    return Object.keys(tasks).find(key =>
      tasks[key].find(item => item.id === id)
    );
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) return;

    const activeContainer = findContainer(active.id);
    const overContainer = findContainer(over.id);

    if (!activeContainer || !overContainer) return;

    if (activeContainer !== overContainer) {
      const task = tasks[activeContainer].find(
        t => t.id === active.id
      );

      setTasks(prev => ({
        ...prev,
        [activeContainer]: prev[activeContainer].filter(
          t => t.id !== active.id
        ),
        [overContainer]: [...prev[overContainer], task]
      }));
    }
  };

  const addTask = (text, priority) => {
    const newTask = {
      id: Date.now(),
      text,
      priority
    };

    setTasks(prev => ({
      ...prev,
      todo: [...prev.todo, newTask]
    }));
  };

  const deleteTask = (id) => {
    setTasks(prev => {
      const newTasks = {};
      
      for (const key in prev) {
        newTasks[key] = prev[key].filter(t => t.id !== id);
      }
      return newTasks;
    });
  };

  const updateTask = (id, newText) => {
  setTasks(prev => {
    const updated = {};

    for (let key in prev) {
      updated[key] = prev[key].map(task =>
        task.id === id ? { ...task, text: newText } : task
      );
    }

    return updated;
  });
  };

  return (
    <>
      <Navbar />
      <SearchBar setSearch={setSearch} />
      <AddTask addTask={addTask} />

      <DndContext
        collisionDetection={closestCorners}
        onDragEnd={handleDragEnd}
      >
        <div className="board">
          <Column id="todo" title="To Do" tasks={tasks.todo} search={search} deleteTask={deleteTask} updateTask={updateTask} />
          <Column id="inProgress" title="In Progress" tasks={tasks.inProgress} search={search} deleteTask={deleteTask} updateTask={updateTask} />
          <Column id="done" title="Done" tasks={tasks.done} search={search} deleteTask={deleteTask} updateTask={updateTask} />
        </div>
      </DndContext>

      <Footer />
    </>
  );
}

export default App;