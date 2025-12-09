import React, { useState, useMemo } from "react";
import "./TodoList.css";

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={`todo-item ${todo.completed ? "done" : ""}`}>
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span className="text">{todo.text}</span>
      </label>
      <button className="del" onClick={() => onDelete(todo.id)}>Hapus</button>
    </li>
  );
}

export default function TodoList() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all"); // all | active | completed

  function addTodo(e) {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    const newTodo = { id: Date.now(), text: t, completed: false };
    setTodos(prev => [newTodo, ...prev]);
    setText("");
  }

  function toggleComplete(id) {
    setTodos(prev => prev.map(t => t.id === id ? {...t, completed: !t.completed} : t));
  }

  function deleteTodo(id) {
    setTodos(prev => prev.filter(t => t.id !== id));
  }

  const filtered = useMemo(() => {
    if (filter === "active") return todos.filter(t => !t.completed);
    if (filter === "completed") return todos.filter(t => t.completed);
    return todos;
  }, [todos, filter]);

  const total = todos.length;
  const activeCount = todos.filter(t => !t.completed).length;

  return (
    <div className="todo-app">
      <h2>Todo List</h2>

      <form onSubmit={addTodo} className="todo-form">
        <input
          placeholder="Tambah todo baru..."
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <button type="submit">Tambah</button>
      </form>

      <div className="filters">
        <button onClick={() => setFilter("all")} className={filter==="all" ? "active":""}>All</button>
        <button onClick={() => setFilter("active")} className={filter==="active" ? "active":""}>Active</button>
        <button onClick={() => setFilter("completed")} className={filter==="completed" ? "active":""}>Completed</button>
      </div>

      <ul className="todo-list">
        {filtered.length === 0 ? <li className="empty">Tidak ada item</li> :
          filtered.map(todo => (
            <TodoItem key={todo.id} todo={todo} onToggle={toggleComplete} onDelete={deleteTodo} />
        ))}
      </ul>

      <div className="stats">
        <span>Total: {total}</span>
        <span>Active: {activeCount}</span>
      </div>
    </div>
  );
}
